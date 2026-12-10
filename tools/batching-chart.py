"""Draw projects/beyond-tinygpu/rtl/batching.svg: the same 8 users served one at a time and together,
for the 32 x 8 matrix-vector product on the simulated two-warp core with data memory 200 clocks away.
One at a time, the weights are read 8 times; together, once. Each block is split into reading the
weights, writing results and everything else, so the reader sees which part batching shares.

Data: ~/beyond-tinygpu/tools/gemv/results.json (gemv_sweep.py on the course bench; make_model.py's
simulation-only model: 256-line instruction cache, slow data memory). "One at a time" is 8 x the 1-user run;
"together" is the 8-user run.
Picked Dec 8 from gpu-drafts/batching/ (draft E of drafts2.py; D and F, and the earlier A-C, are kept there).
The previous version, one line of cycles per user at 1, 2, 4, 8 users, is in git (8ecca7e).
Colours (Dec 9): the architecture diagram's, as in ~/beyond-tinygpu/course/guide/end/gen.py. Reads and writes both go
to data memory, so both are Off-chip memory red: reads filled, writes outlined. Picked as draft 1 of gpu-drafts/palette/
(2 and 3 kept there; the bright blue/orange version is gpu-drafts/palette/0-batching-before-dec9.jpg).
Run: python3 tools/batching-chart.py   then render the JPG slide with headless Chrome (window 2000 x 1380),
then python3 tools/make-thumbs.py
"""
import json
from pathlib import Path

SRC = Path.home() / "beyond-tinygpu/tools/gemv/results.json"
OUT = Path(__file__).resolve().parents[1] / "projects/beyond-tinygpu/rtl/batching.svg"
INK, GREY, RULE = "#1a1a1a", "#666", "#e3e3e3"
READ, WRITE, OTHER = ("#f8cecc", "#b85450"), ("#fff", "#b85450"), ("#f4f4f4", "#ccc")   # (fill, stroke)
run = json.loads(SRC.read_text())["runs"]["model: beyond-tinygpu, 256-line cache, data memory 200 clocks (simulation only)"]
W, H = 1000, 690
f = lambda v: f"{round(v):,}"

o = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W * 2}" height="{H * 2}" '
     f'font-family="ui-monospace,\'SF Mono\',Menlo,Consolas,monospace">', f'<rect width="{W}" height="{H}" fill="#fff"/>']
def text(px, py, s, size=17, fill=INK, weight=None, anchor="start"):
    w = f' font-weight="{weight}"' if weight else ""
    o.append(f'<text x="{px:.1f}" y="{py:.1f}" font-size="{size}" fill="{fill}" text-anchor="{anchor}"{w}>{s}</text>')
def rect(px, py, w, h, c):
    o.append(f'<rect x="{px:.1f}" y="{py:.1f}" width="{max(w, 0):.1f}" height="{h:.1f}" fill="{c[0]}" stroke="{c[1]}" stroke-width="1.5"/>')

text(32, 56, "Serving 8 users: one at a time, or together", 32, weight=700)
text(32, 94, "One at a time, the weights are read from slow memory 8 times.", 18, GREY)
text(32, 118, "Together, they are read once and used for all 8 users.", 18, GREY)
lx = 32
for c, name in [(READ, "reading the weights (off-chip)"), (WRITE, "writing results (off-chip)"), (OTHER, "everything else")]:
    rect(lx, 157, 16, 16, c); text(lx + 24, 170, name, 16, GREY); lx += 34 + len(name) * 10

L, R, XMAX = 32, 968, 120000
x = lambda v: L + (R - L) * v / XMAX
for v in range(0, XMAX + 1, 20000):
    o.append(f'<path d="M{x(v):.1f} 220V540" stroke="{RULE}" stroke-width="1"/>')
    text(x(v), 565, f"{v // 1000}k" if v else "0", 15, GREY, anchor="middle" if v else "start")
text(L, 595, "clock cycles to serve all 8 users", 16, GREY)

one = run["gemv_b1"]
rd, wr, tot = one["data_read_cycles"], one["data_write_cycles"], one["cycles"]
y = 270
text(L, y - 14, "one at a time", 20, INK, "700")
for i in range(8):
    x0 = i * tot
    rect(x(x0), y, x(rd) - L, 64, READ)
    rect(x(x0 + rd), y, x(wr) - L, 64, WRITE)
    rect(x(x0 + rd + wr), y, x(tot - rd - wr) - L, 64, OTHER)
    text(x(x0 + rd / 2), y + 38, f"user {i + 1}", 13, INK, "600", "middle")
text(x(8 * tot), y + 92, f"{f(8 * tot)} cycles", 20, INK, "700", "end")

b8 = run["gemv_b8"]
brd, bwr, btot = b8["data_read_cycles"], b8["data_write_cycles"], b8["cycles"]
y = 430
text(L, y - 14, "together", 20, INK, "700")
rect(x(0), y, x(brd) - L, 64, READ)
text(x(brd / 2), y + 38, "read once", 14, INK, "600", "middle")
for i in range(8):                                    # each user still writes its own results
    rect(x(brd + i * bwr / 8), y, x(bwr / 8) - L, 64, WRITE)
rect(x(brd + bwr), y, x(btot - brd - bwr) - L, 64, OTHER)
text(x(btot) + 14, y + 30, f"{f(btot)} cycles", 20, INK, "700")
text(x(btot) + 14, y + 56, f"{8 * tot / btot:.1f}× less time for the same 8 users", 17, INK)

text(32, H - 22, "32 × 8 matrix-vector product, two-warp core, 256-line instruction cache, data memory 200 clocks. Simulation only.", 14, GREY)
o.append("</svg>")
OUT.write_text("".join(o))
print(OUT)
