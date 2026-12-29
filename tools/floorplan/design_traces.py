"""Clock windows of the ball's RTL traces for the step-through's Design tab (projects/beyond-tinygpu/step/assets/traces.json).

Usage: python3 design_traces.py <beyond-tinygpu walkthrough/page/assets> <out traces.json>
The traces are beyond-tinygpu's walkthrough runs (walkthrough/prep_run.py): per clock, each warp's
[stage, pc, active lanes, fetch-ahead state, fetch-ahead pc, block]; stage 1-6 is fetch, decode, request,
wait, execute, update. One core, memory answering in 10 clocks, the ball's 255 threads.

Each window keeps, per warp, one letter a clock (F D R W E U, with e for an EXECUTE where the ALUs do no math,
. for idle or done), f where the warp's fetch-ahead is out at the cache or memory, the pc and the active-lane
mask, and the run's totals: clocks and ALU slots used. "core" is one window of tiny-gpu's run alone. "blocks" is the
finished chip's run as the dispatcher hands it out: per warp, each block it held as [first clock, last clock + 1, block].
"""
import json, sys
from pathlib import Path

MATH = {"ADD", "SUB", "MUL", "DIV", "CMP"}
RUNS = {"tiny": "run_tiny", "divergence": "run_divergence", "cache": "run_cache", "pipeline": "run_pipeline"}
# feature: (before run, first clock, after run, first clock, clocks); the same stretch of the ball in each pair
WINDOWS = {
    "divergence": ("tiny", 2545, "divergence", 2545, 160),
    "cache": ("divergence", 956, "cache", 723, 50),
    "pipeline": ("cache", 723, "pipeline", 691, 50),
    "warps": ("pipeline", 1000, "warps", 1000, 40),
}


def load(src, name, step_assets):
    p = step_assets / "run.json" if name == "warps" else src / f"{RUNS[name]}.json"
    d = json.loads(p.read_text())
    if name == "tiny":                              # one warp, not wrapped in a list
        d["w"] = [[r] for r in d["w"]]
    return d


def window(d, src_lines, c0, n):
    W = len(d["w"][0])
    rows = []
    for w in range(W):
        letters, pcs, act, pf = [], [], [], []
        for c in range(c0, c0 + n):
            r = d["w"][c - 1][w]
            st, pc, a = r[0], r[1], r[2]
            L = ".FDRWEU."[st] if 0 <= st <= 7 else "."
            if L == "E" and src_lines[pc].split()[0] not in MATH: L = "e"
            letters.append(L); pcs.append(pc); act.append(a); pf.append("f" if r[3] == 1 else ".")
        rows.append({"s": "".join(letters), "pf": "".join(pf), "pc": pcs, "act": act})
    alu = d["alu"][-1]
    return {"from": c0, "rows": rows, "clocks": d["clocks"], "busy": round(100 * alu / (4 * d["clocks"]), 1)}


def main(src, out):
    src, out = Path(src), Path(out)
    step_assets = out.parent
    lines = json.loads((step_assets / "run.json").read_text())["src"]
    res = {"src": lines, "core": window(load(src, "tiny", step_assets), lines, 2545, 40)}
    for feat, (b, cb, a, ca, n) in WINDOWS.items():
        res[feat] = {"before": window(load(src, b, step_assets), lines, cb, n),
                     "after": window(load(src, a, step_assets), lines, ca, n)}
    run = load(src, "warps", step_assets)
    segs = [[] for _ in run["w"][0]]
    for c, r in enumerate(run["w"]):
        for w, x in enumerate(r):
            if x[0] in (0, 7): continue                  # idle or done: the warp holds no block
            if segs[w] and segs[w][-1][2] == x[5] and segs[w][-1][1] == c: segs[w][-1][1] = c + 1
            else: segs[w].append([c, c + 1, x[5]])
    res["blocks"] = {"clocks": run["clocks"], "warps": segs}
    out.write_text(json.dumps(res, separators=(",", ":")))
    print(out, out.stat().st_size, "bytes")


if __name__ == "__main__":
    main(*sys.argv[1:3])
