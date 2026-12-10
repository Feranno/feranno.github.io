"""Per-cycle states of the card's run (the ball, 255 threads, memory that answers in 10 clocks) on the
course's bench GPUs, for the comparison slide (build.py and build_warps.py read the rows it writes).

A cocotb test. From ~/beyond-tinygpu/course:
  PYTHONPATH=<this folder> FLOORPLAN_OUT=<dir> make sim SRC=solutions TASK=divergence TESTS=trace_bench
      -> <dir>/gpu_one_core.json   (tiny-gpu's design: 30,849 cycles)
  PYTHONPATH=<this folder> FLOORPLAN_OUT=<dir> make sim SRC=solutions TASK=warps TESTS=trace_bench
      -> <dir>/gpu_one_warps.json  (two warps: 4,907 cycles)
Each bench runs a GPU from the step before next to one from the step itself; both sides are written.
TB_KERNEL=<name> runs another kernel from course/tests/kernels on the ball's image (e.g. threshold).
"""
import json
import os
from pathlib import Path

import cocotb
from cocotb.triggers import ReadOnly, RisingEdge

from bench_common import measure


def val(h):
    v = h.value
    return int(v) if v.is_resolvable else 0


def sample_one(gpu):
    """tiny-gpu's core and the steps that keep one PC per core: build.py's row format."""
    core = gpu.core_inst
    r = {"cs": val(core.core_state), "pc": val(core.current_pc), "fs": val(core.fetcher_inst.fetcher_state),
         "bid": val(core.block_id), "ctc": val(core.thread_count),
         "dr": val(gpu.data_mem_controller.mem_read_valid), "dw": val(gpu.data_mem_controller.mem_write_valid),
         "pr": val(gpu.program_mem_controller.mem_read_valid)}
    for t in range(4):
        r[f"l{t}"] = val(core.thread[t].lsu_state)
    return r


def sample_warps(gpu):
    """The two-warp core: build_warps.py's row format. live = the lanes at this warp's PC (they compute)."""
    core = gpu.core_inst
    bids = val(core.block_id)
    r = {"busy": val(core.busy), "fv": val(core.f_valid), "bid0": bids & 0xFF, "bid1": bids >> 8,
         "dr": val(gpu.data_mem_controller.mem_read_valid), "dw": val(gpu.data_mem_controller.mem_write_valid),
         "pr": val(gpu.program_mem_controller.mem_read_valid)}
    for w in range(2):
        h = core.warp[w]
        r.update({f"cs{w}": val(h.core_state), f"pc{w}": val(h.current_pc), f"fs{w}": val(h.fetcher_inst.fetcher_state),
                  f"pf{w}": val(h.pf_state), f"live{w}": val(h.active)})
        for t in range(4):
            r[f"l{w}{t}"] = val(h.thread[t].lsu_inst.lsu_state)
    return r


@cocotb.test()
async def trace_bench(dut):
    out = Path(os.environ["FLOORPLAN_OUT"])
    rows = {"before": [], "after": []}
    sides = {s: getattr(dut, f"{s}_gpu") for s in rows}

    async def recorder():
        while True:
            await RisingEdge(dut.clk)
            await ReadOnly()
            for s, gpu in sides.items():
                if val(gpu.cycles):                              # from start to done
                    c = val(gpu.cycles)
                    if not rows[s] or rows[s][-1][0] != c:
                        rows[s].append((c, sample_warps(gpu) if hasattr(gpu.core_inst, "warp") else sample_one(gpu)))
    cocotb.start_soon(recorder())
    # TB_KERNEL=threshold runs another kernel, on the ball's image as data (the steps page's final test)
    name = os.environ.get("TB_KERNEL", "ball")
    if name == "ball":
        r = await measure(dut, "ball")
    else:
        import isa
        from gpu_common import kernel
        img = [x & 255 for x in isa.run(kernel("ball"), (), 255)]
        r = await measure(dut, name, data=img)
    for s, gpu in sides.items():
        name = gpu._def_name if hasattr(gpu, "_def_name") else f"{dut._name}_{s}"
        (out / f"{name}.json").write_text(json.dumps([row for _, row in rows[s]]))
        dut._log.info(f"{name}: {r[s]['cycles']} cycles, {len(rows[s])} rows")
