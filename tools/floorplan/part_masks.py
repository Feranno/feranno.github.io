"""Masks of the two-warp chip's cells by part, kind and warp, for the step-through's chip views.

Usage: python3 part_masks.py <tt_submission dir> <override.json> <out dir>
  <tt_submission dir> holds tt_um_feranno_beyond_tinygpu.gds and .v (the `tt_submission` artifact of the
  `two-warps` GDS run, see README.md); <override.json> is beyond-tinygpu's walkthrough/layout/two-warps-override.json
  (the shared ALUs, traced by hand; their nets lose their names in synthesis).

Same method as beyond-tinygpu's walkthrough/layout/map.py: a cell belongs to the part whose named wires it
drives; a cell that drives only numbered wires takes the majority part of its pins, repeated until nothing
changes. The names here are finer: each warp's copy of a part is its own mask (registers.w0, registers.w1),
and the fetch-ahead registers, the instruction cache and the ALU arbiter are separate from the warp's control.

Writes <out>/cells-<n>.png (4 px/um, the die's size; each of red, green and blue is one part's mask) and
<out>/cells.json: each part's kind (the colour key the page uses), cell count, area, image and channel.
"""
import collections, json, math, re, sys
from pathlib import Path

import gdstk
from PIL import Image, ImageDraw

SCALE = 4
OUT_PINS = {"X", "Y", "Q", "Q_N", "COUT", "SUM", "HI", "LO", "GCLK"}
# kind: control, compute, storage (on-chip memory), memory (memory access), pins
RULES = [
    (r"warp\[(\d)\]\.thread\[\d\]\.registers_inst\.", "registers.w{}", "storage"),
    (r"warp\[(\d)\]\.thread\[\d\]\.lsu_inst\.", "lsu.w{}", "memory"),
    (r"warp\[(\d)\]\.thread\[\d\]\.(result|flags_in)", "registers.w{}", "storage"),   # the result latch the ALU writes
    (r"warp\[(\d)\]\.thread\[\d\]\.pc_inst\.", "pc.w{}", "control"),
    (r"warp\[(\d)\]\.(tpc|live|next_pc|current_pc)\b", "pc.w{}", "control"),       # each thread's PC and the warp's live mask
    (r"warp\[(\d)\]\.(pf_\w+|use_pf|fa|fv)\b", "fetchahead.w{}", "memory"),
    (r"warp\[(\d)\]\.(fetcher_inst\.|f_instr)", "fetcher.w{}", "memory"),
    (r"warp\[(\d)\]\.decoder_inst\.", "decoder.w{}", "control"),
    (r"warp\[(\d)\]\.", "scheduler.w{}", "control"),                                # the warp's stage and its other state
    (r"core_inst\.(line|tag|valid|busy|owner|cptr|f_data|f_ready|hits)\b", "icache", "storage"),
    (r"core_inst\.(eptr|w_alu_op)\b", "arbiter", "control"),
    (r"core_inst\.(data_mem_\w+|program_mem_\w+)", "memport", "memory"),       # the core's side of the memory controllers
    (r"program_mem_controller", "progmem", "memory"),
    (r"data_mem_controller", "datamem", "memory"),
    (r"(dispatcher_inst|dcr_inst)", "dispatcher", "control"),
    (r"(core_inst|core_block_id|core_done|core_start|core_reset|cores\[)", "core", "control"),
]
KIND = {"alu": "compute", "io": "pins"}
_memo = {}


def part_of(net):
    if net in _memo: return _memo[net]
    n = net.split(" ")[0].lstrip("\\")
    r = None
    if n.startswith("gpu_inst"):
        for pat, name, kind in RULES:
            m = re.search(pat, n)
            if m:
                r = name.format(m.group(1)) if "{}" in name else name
                KIND[r] = kind
                break
        else:
            r = "core"; KIND[r] = "control"
    elif re.match(r"(ui_in|uo_out|uio_in|uio_out|uio_oe|clk|rst_n|ena)\b", n):
        r = "io"
    _memo[net] = r
    return r


def netlist(path):
    insts, cur = {}, None
    for line in open(path):
        m = re.match(r"\s*(sky130_fd_sc_hd__\w+)\s+(\S+)\s*\(", line)
        if m:
            cur = {"cell": m.group(1), "pins": []}; insts[m.group(2).lstrip("\\")] = cur
        if cur is not None:
            for pin, net in re.findall(r"\.(\w+)\(([^()]*?)\s*\)", line):
                if net: cur["pins"].append((pin, net.strip()))
            if ");" in line: cur = None
    return insts


def main(sub, override, out):
    sub, out = Path(sub), Path(out); out.mkdir(parents=True, exist_ok=True)
    insts = netlist(next(sub.glob("*.v")))
    lib = gdstk.read_gds(str(next(sub.glob("*.gds"))))
    top = lib.top_level()[0]
    (_, _), (W, H) = top.bounding_box()
    def outline(c):
        boxes = [q.bounding_box() for q in c.polygons if q.layer == 236 and q.datatype == 0]
        return boxes[0] if boxes else c.bounding_box()
    sizes = {c.name: outline(c) for c in lib.cells}
    part, drivers = {}, collections.defaultdict(list)
    for name, i in insts.items():
        if re.search(r"decap|fill|tapvpwr|diode", i["cell"]): part[name] = "fill"; continue
        votes = collections.Counter(p for pin, net in i["pins"] if pin in OUT_PINS and (p := part_of(net)))
        if votes: part[name] = votes.most_common(1)[0][0]
        for pin, net in i["pins"]:
            if pin in OUT_PINS: drivers[net].append(name)
    for _ in range(12):
        changed = 0
        for name, i in insts.items():
            if name in part: continue
            votes = collections.Counter()
            for pin, net in i["pins"]:
                p = part_of(net) or next((part[d] for d in drivers.get(net, []) if part.get(d) not in (None, "fill")), None)
                if p: votes[p] += 1
            if votes: part[name] = votes.most_common(1)[0][0]; changed += 1
        if not changed: break
    # the hand-traced cells: the shared ALUs, and register-file cells that drive only numbered wires
    for name, p in json.load(open(override)).items():
        if p == "alu": part[name] = "alu"
        elif not str(part.get(name, "")).startswith("registers."):
            ws = collections.Counter(q.split(".")[1] for pin, net in insts[name]["pins"]
                                     if (q := part_of(net) or next((part[d] for d in drivers.get(net, []) if part.get(d) not in (None, "fill")), None))
                                     and "." in q)
            part[name] = "registers." + (ws.most_common(1)[0][0] if ws else "w0")
            KIND[part[name]] = "storage"
    stats = collections.defaultdict(lambda: {"cells": 0, "area": 0.0})
    masks, draws = {}, {}
    for ref in top.references:
        props = ref.properties
        name = next((v[2].rstrip(b"\x00").decode() for v in props if v[1] == 61), None) if props else None
        if name is None: continue
        if name.lstrip("\\") not in insts: continue
        p = part.get(name.lstrip("\\"), "core")             # the few cells no named wire reaches: the core's glue
        if p == "fill": continue
        KIND.setdefault(p, "control")
        cname = ref.cell.name if hasattr(ref.cell, "name") else ref.cell
        (bx0, by0), (bx1, by1) = sizes[cname]
        pts = []
        for px, py in ((bx0, by0), (bx1, by0), (bx0, by1), (bx1, by1)):
            if ref.x_reflection: py = -py
            r = ref.rotation or 0
            pts.append((ref.origin[0] + px * math.cos(r) - py * math.sin(r), ref.origin[1] + px * math.sin(r) + py * math.cos(r)))
        x0, y0 = min(q[0] for q in pts), min(q[1] for q in pts); x1, y1 = max(q[0] for q in pts), max(q[1] for q in pts)
        if p not in masks:
            masks[p] = Image.new("L", (round(W * SCALE), round(H * SCALE)), 0); draws[p] = ImageDraw.Draw(masks[p])
        draws[p].rectangle([x0 * SCALE, (H - y1) * SCALE, x1 * SCALE - 1, (H - y0) * SCALE - 1], fill=255)
        stats[p]["cells"] += 1; stats[p]["area"] += (x1 - x0) * (y1 - y0)
    # three parts to an image, one in each of red, green and blue (no alpha: browsers may drop colour where alpha is 0)
    meta = {"die": [W, H], "scale": SCALE, "parts": {}}
    order = sorted(masks, key=lambda p: -stats[p]["cells"])
    for k in range(0, len(order), 3):
        ch = [masks[p] for p in order[k:k + 3]]
        while len(ch) < 3: ch.append(Image.new("L", ch[0].size, 0))
        Image.merge("RGB", ch).save(out / f"cells-{k // 3}.png", optimize=True)
        for c, p in enumerate(order[k:k + 3]):
            meta["parts"][p] = {"kind": KIND.get(p, "control"), "cells": stats[p]["cells"], "area": round(stats[p]["area"], 1), "tex": k // 3, "ch": c}
    meta["logic_cells"] = sum(v["cells"] for v in meta["parts"].values())
    json.dump(meta, open(out / "cells.json", "w"), indent=1)
    for p, v in sorted(meta["parts"].items(), key=lambda kv: -kv[1]["cells"]):
        print(f"{p:16s} {v['kind']:8s} {v['cells']:6d}")
    print("logic cells", meta["logic_cells"])


if __name__ == "__main__":
    main(*sys.argv[1:4])
