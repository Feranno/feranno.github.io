"""Draw projects/beyond-tinygpu/rtl/batching.svg: cycles per user against the number of users, for the
matrix-vector product on the two-warp core, one line per data-memory latency.

Data: ~/beyond-tinygpu/tools/gemv/results.json (gemv_sweep.py on the sandbox bench; the 50/100/200-clock
lines are make_model.py's simulation-only model: 256-line instruction cache, slow data memory).
Colours: one blue hue, light to dark with latency (sequential: magnitude); the chip as built is grey and
dashed. Checked with the dataviz skill's validate_palette.js: CVD and normal-vision separation pass; the
lightest blue is under 3:1 on white, so every line is labelled at its end.
Run: python3 tools/batching-chart.py   (then render the JPG slide as the README in tools/ says)
"""
import json
from pathlib import Path

SRC = Path.home() / "beyond-tinygpu/tools/gemv/results.json"
OUT = Path(__file__).resolve().parents[1] / "projects/beyond-tinygpu/rtl/batching.svg"
INK, GREY, RULE = "#1a1a1a", "#666", "#e3e3e3"
runs = json.loads(SRC.read_text())["runs"]
MODEL = "model: beyond-tinygpu, 256-line cache, data memory {} clocks (simulation only)"
LINES = [  # key, colour, dashed, label
    ("beyond-tinygpu as taped out (32-line cache), data memory 10 clocks", "#8a8a8a", True, "the chip, 10 clocks"),
    (MODEL.format(50), "#6f9bd6", False, "model, 50 clocks"),
    (MODEL.format(100), "#2f68b5", False, "model, 100 clocks"),
    (MODEL.format(200), "#173a6b", False, "model, 200 clocks"),
]
USERS = [1, 2, 4, 8]
W, H = 1000, 690
L, R, T, B = 100, 640, 150, 500                    # plot box; labels go right of R
YMAX = 16000
x = lambda i: L + (R - L) * i / (len(USERS) - 1)   # users 1, 2, 4, 8 equally spaced (doubling)
y = lambda v: B - (B - T) * v / YMAX

o = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W * 2}" height="{H * 2}" '
     f'font-family="ui-monospace,\'SF Mono\',Menlo,Consolas,monospace">', f'<rect width="{W}" height="{H}" fill="#fff"/>']
def text(px, py, s, size=15, fill=INK, weight=None, anchor="start"):
    w = f' font-weight="{weight}"' if weight else ""
    o.append(f'<text x="{px:.1f}" y="{py:.1f}" font-size="{size}" fill="{fill}" text-anchor="{anchor}"{w}>{s}</text>')

text(32, 56, "What each user costs", 34, weight=700)
text(32, 94, "Weights load once per batch: the slower the memory, the more batching saves.", 20, GREY)

for v in range(0, YMAX + 1, 4000):                 # recessive grid, hairline, solid
    o.append(f'<path d="M{L} {y(v):.1f}H{R}" stroke="{RULE}" stroke-width="1"/>')
    text(L - 12, y(v) + 6, f"{v:,}", 17, GREY, anchor="end")
text(L - 12, T - 20, "cycles per user", 17, GREY, anchor="start")
for i, u in enumerate(USERS):
    text(x(i), B + 30, str(u), 18, GREY, anchor="middle")
text((L + R) / 2, B + 62, "users in the batch", 17, GREY, anchor="middle")

ends = []
for key, colour, dashed, label in LINES:
    pts = [(x(i), y(runs[key][f"gemv_b{u}"]["cycles"] / u)) for i, u in enumerate(USERS)]
    d = "M" + "L".join(f"{px:.1f} {py:.1f}" for px, py in pts)
    dash = ' stroke-dasharray="6 5"' if dashed else ""
    o.append(f'<path d="{d}" fill="none" stroke="{colour}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"{dash}/>')
    for px, py in pts:                              # 8px markers with a 2px surface ring
        o.append(f'<circle cx="{px:.1f}" cy="{py:.1f}" r="5" fill="{colour}" stroke="#fff" stroke-width="2"/>')
    first, last = runs[key]["gemv_b1"]["cycles"], runs[key]["gemv_b8"]["cycles"] / 8
    ends.append([pts[-1][1], colour, label, f"{first:,} → {round(last):,}  ({first / last:.1f}×)", pts[-1][1]])

ends.sort()                                         # labels at the line ends, nudged apart
for i in range(1, len(ends)):
    ends[i][0] = max(ends[i][0], ends[i - 1][0] + 52)
for ly, colour, label, gain, at in ends:            # a thin leader from the line's end to its label
    o.append(f'<path d="M{R + 8} {at:.1f}L{R + 12} {ly - 5:.1f}h18" fill="none" stroke="{colour}" stroke-width="1.5"/>')
    o.append(f'<path d="M{R + 14} {ly - 5:.1f}h16" stroke="{colour}" stroke-width="3"/>')
    text(R + 38, ly, label, 19)
    text(R + 38, ly + 22, gain, 17, GREY)

text(32, H - 22, "32 x 8 matrix-vector product, two-warp core. Model: simulation only, 256-line instruction cache.", 15, GREY)
o.append("</svg>")
OUT.write_text("".join(o))
print(OUT)
