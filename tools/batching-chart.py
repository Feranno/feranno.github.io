"""Draw projects/beyond-tinygpu/rtl/batching.svg: what one user costs, alone and in batches of 2, 4 and 8,
for the 32 x 8 matrix-vector product on the simulated two-warp core with data memory 200 clocks away.

Data: ~/beyond-tinygpu/tools/gemv/results.json (gemv_sweep.py on the sandbox bench; make_model.py's
simulation-only model: 256-line instruction cache, slow data memory). One series, so no legend: the title
names it and each point carries its value. The 50/100-clock lines and the chip as built are in the card's text.
Earlier versions: gpu-drafts/batching/ (drafts A-C, A1-A3); the four-line chart is in git (7edc546).
Run: python3 tools/batching-chart.py   (then render the JPG slide with headless Chrome, as before)
"""
import json
from pathlib import Path

SRC = Path.home() / "beyond-tinygpu/tools/gemv/results.json"
OUT = Path(__file__).resolve().parents[1] / "projects/beyond-tinygpu/rtl/batching.svg"
INK, GREY, RULE, LINE = "#1a1a1a", "#666", "#e3e3e3", "#2f68b5"
run = json.loads(SRC.read_text())["runs"]["model: beyond-tinygpu, 256-line cache, data memory 200 clocks (simulation only)"]
USERS = [1, 2, 4, 8]
per = [run[f"gemv_b{u}"]["cycles"] / u for u in USERS]
reads = run["gemv_b1"]["data_read_cycles"]
W, H = 1000, 690
L, R, T, B = 120, 900, 175, 540
YMAX = 16000
x = lambda i: L + (R - L) * i / (len(USERS) - 1)   # 1, 2, 4, 8 equally spaced (doubling)
y = lambda v: B - (B - T) * v / YMAX

o = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W * 2}" height="{H * 2}" '
     f'font-family="ui-monospace,\'SF Mono\',Menlo,Consolas,monospace">', f'<rect width="{W}" height="{H}" fill="#fff"/>']
def text(px, py, s, size=17, fill=INK, weight=None, anchor="start"):
    w = f' font-weight="{weight}"' if weight else ""
    o.append(f'<text x="{px:.1f}" y="{py:.1f}" font-size="{size}" fill="{fill}" text-anchor="{anchor}"{w}>{s}</text>')

text(32, 56, "What one user costs, alone and in a batch", 32, weight=700)
text(32, 92, "Each user: 8 inputs times the same 32 × 8 weights. A batch reads", 18, GREY)
text(32, 116, "the weights once for all its users. Data memory: 200 clocks away.", 18, GREY)
for v in range(0, 16001, 4000):
    o.append(f'<path d="M{L} {y(v):.1f}H{R}" stroke="{RULE}" stroke-width="1"/>')
    text(L - 12, y(v) + 6, f"{v:,}", 16, GREY, anchor="end")
text(32, T - 22, "clock cycles per user", 16, GREY)
for i, u in enumerate(USERS):
    text(x(i), B + 30, str(u), 18, GREY, anchor="middle")
text((L + R) / 2, B + 62, "users in the batch", 17, GREY, anchor="middle")
pts = [(x(i), y(v)) for i, v in enumerate(per)]
o.append(f'<path d="M{"L".join(f"{px:.1f} {py:.1f}" for px, py in pts)}" fill="none" stroke="{LINE}" stroke-width="3" stroke-linejoin="round"/>')
for (px, py), v in zip(pts, per):
    o.append(f'<circle cx="{px:.1f}" cy="{py:.1f}" r="6" fill="{LINE}" stroke="#fff" stroke-width="2"/>')
    if px > L:                                      # the first point's value is in its note
        text(px, py - 16, f"{round(v):,}", 17, INK, "600", "middle" if px < R else "end")
# the two notes: where one user's cycles go, and what the batch shares
(x0, y0), (x3, y3) = pts[0], pts[-1]
text(x0 + 70, y0 - 4, f"1 user: {reads:,} of its {round(per[0]):,} cycles", 16, INK, "600")
text(x0 + 70, y0 + 18, "are spent reading the weights", 16, INK)
o.append(f'<path d="M{x0 + 12} {y0 + 2}H{x0 + 62}" stroke="{INK}" stroke-width="1"/>')
text(x3, y(11000), f"8 users share those reads:", 16, INK, "600", "end")
text(x3, y(11000) + 22, f"{reads // 8:,} cycles of reads each, plus 1,608 of writes", 16, INK, anchor="end")
text(x3, y(11000) + 44, f"{per[0] / per[-1]:.1f}× cheaper than one user alone", 16, INK, anchor="end")
text(32, H - 22, "32 x 8 matrix-vector product, two-warp core with a 256-line instruction cache. Simulation only.", 15, GREY)
o.append("</svg>")
OUT.write_text("".join(o))
print(OUT)
