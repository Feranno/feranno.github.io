"""Where the ALU lane-cycles go on the two-warp core (scratch, from trace_rtl.py's sampling)."""
import json, collections
from pathlib import Path
import cocotb
from cocotb.triggers import ReadOnly, RisingEdge
from bench_common import kernel, measure
from trace_rtl import sample, MATH

@cocotb.test()
async def breakdown(dut):
    program = kernel("ball")
    tr = []
    async def rec():
        while True:
            await RisingEdge(dut.clk); await ReadOnly()
            gpu = dut.after_gpu
            c, ws = sample(gpu.core_inst, gpu, program, True)
            if c and (not tr or tr[-1][0] != c):
                tr.append((c, ws))
    cocotb.start_soon(rec())
    r = await measure(dut, "ball")
    n = max(c for c, _ in tr)
    k = collections.Counter()
    for c, ws in tr:
        math = [(st, pc, act) for st, pc, act, *_ in ws if st == 5 and (program[pc] >> 12) in MATH]
        if math:
            a = bin(math[0][2]).count("1")
            k["busy"] += a; k["masked lanes"] += 4 - a; continue
        sts = [w[0] for w in ws]
        if 5 in sts: why = "execute, no ALU work (LDR, STR, CONST, branch, RET)"
        elif 4 in sts: why = "waiting on data memory"
        elif 1 in sts: why = "fetching"
        elif any(s in (2, 3, 6) for s in sts): why = "decode, register read, write-back"
        else: why = "no warp running (dispatch, done)"
        k[why] += 4
    tot = 4 * n
    out = {"cycles": r["after"]["cycles"], "sampled": n, "share": {x: round(100 * v / tot, 1) for x, v in k.most_common()}}
    Path(__file__).with_name("breakdown.json").write_text(json.dumps(out, indent=1))
    dut._log.info(json.dumps(out))
