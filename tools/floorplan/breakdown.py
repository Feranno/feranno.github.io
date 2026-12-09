"""Where the ball's cycles go on each of the five designs: the data for the bars in the
second tab of the comparison slide (js/fpcompare.js).

Input: the per-cycle rows trace_bench.py writes for each design, e.g. from ~/beyond-tinygpu/sandbox
  PYTHONPATH=<this folder> FLOORPLAN_OUT=<dir> make sim SRC=solutions TASK=cache TESTS=trace_bench
  (TASK=warps for the pipeline and two-warp designs).
Each cycle goes in the first bucket that applies to any warp:
  ALUs working (execute of ADD/SUB/MUL/DIV/CMP) > waiting on data memory (LDR/STR wait)
  > fetching instructions > fixed steps (decode, register read, write-back, execute or wait
  with no arithmetic or memory; dispatch between blocks counted here too).
Usage: python3 breakdown.py <dir with gpu_one_*.json> [ball.asm] > projects/beyond-tinygpu/rtl/breakdown.json
"""
import json, sys
from pathlib import Path

DESIGNS = ["gpu_one_core", "gpu_one_divergence", "gpu_one_cache", "gpu_one_pipeline", "gpu_one_warps"]
RANK = [0, 2, 1, 3]                            # which bucket wins when the two warps differ
ARITH, MEM = {"ADD", "SUB", "MUL", "DIV", "CMP"}, {"LDR", "STR"}

def program(asm):
    ops = []
    for line in open(asm):
        t = line.split(";")[0].strip()
        if not t or t.endswith(":"):
            continue
        ops.append((t.split(":", 1)[1].strip() if ":" in t else t).split()[0])
    return ops

def bucket(ops, cs, pc):
    op = ops[pc] if pc < len(ops) else ""
    if cs == 5 and op in ARITH: return 0       # ALUs working
    if cs == 4 and op in MEM: return 2         # waiting on data memory
    if cs == 1: return 1                       # fetching
    return 3                                   # fixed steps, dispatch

def main():
    src = Path(sys.argv[1])
    asm = sys.argv[2] if len(sys.argv) > 2 else Path.home() / "beyond-tinygpu/sandbox/tests/kernels/ball.asm"
    ops = program(asm)
    out = {}
    for name in DESIGNS:
        rows = json.loads((src / f"{name}.json").read_text())
        k = [0, 0, 0, 0]
        for r in rows:
            if "cs0" in r:
                k[min((bucket(ops, r[f"cs{w}"], r[f"pc{w}"]) for w in (0, 1)), key=RANK.index)] += 1
            else:
                k[bucket(ops, r["cs"], r["pc"])] += 1
        out[name] = k
    out["order"] = ["ALUs working", "Fetching instructions", "Waiting on data memory", "Fixed steps"]
    print(json.dumps(out))

main()
