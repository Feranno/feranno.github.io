"""Build projects/beyond-tinygpu/floorplan.json: the GPU card's fifth slide (js/floorplan.js).

Inputs, all from the Tiny Tapeout build of the chip on the card
(github.com/wruferanno/tt-beyond-tinygpu, run 47830060044, artifact tt_submission):
  cells.json   every placed cell: name, type, outline      (gds_cells.py on the GDS)
  labels.json  the RTL module each working cell came from (label_cells.py on the netlist)
  rows.json    per-cycle states from the repo's own matadd test, run on the same RTL
               (trace.py on its waveform; see README.md)
and the kernel, test/support/matadd.asm.

Usage: python3 build.py cells.json labels.json rows.json matadd.asm out.json
"""
import json
import re
import sys

cells_in, labels_in, rows_in, asm_in, out = sys.argv[1:6]

# ---------- groups: what lights up together, and its colour family (slide 1's legend) ----------
GROUPS = []          # [id, label, category]
for t in range(4):
    GROUPS += [[f"alu.t{t}", f"ALU {t}", "compute"],
               [f"registers.t{t}", f"Registers {t}", "storage"],
               [f"lsu.t{t}", f"LSU {t}", "access"]]
GROUPS += [["fetcher", "Fetcher", "access"],
           ["program_mem_controller", "Program memory controller", "access"],
           ["data_mem_controller", "Data memory controller", "access"],
           ["decoder", "Decoder", "control"],
           ["scheduler", "Scheduler", "control"],
           ["pc", "Program counter", "storage"],
           ["dispatcher", "Dispatcher", "control"],
           ["dcr", "Thread-count register", "control"],
           ["glue", "Glue logic, clock tree and pin interface", "other"]]
INDEX = {g[0]: k for k, g in enumerate(GROUPS)}

def group_of(label):
    if label and label.startswith("pc."):      # thread[0].pc_inst: the core's one program counter
        label = "pc"
    if label in INDEX:
        return INDEX[label]
    return INDEX["glue"]          # core glue, gpu glue, and the 4% the netlist doesn't name

# ---------- cells: outline in 10 nm units, merged along each row ----------
labels = json.load(open(labels_in))
spacer = re.compile(r"^(decap|fill|tapvpwrvgnd|diode)")
rects = {}                       # group index (or -1 for spacers) -> list of [x, y, w, h]
for name, kind, x, y, w, h in json.load(open(cells_in)):
    # The GDS outline includes the n-well overhang: 0.19 um on each side. Rows are 2.72 um.
    x, w = x + 190, w - 380
    y, h = round((y + 190) / 2720) * 2720, 2720
    g = -1 if spacer.match(kind) else group_of(labels.get(name))
    rects.setdefault(g, []).append([x // 10, y // 10, w // 10, h // 10])

def merge(rs):
    rs.sort(key=lambda r: (r[1], r[0]))
    out = []
    for r in rs:
        if out and out[-1][1] == r[1] and out[-1][0] + out[-1][2] == r[0]:
            out[-1][2] += r[2]
        else:
            out.append(list(r))
    return [v for r in out for v in r]

area = {g: sum(r[2] * r[3] for r in rs) for g, rs in rects.items() if g >= 0}
total = sum(area.values())

# ---------- the program ----------
program = [re.sub(r"\s+", " ", l.split(";")[0]).strip() for l in open(asm_in)]
program = [l for l in program if l]
ARITH = ("ADD", "SUB", "MUL", "DIV", "CMP")
WRITES = ("ADD", "SUB", "MUL", "DIV", "LDR", "CONST")

# ---------- the trace: which groups are working on each cycle ----------
# core_state: 0 idle, 1 fetch, 2 decode, 3 request, 4 wait, 5 execute, 6 update, 7 done
rows = json.load(open(rows_in))
busy = [k for k, r in enumerate(rows) if r["cs"] != 0]
rows = rows[busy[0]: busy[-1] + 1]
cycles = []
for r in rows:
    op = program[r["pc"]].split()[0] if r["pc"] < len(program) else ""
    on = set()
    threads = range(r["ctc"])
    if r["fs"] == 1:                                    # FETCH_FETCHING
        on |= {"fetcher", "program_mem_controller"}
    if r["cs"] == 2:
        on.add("decoder")
    if r["cs"] == 3 or (r["cs"] == 6 and op in WRITES):
        on |= {f"registers.t{t}" for t in threads}
    if r["cs"] == 5 and op in ARITH:
        on |= {f"alu.t{t}" for t in threads}
    if r["cs"] in (5, 6):
        on.add("pc")
    for t in range(4):
        if r[f"l{t}"] in (1, 2):                       # LSU_REQUESTING, LSU_WAITING
            on.add(f"lsu.t{t}")
    if r["dr"] or r["dw"]:
        on.add("data_mem_controller")
    if r["cs"] == 0:                                    # between blocks
        on |= {"dispatcher", "dcr"}
    if r["cs"] not in (0, 7):
        on.add("scheduler")
    mask = sum(1 << INDEX[g] for g in on)
    cycles.append([r["cs"], r["pc"], r["bid"], int(r["fs"] == 1), mask])

json.dump({
    "source": "tt-beyond-tinygpu run 47830060044 (sky130); matadd test on the same RTL",
    "config": "NUM_CORES=1, THREADS_PER_BLOCK=4, WARPS=1, ICACHE_LINES=0, DIVERGE=0, PIPELINE=0",
    "units": "10 nm",
    "die": [max(r[0] + r[2] for rs in rects.values() for r in rs), max(r[1] + r[3] for rs in rects.values() for r in rs)],
    "groups": [{"id": g[0], "label": g[1], "cat": g[2], "share": round(area.get(k, 0) / total, 4),
                "rects": merge(rects.get(k, []))} for k, g in enumerate(GROUPS)],
    "spacers": merge(rects.get(-1, [])),
    "program": program,
    "cycle_fields": ["core_state", "pc", "block", "fetching", "groups_on"],
    "cycles": cycles,
}, open(out, "w"), separators=(",", ":"))

alu = sum(1 for c in cycles if c[4] & (1 << INDEX["alu.t0"]))
print(f"{len(cycles)} cycles; ALUs working on {alu} ({100 * alu / len(cycles):.1f}%)")
for k, g in enumerate(GROUPS):
    print(f"  {g[0]:24s} {100 * area.get(k, 0) / total:5.1f}% of working-cell area")
