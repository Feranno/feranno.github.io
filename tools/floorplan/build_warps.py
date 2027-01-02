"""Build projects/beyond-tinygpu/floorplan-warps.json: the two-warp chip for the comparison slide.

Inputs, from the 8x2 Tiny Tapeout build (github.com/wruferanno/tt-beyond-tinygpu, branch two-warps, run 48023766626):
  cells.json   every placed cell (gds_cells.py on the GDS)
  labels.json  the group each working cell came from (label_warps.py on the netlist)
  rows.json    per-cycle states from the repo's own matadd test on the same RTL (trace_warps.py)
and the kernel, test/support/matadd.asm.
Usage: python3 build_warps.py cells.json labels.json rows.json matadd.asm out.json
"""
import json, re, sys
cells_in, labels_in, rows_in, asm_in, out = sys.argv[1:6]
GROUPS = [[f"alu.t{t}", f"ALU {t}", "compute"] for t in range(4)]
for w in range(2):
    GROUPS += [[f"registers.w{w}.t{t}", f"Registers {t}, warp {w}", "storage"] for t in range(4)]
    GROUPS += [[f"lsu.w{w}.t{t}", f"LSU {t}, warp {w}", "access"] for t in range(4)]
    GROUPS += [[f"fetch.w{w}", f"Fetcher and prefetch, warp {w}", "access"],
               [f"control.w{w}", f"Decoder, PCs and state, warp {w}", "control"]]
GROUPS += [["cache", "Instruction cache", "storage"], ["issue", "ALU issue", "control"],
           ["program_mem_controller", "Program memory controller", "access"],
           ["data_mem_controller", "Data memory controller", "access"],
           ["dispatcher", "Dispatcher and thread count", "control"],
           ["glue", "Glue logic, clock tree and pin interface", "other"]]
assert len(GROUPS) <= 31
INDEX = {g[0]: k for k, g in enumerate(GROUPS)}
labels = json.load(open(labels_in))
spacer = re.compile(r"^(decap|fill|tapvpwrvgnd|diode)")
rects = {}
for name, kind, x, y, w, h in json.load(open(cells_in)):
    x, w = x + 190, w - 380                      # the n-well overhang, as build.py
    y, h = round((y + 190) / 2720) * 2720, 2720
    g = -1 if spacer.match(kind) else INDEX.get(labels.get(name), INDEX["glue"])
    rects.setdefault(g, []).append([x // 10, y // 10, w // 10, h // 10])
def merge(rs):
    rs.sort(key=lambda r: (r[1], r[0])); o = []
    for r in rs:
        if o and o[-1][1] == r[1] and o[-1][0] + o[-1][2] == r[0]: o[-1][2] += r[2]
        else: o.append(list(r))
    return [v for r in o for v in r]
area = {g: sum(r[2] * r[3] for r in rs) for g, rs in rects.items() if g >= 0}
total = sum(area.values())
program = [re.sub(r"\s+", " ", l.split(";")[0]).strip() for l in open(asm_in)]
program = [l for l in program if l]
ARITH = ("ADD", "SUB", "MUL", "DIV", "CMP"); WRITES = ("ADD", "SUB", "MUL", "DIV", "LDR", "CONST")
rows = json.load(open(rows_in))
busy = [k for k, r in enumerate(rows) if r["cs0"] or r["cs1"]]
rows = rows[busy[0]: busy[-1] + 1]
cycles = []
for r in rows:
    on = set()
    for w in range(2):
        cs, pc = r[f"cs{w}"], r[f"pc{w}"]
        op = program[pc].split()[0] if pc < len(program) else ""
        lanes = [t for t in range(4) if r[f"live{w}"] >> t & 1]
        if r[f"fs{w}"] == 1 or r[f"pf{w}"] == 1: on.add(f"fetch.w{w}")
        if cs in (2, 5, 6): on.add(f"control.w{w}")
        if cs == 3 or (cs == 6 and op in WRITES): on |= {f"registers.w{w}.t{t}" for t in lanes}
        if cs == 5:
            on.add("issue")
            if op in ARITH: on |= {f"alu.t{t}" for t in lanes}
        for t in range(4):
            if r[f"l{w}{t}"] in (1, 2): on.add(f"lsu.w{w}.t{t}")
        if cs in (0, 7): on.add("dispatcher")
    if r["fv"]: on.add("cache")
    if r["pr"] or r["busy"]: on.add("program_mem_controller")
    if r["dr"] or r["dw"]: on.add("data_mem_controller")
    mask = sum(1 << INDEX[g] for g in on)
    cycles.append([r["cs0"], r["pc0"], r["cs1"], r["pc1"], mask])
json.dump({
    "source": "tt-beyond-tinygpu branch two-warps, run 48023766626 (sky130, 8x2 tiles); matadd test on the same RTL",
    "config": "1 core, 4 lanes, 2 warps, 32-line instruction cache, a PC per thread, fetch ahead",
    "units": "10 nm",
    "die": [max(r[0] + r[2] for rs in rects.values() for r in rs), max(r[1] + r[3] for rs in rects.values() for r in rs)],
    "groups": [{"id": g[0], "label": g[1], "cat": g[2], "share": round(area.get(k, 0) / total, 4),
                "rects": merge(rects.get(k, []))} for k, g in enumerate(GROUPS)],
    "spacers": merge(rects.get(-1, [])),
    "program": program,
    "cycle_fields": ["warp0_state", "warp0_pc", "warp1_state", "warp1_pc", "groups_on"],
    "cycles": cycles,
}, open(out, "w"), separators=(",", ":"))
alu = sum(1 for c in cycles if c[4] & 15)
print(f"{len(cycles)} cycles; ALUs working on {alu} ({100 * alu / len(cycles):.1f}%)")
for k, g in enumerate(GROUPS):
    if area.get(k): print(f"  {g[0]:24s} {100 * area[k] / total:5.1f}%")
