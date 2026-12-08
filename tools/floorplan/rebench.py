"""The comparison slide's data: each chip's layout groups (from floorplan.json / floorplan-warps.json, built
from the chips' own GDS and netlists) with the card's run on the sandbox bench (trace_bench.py's rows).

Usage: python3 rebench.py LAYOUT.json ROWS.json ball.asm OUT.json one|warps [BLOCK]
  one:   tiny-gpu's design (rows of gpu_one_core); groups as build.py names them
  warps: the two-warp core (rows of gpu_one_warps); groups as build_warps.py names them
Without BLOCK every recorded cycle is kept, start to done, so the count is the card's.
With BLOCK only that block's cycles are kept (on the two-warp core: from the cycle its warp starts it
to the cycle it finishes, with the other warp's work alongside); `run` keeps the whole run's totals.
"""
import json
import re
import sys

layout_in, rows_in, asm_in, out, kind = sys.argv[1:6]
data = json.load(open(layout_in))
INDEX = {g["id"]: k for k, g in enumerate(data["groups"])}
rows = json.load(open(rows_in))

program = []
for line in open(asm_in):
    t = line.split(";")[0].strip()
    if not t or t.endswith(":"):
        continue
    program.append(re.sub(r"\s+", " ", t.split(":", 1)[1].strip() if ":" in t else t))
ARITH = ("ADD", "SUB", "MUL", "DIV", "CMP")
WRITES = ("ADD", "SUB", "MUL", "DIV", "LDR", "CONST")
op = lambda pc: program[pc].split()[0] if pc < len(program) else ""
bit = lambda names: sum(1 << INDEX[n] for n in names)

cycles = []
for r in rows:
    on = set()
    if kind == "one":                                    # as build.py
        threads = range(r["ctc"])
        if r["fs"] == 1: on |= {"fetcher", "program_mem_controller"}
        if r["cs"] == 2: on.add("decoder")
        if r["cs"] == 3 or (r["cs"] == 6 and op(r["pc"]) in WRITES): on |= {f"registers.t{t}" for t in threads}
        if r["cs"] == 5 and op(r["pc"]) in ARITH: on |= {f"alu.t{t}" for t in threads}
        if r["cs"] in (5, 6): on.add("pc")
        for t in range(4):
            if r[f"l{t}"] in (1, 2): on.add(f"lsu.t{t}")
        if r["dr"] or r["dw"]: on.add("data_mem_controller")
        if r["cs"] == 0: on |= {"dispatcher", "dcr"}
        if r["cs"] not in (0, 7): on.add("scheduler")
        cycles.append([r["cs"], r["pc"], r["fs"], 0, bit(on)])
    else:                                                # as build_warps.py
        for w in range(2):
            cs, pc = r[f"cs{w}"], r[f"pc{w}"]
            lanes = [t for t in range(4) if r[f"live{w}"] >> t & 1]
            if r[f"fs{w}"] == 1 or r[f"pf{w}"] == 1: on.add(f"fetch.w{w}")
            if cs in (2, 5, 6): on.add(f"control.w{w}")
            if cs == 3 or (cs == 6 and op(pc) in WRITES): on |= {f"registers.w{w}.t{t}" for t in lanes}
            if cs == 5:
                on.add("issue")
                if op(pc) in ARITH: on |= {f"alu.t{t}" for t in lanes}
            for t in range(4):
                if r[f"l{w}{t}"] in (1, 2): on.add(f"lsu.w{w}.t{t}")
            if cs in (0, 7): on.add("dispatcher")
        if r["fv"]: on.add("cache")
        if r["pr"] or r["busy"]: on.add("program_mem_controller")
        if r["dr"] or r["dw"]: on.add("data_mem_controller")
        cycles.append([r["cs0"], r["pc0"], r["cs1"], r["pc1"], bit(on), r["bid0"], r["bid1"], r["pf0"], r["pf1"], r["fs0"], r["fs1"]])

alu = [INDEX[f"alu.t{t}"] for t in range(4)]
lane_bits = lambda c: bin(c[4] & sum(1 << a for a in alu)).count("1")
run = {"cycles": len(cycles), "busy": round(100 * sum(map(lane_bits, cycles)) / (4 * len(cycles)), 1)}
# The cycle each block's STR reaches data memory: its four pixels of the 16 x 16 ball appear then
STR = program.index(next(p for p in program if p.startswith("STR")))
def stored(k):
    if kind == "one":
        return next(i for i, r in enumerate(rows) if r["dw"] and r["bid"] == k and r["pc"] == STR)
    return next(i for i, r in enumerate(rows) if r["dw"] and any(
        r[f"bid{w}"] == k and r[f"pc{w}"] == STR and r[f"cs{w}"] in (3, 4) for w in (0, 1)))
run["stored"] = [stored(k) for k in range(max(r["bid"] if kind == "one" else max(r["bid0"], r["bid1"]) for r in rows) + 1)]
if len(sys.argv) > 6:
    k = int(sys.argv[6])
    if kind == "one":
        idx = [i for i, r in enumerate(rows) if r["bid"] == k and r["cs"] != 0]
    else:
        w = next(w for w in (0, 1) if any(r[f"bid{w}"] == k and r[f"cs{w}"] for r in rows))
        idx = [i for i, r in enumerate(rows) if r[f"bid{w}"] == k and r[f"cs{w}"]]
        data["warp"] = w
    cycles = cycles[idx[0]: idx[-1] + 1]
    data["block"] = k
data["program"] = program
data["cycles"] = cycles
data["run_totals"] = run
data["cycle_fields"] = (["state", "pc", "fetcher_state", "-", "groups_on"] if kind == "one" else
    ["warp0_state", "warp0_pc", "warp1_state", "warp1_pc", "groups_on", "warp0_block", "warp1_block",
     "warp0_prefetch", "warp1_prefetch", "warp0_fetcher", "warp1_fetcher"])
data["run"] = ("the ball (255 threads) on the sandbox bench, memory that answers in 10 clocks, "
               + ("gpu_one_core: tiny-gpu's design" if kind == "one" else "gpu_one_warps: step 16"))
json.dump(data, open(out, "w"), separators=(",", ":"))
print(f"run {run}; kept {len(cycles)} cycles, ALUs busy {100 * sum(map(lane_bits, cycles)) / (4 * len(cycles)):.1f}%")
