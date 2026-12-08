"""Draw projects/beyond-tinygpu/rtl/overview.svg: tiny-gpu next to beyond-tinygpu, one core of each,
with what each change gains in clock cycles and costs in hardware.

Redraws overview.png (Dec 4, the cycle-level simulator's two-core design) with the SystemVerilog numbers
the card now uses. Cycles and ALU busy: ~/beyond-tinygpu/sandbox/guide/end/traces.json (one core, the
ball, 255 threads, memory that answers in 10 clocks). Cells and flip-flops: yosys synth -flatten, generic
gates, as quoted in the card's note (js/content.js). Hardware: ~/beyond-tinygpu/sandbox/solutions/warps.sv
(each warp has its own fetcher, decoder, PCs, registers and LSUs; the ALUs and the cache are shared).
Run: python3 tools/gpu-overview.py
"""
from pathlib import Path

INK, GREY, LINE = "#1a1a1a", "#666", "#999"
COL = {  # slide 1's colours: fill, stroke
    "control": ("#ffe6cc", "#d79b00"), "compute": ("#fff2cc", "#d6b656"),
    "storage": ("#d5e8d4", "#82b366"), "access": ("#dae8fc", "#6c8ebf"),
}
W, H = 1360, 680
out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W * 2}" height="{H * 2}" '
       f'font-family="ui-monospace,\'SF Mono\',Menlo,Consolas,monospace">',
       f'<rect width="{W}" height="{H}" fill="#fff"/>']

def text(x, y, s, size=15, fill=INK, weight=None, anchor="start"):
    w = f' font-weight="{weight}"' if weight else ""
    out.append(f'<text x="{x}" y="{y}" font-size="{size}" fill="{fill}" text-anchor="{anchor}"{w}>{s}</text>')

def box(x, y, w, h, label, kind, new=False, size=15):
    fill, stroke = COL[kind]
    sw, st = (2.5, INK) if new else (1.5, stroke)
    out.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}" stroke="{st}" stroke-width="{sw}"/>')
    text(x + w / 2, y + h / 2 + size * 0.35, label, size, anchor="middle")

def arrow(x, y1, y2):
    out.append(f'<path d="M{x} {y1}L{x} {y2 - 7}" stroke="{INK}" stroke-width="1.5"/>')
    out.append(f'<path d="M{x} {y2}l-4.5 -9h9z" fill="{INK}"/>')

def rule(x1, x2, y):
    out.append(f'<path d="M{x1} {y}L{x2} {y}" stroke="{LINE}" stroke-width="1"/>')

text(32, 48, "From tiny-gpu to beyond-tinygpu", 26, weight=700)
text(32, 78, "One core of each, the same four ALUs. The same 255-thread kernel takes 84% fewer clock cycles.", 16, GREY)

ROWS = {"sched": 140, "fetch": 200, "cache": 260, "dec": 320, "pc": 392, "regs": 434, "alu": 476, "lsu": 518}
BH = 40

def core(x0, w0, title, new):
    text(x0, 118, title, 18, weight=700)
    out.append(f'<rect x="{x0 + .75}" y="{ROWS["sched"] - 14.25}" width="{w0}" height="{ROWS["lsu"] + 34 + 30 - ROWS["sched"]}" '
               f'fill="none" stroke="{LINE}" stroke-width="1.5"/>')
    x, w = x0 + 16, w0 - 30
    cx = x + w / 2
    box(x, ROWS["sched"], w, BH, "Warp scheduler: 2 warps" if new else "Scheduler: 1 warp", "control", new)
    arrow(cx, ROWS["sched"] + BH, ROWS["fetch"])
    box(x, ROWS["fetch"], w, BH, "Fetcher ×2, fetches ahead" if new else "Fetcher", "access", new)
    if new:
        arrow(cx, ROWS["fetch"] + BH, ROWS["cache"])
        box(x, ROWS["cache"], w, BH, "Instruction cache: 32 lines, shared", "storage", True)
        arrow(cx, ROWS["cache"] + BH, ROWS["dec"])
    else:
        arrow(cx, ROWS["fetch"] + BH, ROWS["dec"])
    box(x, ROWS["dec"], w, BH, "Decoder ×2" if new else "Decoder", "control", new)
    gap = 9
    lw = (w - 3 * gap) / 4
    lanes = [x + k * (lw + gap) + lw / 2 for k in range(4)]
    if new:
        bus = ROWS["dec"] + BH + 14
        out.append(f'<path d="M{cx} {ROWS["dec"] + BH}L{cx} {bus}M{lanes[0]} {bus}L{lanes[3]} {bus}" stroke="{INK}" stroke-width="1.5" fill="none"/>')
        for lx in lanes:
            arrow(lx, bus, ROWS["pc"])
    else:
        arrow(cx, ROWS["dec"] + BH, ROWS["pc"])
    hh = 34
    if new:
        for lx in lanes:
            box(lx - lw / 2, ROWS["pc"], lw, hh, "PC ×2", "storage", True, 14)
    else:
        box(x, ROWS["pc"], w, hh, "1 program counter", "storage")
    for lx in lanes:
        box(lx - lw / 2, ROWS["regs"], lw, hh, "Regs ×2" if new else "Regs", "storage", new, 14)
        box(lx - lw / 2, ROWS["alu"], lw, hh, "ALU", "compute", False, 14)
        box(lx - lw / 2, ROWS["lsu"], lw, hh, "LSU ×2" if new else "LSU", "access", new, 14)
        arrow(lx, ROWS["lsu"] + hh, ROWS["lsu"] + hh + 46)
    return x0 + w0

core(32, 300, "tiny-gpu", False)
right = core(368, 372, "beyond-tinygpu", True)

# What each change gains and costs, beside the part it added, in the order they were added
GX, CX = 778, 1040
text(GX, 118, "What it gains", 18, weight=700)
text(CX, 118, "What it costs", 18, weight=700)
NOTES = [  # row, gain, how, cost lines
    ("pc", "46 wrong pixels → 0", "threads can branch apart",
     ["+493 cells, +69 flip-flops,", "3% more cycles: 30,849 → 31,809"]),
    ("cache", "52% fewer cycles", "a fetch takes 4 cycles, not 15",
     ["+2,451 cells, +834 flip-flops", "31,809 → 15,238 cycles"]),
    ("fetch", "38% fewer cycles", "fetches the next one early",
     ["+24 flip-flops (88 fewer cells)", "15,238 → 9,416 cycles"]),
    ("sched", "48% fewer cycles", "one warp computes, one waits",
     ["+5,270 cells, +1,009 flip-flops", "9,416 → 4,907 cycles"]),
]
for row, gain, how, cost in NOTES:
    y = ROWS[row] + (17 if row == "pc" else 20)
    rule(right + 2, GX - 12, y)
    text(GX, y - 3, gain, 16, weight=700)
    text(GX, y + 19, how, 14, GREY)
    text(CX, y - 3, cost[0], 14)
    text(CX, y + 19, cost[1], 14, GREY)

# Totals, under the gains and costs
ty = ROWS["lsu"] + 6
out.append(f'<path d="M{GX} {ty - 28}L{W - 32} {ty - 28}" stroke="{LINE}" stroke-width="1"/>')
text(GX, ty, "In all: 84% fewer cycles", 16, weight=700)
text(GX, ty + 22, "30,849 → 4,907 cycles", 14, GREY)
text(GX, ty + 42, "ALUs busy 2.9% → 18.3%", 14, GREY)
text(CX, ty, "7,442 → 15,568 cells", 14)
text(CX, ty + 22, "999 → 2,935 flip-flops", 14)

# Legend
ly = H - 34
x = 32
for kind, name in (("control", "Control"), ("compute", "Compute"), ("storage", "On-chip memory"), ("access", "Memory access")):
    fill, stroke = COL[kind]
    out.append(f'<rect x="{x + .75}" y="{ly - 12.25}" width="16.5" height="16.5" fill="{fill}" stroke="{stroke}" stroke-width="1.5"/>')
    text(x + 25, ly + 1, name, 14)
    x += 25 + len(name) * 8.4 + 30
out.append(f'<rect x="{x + 1.25}" y="{ly - 11.75}" width="15.5" height="15.5" fill="#fff" stroke="{INK}" stroke-width="2.5"/>')
text(x + 25, ly + 1, "New or changed", 14)
text(W - 32, ly + 1, "SystemVerilog, simulated. Added in order: divergence, cache, pipelining, warps.", 12, GREY, anchor="end")
text(W - 32, ly + 19, "Cells and flip-flops: yosys, generic gates.", 12, GREY, anchor="end")

out.append("</svg>")
dest = Path(__file__).resolve().parent.parent / "projects/beyond-tinygpu/rtl/overview.svg"
dest.write_text("".join(out))
print(dest)
