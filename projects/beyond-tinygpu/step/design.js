// The Design tab: each feature as its architecture, what it does in practice (the RTL trace), its HDL with
// the wires it builds, and its cells on the beyond-tinygpu die. Drawn at real size over the stage, so the
// labels and code read on a 640 px column and a phone. Words a reader reads as sentences are Feranno's
// (assets/design-text.json); here there are only labels, numbers and code.

// ---------- one colour key for every tab: what a part does ----------
export const KINDS = {
  control: { name: "Control", color: "#f39c4a" },
  compute: { name: "Compute", color: "#f2d24b" },
  storage: { name: "On-chip memory", color: "#5fc788" },
  memory: { name: "Memory access", color: "#5a9ff0" },
  offchip: { name: "Off-chip memory", color: "#e5636f" },
  pins: { name: "Pins", color: "#8d9a9e" },
};
// the chip's parts (assets/cells.json, tools/floorplan/part_masks.py), by name
export const PART = {
  "registers.w0": "Warp 0 register files", "registers.w1": "Warp 1 register files",
  "lsu.w0": "Warp 0 load-store units", "lsu.w1": "Warp 1 load-store units",
  "pc.w0": "Warp 0 PCs and live mask", "pc.w1": "Warp 1 PCs and live mask",
  "decoder.w0": "Warp 0 decoder", "decoder.w1": "Warp 1 decoder",
  "fetcher.w0": "Warp 0 fetcher", "fetcher.w1": "Warp 1 fetcher",
  "fetchahead.w0": "Warp 0 fetch ahead", "fetchahead.w1": "Warp 1 fetch ahead",
  "scheduler.w0": "Warp 0 stage control", "scheduler.w1": "Warp 1 stage control",
  icache: "Instruction cache", arbiter: "ALU arbiter", alu: "4 ALUs", core: "Core control",
  memport: "Core memory ports", progmem: "Program memory controller", datamem: "Data memory controller",
  dispatcher: "Dispatcher and DCR", io: "Pins",
};
const STAGE = { F: ["fetch", "memory", 1], D: ["decode", "control", 1], R: ["request", "storage", 0.55], W: ["wait", "memory", 0.4],
  E: ["execute, ALUs compute", "compute", 1], e: ["execute, no math", "compute", 0], U: ["update", "storage", 1] };

const fmt = (n) => Math.round(n).toLocaleString("en-US");
const esc = (x) => String(x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const col = (k) => KINDS[k].color;

// ---------- the slides ----------
// chapter, view (the second word of the header), and what each view draws
export const SLIDES = [
  { id: "warps-arch", ch: "Two warps", view: "Architecture", kind: "arch", lit: { core: ["w1", "arbiter", "cacheturn"] } },
  { id: "warps-run", ch: "Two warps", view: "In practice", kind: "trace", feat: "warps",
    names: ["one warp", "two warps"] },
  { id: "warps-hdl", ch: "Two warps", view: "HDL", kind: "hdl", file: "warps", module: "warps" },
  { id: "warps-chip", ch: "Two warps", view: "On the chip", kind: "chip",
    parts: ["registers.w1", "lsu.w1", "pc.w1", "decoder.w1", "fetchahead.w1", "fetcher.w1", "scheduler.w1", "arbiter"] },
];
// Fabrication's opening: the two layouts at one scale (camera pans in index.html)
export const PANS = [
  { id: "pan-tiny", ch: "Fabrication", view: "tiny-gpu's design", kind: "pan", die: "tiny", size: "508.76 × 225.76 µm", cells: 7174 },
  { id: "pan-beyond", ch: "Fabrication", view: "beyond-tinygpu", kind: "pan", die: "beyond", size: "1,378.16 × 225.76 µm", cells: 17063 },
  { id: "pan-both", ch: "Fabrication", view: "One scale", kind: "pan", die: "both" },
];
// the wiring layers' colours in the layout renders (beyond-tinygpu walkthrough/layout/render.py, whole-die views)
const M1 = 62, M2 = 62 + 226 + 76;   // the map's two layouts, top edges in µm
const LAYERS = [["Metal 1", "#2f7dff"], ["Metal 2", "#ff2e9a"], ["Metal 3", "#00e5ff"], ["Metal 4", "#ffc83d"], ["Vias", "#ffffff"]];
export const GDS = [
  { label: "tiny-gpu's design, GDS", href: "../tt_um_beyond_tinygpu.gds", size: "13.8 MB" },
  { label: "beyond-tinygpu, GDS", href: "../beyond_tinygpu_two_warps.gds", size: "33.1 MB" },
];
const viewer = (href) => "https://gds-viewer.tinytapeout.com/?model=" + encodeURIComponent(new URL(href, location.href).href);

// ---------- drawing helpers (SVG at 1 unit = 1 px on a 640 px column) ----------
function box(x, y, w, h, k, label, o = {}) {
  const c = k === "none" ? "#9fb3b9" : col(k), lit = o.lit, dim = o.dim;
  const op = dim ? 0.32 : 1;
  const lines = String(label).split("\n");
  const ty = y + h / 2 - (lines.length - 1) * 7 + 4.5;
  return `<g opacity="${op}"${o.mark ? ` data-mark="${o.mark}"` : ""}>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${k === "none" ? "none" : c}" fill-opacity="${k === "none" ? 0 : 0.16}" stroke="${lit ? "#ffffff" : c}" stroke-width="${lit ? 2 : 1}"/>
    ${lines.map((l, i) => `<text x="${x + w / 2}" y="${ty + i * 14}" text-anchor="middle" class="${o.small ? "sm" : ""}">${esc(l)}</text>`).join("")}
    ${o.mark ? `<circle cx="${x + w - 1}" cy="${y + 1}" r="8" fill="#05090e" stroke="#fff"/><text x="${x + w - 1}" y="${y + 5}" text-anchor="middle" class="mk">${o.mark}</text>` : ""}
  </g>`;
}
const arrow = (x1, y1, x2, y2, o = {}) => `<path d="M${x1},${y1} L${x2},${y2}" class="wire${o.dim ? " dim" : ""}" marker-end="url(#ah)"/>` +
  (o.label ? `<text x="${o.lx ?? (x1 + x2) / 2 + 4}" y="${o.ly ?? (y1 + y2) / 2 + 3}" class="wl${o.dim ? " dim" : ""}" text-anchor="${o.anchor ?? "start"}">${esc(o.label)}</text>` : "");
const defs = `<defs><marker id="ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 z" fill="#c9d6da"/></marker></defs>`;
const svg = (w, h, body, label) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" style="max-width:100%;height:auto" role="img" aria-label="${esc(label)}">${defs}${body}</svg>`;

// the GPU on the chip, with the part a view zooms into lit
function gpuFigure(lit) {
  const d = (k) => !lit.includes(k);
  return svg(240, 318, `
    <text x="0" y="12" class="ttl">GPU</text>
    <rect x="0.5" y="20.5" width="239" height="200" rx="6" class="frame"/>
    ${arrow(45, -0, 45, 30, { label: "thread count", lx: 50, ly: 12 })}
    ${box(10, 32, 70, 30, "storage", "DCR", { dim: d("dcr") })}
    ${box(90, 32, 140, 30, "control", "Dispatcher", { dim: d("dispatcher") })}
    ${box(10, 84, 220, 70, "none", "Core\n2 warps × 4 threads", { lit: lit.includes("core") })}
    ${arrow(150, 62, 150, 84, { label: "block, start", lx: 145, ly: 77, anchor: "end" })}
    ${arrow(190, 84, 190, 62, { label: "" })}
    <text x="195" y="77" class="wl">done</text>
    ${box(10, 170, 105, 40, "memory", "Program memory\ncontroller", { dim: d("progmem"), small: true })}
    ${box(125, 170, 105, 40, "memory", "Data memory\ncontroller", { dim: d("datamem"), small: true })}
    ${arrow(62, 154, 62, 170)}${arrow(177, 154, 177, 170)}
    <text x="72" y="250" class="ttl">Off the chip</text>
    <rect x="0.5" y="254.5" width="239" height="62" rx="6" class="frame"/>
    ${box(10, 266, 105, 40, "offchip", "Program\nmemory", { small: true })}
    ${box(125, 266, 105, 40, "offchip", "Data\nmemory", { small: true })}
    ${arrow(62, 210, 62, 266, { label: "1 byte a clock", lx: 68, ly: 232 })}${arrow(177, 210, 177, 266)}
  `, "The GPU: DCR, dispatcher, one core, program and data memory controllers, and the program and data memory off the chip");
}

// the two-warp core. lit: which parts the slide is about; the rest is dimmed.
function coreFigure(lit) {
  const L = new Set(lit);
  const on = (k) => L.has(k), w1 = on("w1");
  const col1 = (k, x, y, w, h, label, o = {}) => box(x, y, w, h, k, label, { ...o, lit: w1 && x >= 190, dim: L.size && !(w1 && x >= 190) && !o.keep });
  let lanes = "";
  for (const [x0] of [[10], [190]]) for (let i = 0; i < 4; i++) {
    const x = x0 + i * 42;
    lanes += col1("control", x, 196, 38, 24, "PC", { small: true }) + col1("storage", x, 224, 38, 24, "Regs", { small: true }) + col1("memory", x, 252, 38, 24, "LSU", { small: true });
  }
  return svg(360, 430, `
    <text x="0" y="12" class="ttl">Core, inside</text>
    <text x="360" y="12" class="wl" text-anchor="end">↑ program memory controller</text>
    ${box(10, 22, 340, 34, "storage", "Instruction cache · 32 lines, both warps", { lit: on("cacheturn"), dim: L.size && !on("cacheturn") && !on("cache") })}
    <text x="10" y="76" class="wh">warp 0</text><text x="190" y="76" class="wh">warp 1</text>
    ${col1("memory", 10, 82, 170, 28, "Fetcher · fetch ahead")}${col1("memory", 190, 82, 170, 28, "Fetcher · fetch ahead")}
    ${col1("control", 10, 118, 170, 28, "Decoder")}${col1("control", 190, 118, 170, 28, "Decoder")}
    ${col1("control", 10, 154, 170, 28, "Stage control · F D R W E U")}${col1("control", 190, 154, 170, 28, "Stage control · F D R W E U")}
    ${arrow(95, 56, 95, 82, { dim: L.size && !on("cacheturn") })}${arrow(275, 56, 275, 82, { dim: L.size && !on("cacheturn") })}
    ${lanes}
    <text x="10" y="292" class="wl">4 threads</text><text x="190" y="292" class="wl">4 threads</text>
    ${arrow(95, 296, 95, 318, { label: "rs, rt, op", dim: L.size && !on("arbiter") })}
    ${arrow(275, 296, 275, 318, { label: "rs, rt, op", dim: L.size && !on("arbiter") })}
    ${box(10, 318, 340, 32, "control", "ALU arbiter · one warp in EXECUTE a clock", { lit: on("arbiter"), dim: L.size && !on("arbiter") })}
    ${[0, 1, 2, 3].map((i) => box(10 + i * 87, 366, 79, 30, "compute", "ALU", { dim: L.size && !on("alu") })).join("")}
    ${arrow(180, 350, 180, 366, { dim: L.size && !on("arbiter") })}
    <path d="M350,381 L358,381 L358,236 L355,236" class="wire${L.size && !on("arbiter") ? " dim" : ""}" marker-end="url(#ah)"/>
    <text x="356" y="412" class="wl" text-anchor="end">result → the warp's Regs</text>
    <text x="10" y="426" class="wl">LSUs ↓ data memory controller, 8 ports</text>
  `, "The two-warp core: a shared instruction cache, two warps each with a fetcher, decoder, stage control and four threads of PC, registers and LSU, an ALU arbiter and four shared ALUs");
}

function keyRow(kinds) {
  return `<div class="dkey">${kinds.map((k) => `<span><i style="background:${col(k)}"></i>${KINDS[k].name}</span>`).join("")}<span><i class="litkey"></i>Added by this feature</span></div>`;
}

// ---------- the clock-by-clock strip (the same picture as the Run tab's) ----------
function strip(win, labels, title) {
  const n = win.rows[0].s.length, lw = 54, cw = n <= 44 ? 13 : 9, rh = 20;
  const rows = win.rows.length;
  let g = "";
  win.rows.forEach((r, w) => {
    const y = 4 + w * (rh + 8);
    g += `<text x="${lw - 8}" y="${y + 14}" text-anchor="end" class="wl">warp ${w}</text>`;
    for (let i = 0; i < n; i++) {
      const L = r.s[i], x = lw + i * cw;
      if (r.pf[i] === "f") g += `<rect x="${x + 1}" y="${y + rh + 1}" width="${cw - 2}" height="3" fill="${col("memory")}"/>`;
      if (L === ".") continue;
      const [, k, a] = STAGE[L];
      g += `<rect x="${x + 1}" y="${y}" width="${cw - 2}" height="${rh}" rx="2" fill="${col(k)}" fill-opacity="${a * 0.85}" stroke="${col(k)}" stroke-opacity="${L === "e" ? 0.9 : 0}"/>` +
        (cw >= 12 ? `<text x="${x + cw / 2}" y="${y + 14}" text-anchor="middle" class="st${a > 0.6 ? " dk" : ""}">${L.toUpperCase()}</text>` : "");
    }
  });
  const ya = 4 + rows * (rh + 8);
  g += `<text x="${lw - 8}" y="${ya + 14}" text-anchor="end" class="wl">ALUs</text>`;
  for (let i = 0; i < n; i++) if (win.rows.some((r) => r.s[i] === "E")) g += `<rect x="${lw + i * cw + 1}" y="${ya}" width="${cw - 2}" height="${rh}" rx="2" fill="${col("compute")}"/>`;
  const yx = ya + rh + 6;
  g += `<line x1="${lw}" y1="${yx}" x2="${lw + n * cw}" y2="${yx}" class="ax"/>`;
  for (let i = 0; i <= n; i += 10) g += `<line x1="${lw + i * cw}" y1="${yx}" x2="${lw + i * cw}" y2="${yx + 4}" class="ax"/><text x="${lw + i * cw}" y="${yx + 16}" text-anchor="${i ? "middle" : "start"}" class="ck">${i ? "" : "clock "}${fmt(win.from + i)}</text>`;
  const H = yx + 22;
  return `<div class="trow" style="min-width:${lw + n * cw + 4}px"><div class="thead"><b>${esc(title)}</b><span>${fmt(win.clocks)} clocks · ALUs used ${win.busy}%</span></div>` +
    svg(lw + n * cw + 4, H, g, `${title}: each warp's stage on clocks ${win.from} to ${win.from + n - 1}`) + `</div>`;
}
function stageKey() {
  return `<div class="dkey">${Object.entries(STAGE).map(([L, [n, k, a]]) => `<span><i style="background:${a ? col(k) : "transparent"};opacity:${a ? Math.max(0.5, a) : 1};border:1px solid ${col(k)}"></i>${L} ${n}</span>`).join("")}<span><i style="height:3px;background:${col("memory")}"></i>fetch ahead out</span></div>`;
}

// ---------- the HDL with its wires ----------
// marks: the numbered places in the module sketch; each is a set of line ranges in the file
const HDLSPEC = {
  warps: {
    ports: {
      in: [["start, warp_reset", "[1:0]", "dispatcher"], ["block_id", "[1:0][7:0]", "dispatcher"], ["thread_count", "[1:0][2:0]", "dispatcher"],
        ["program_mem_read_ready, _data", "1, [15:0]", "program memory controller"], ["data_mem_read_ready, _data", "8 ports", "data memory controller"]],
      out: [["done", "[1:0]", "dispatcher"], ["program_mem_read_valid, _address", "1, [7:0]", "program memory controller"],
        ["data_mem_read_valid, _address", "8 ports", "data memory controller"], ["data_mem_write_valid, _address, _data", "8 ports", "data memory controller"]],
    },
    marks: [
      { n: 1, k: "control", what: "first_from: the next warp that wants a turn", lines: [[35, 41]] },
      { n: 2, k: "control", what: "ALU arbiter: grant and the turn pointer eptr", lines: [[85, 95]] },
      { n: 3, k: "compute", what: "the four ALUs, fed by the warp in EXECUTE", lines: [[97, 106]] },
      { n: 4, k: "control", what: "one copy of the core per warp", lines: [[108, 109]] },
      { n: 5, k: "control", what: "WAIT ends only with the grant", lines: [[129, 130], [184, 184]] },
      { n: 6, k: "storage", what: "each thread keeps its result for UPDATE", lines: [[222, 226]] },
      { n: 7, k: "storage", what: "the cache answers the warps in turn", lines: [[53, 53], [64, 67]] },
    ],
  },
};
function sketchWarps() {
  // the wires of the arbiter and the shared ALUs, numbered as the code below
  return svg(612, 226, `<g transform="translate(2,10)">
    ${box(0, 18, 120, 30, "control", "warp 0 · WAIT", { mark: 4 })}
    ${box(0, 66, 120, 30, "control", "warp 1 · WAIT", { mark: 4 })}
    ${arrow(120, 33, 196, 50, { label: "want_exec[0]", lx: 124, ly: 28 })}
    ${arrow(120, 81, 196, 64, { label: "want_exec[1]", lx: 124, ly: 92 })}
    ${box(196, 38, 150, 38, "control", "first_from(want, eptr)", { mark: 1 })}
    ${box(220, 0, 102, 24, "storage", "eptr", { mark: 2, small: true })}
    ${arrow(271, 24, 271, 38)}
    ${arrow(346, 57, 420, 57, { label: "grant[1:0]", lx: 350, ly: 51 })}
    ${box(420, 40, 180, 34, "control", "WAIT → EXECUTE", { mark: 5 })}
    ${arrow(510, 74, 510, 110, { label: "in_execute", lx: 514, ly: 96 })}
    ${box(380, 110, 220, 34, "control", "x: warp in EXECUTE · mux", { mark: 3 })}
    ${arrow(380, 127, 312, 127, { label: "op, rs, rt", lx: 326, ly: 120 })}
    ${box(196, 112, 116, 30, "compute", "ALU × 4", { mark: 3 })}
    ${arrow(254, 142, 254, 176, { label: "alu_result[i]", lx: 258, ly: 164 })}
    ${box(150, 176, 210, 32, "storage", "result latch · warp w, thread i", { mark: 6 })}
  </g>`, "The arbiter's wires: each warp in WAIT raises want_exec; first_from picks one from eptr; grant moves that warp to EXECUTE; the mux sends its operands to the four ALUs; each thread latches its result");
}
function hdl(slide, H) {
  const spec = HDLSPEC[slide.file], text = H.files[slide.file].split("\n");
  const port = (p) => `<div class="prt"><code>${esc(p[0])}</code> <span class="w">${esc(p[1])}</span><small>${esc(p[2])}</small></div>`;
  const ports = `<div class="ports"><div class="pttl">module ${esc(slide.module)}</div><div class="pcols"><div><div class="ph">in</div>${spec.ports.in.map(port).join("")}</div><div><div class="ph">out</div>${spec.ports.out.map(port).join("")}</div></div></div>`;
  const KW = /\b(module|endmodule|input|output|logic|assign|always_ff|always_comb|begin|end|if|else|case|endcase|default|for|int|localparam|function|endfunction|automatic|genvar|posedge)\b/g;
  const chunk = (m) => m.lines.map(([a, b]) => {
    const ls = text.slice(a - 1, b), pad = Math.min(...ls.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length));
    return ls.map((l, i) => { const [code, ...c] = esc(l.slice(pad)).split("//");
      return `<div><span class="ln">${a + i}</span>${code.replace(KW, '<span class="kw">$1</span>')}${c.length ? `<span class="cm">//${c.join("//")}</span>` : ""}</div>`; }).join("");
  }).join(`<div class="sk"><span class="ln"></span>…</div>`);
  const code = spec.marks.map((m) => `<section class="hk" data-mark="${m.n}" style="--k:${col(m.k)}"><div class="hh"><span class="mk">${m.n}</span>${esc(m.what)}</div><pre>${chunk(m)}</pre></section>`).join("");
  return ports + `<figure class="sketch">${sketchWarps()}</figure><div class="src">${esc(slide.file)}.sv · the chip's RTL · press a number to find its lines</div>` + code;
}

// ---------- the words: Feranno's, or a marked gap ----------
const slot = (T, id) => T[id] ? `<p class="slot">${esc(T[id])}</p>` : `<p class="slot gap">[your words · ${id}]</p>`;

// ---------- one slide ----------
// ctx: { TR: traces.json, H: hdl-chip.json, CELLS: cells.json, T: design-text.json, i, n }
export function render(el, s, ctx) {
  const head = `<header class="dh"><span class="ch">${esc(s.ch)}</span><span class="vw">${esc(s.view)}</span></header>`;
  el.className = "dz " + s.kind;
  if (s.kind === "arch") {
    el.innerHTML = head + `<div class="figs"><figure>${gpuFigure(["core"])}</figure><figure>${coreFigure(s.lit.core)}</figure></div>` +
      keyRow(["control", "compute", "storage", "memory", "offchip"]) + slot(ctx.T, s.id);
  } else if (s.kind === "trace") {
    const t = ctx.TR[s.feat];
    el.innerHTML = head + `<div class="big">${fmt(t.before.clocks)} → ${fmt(t.after.clocks)} <small>clocks for the ball</small></div>` +
      `<div class="scrollx">${strip(t.before, s.names[0], s.names[0])}${strip(t.after, s.names[1], s.names[1])}</div>` + stageKey() + slot(ctx.T, s.id);
  } else if (s.kind === "hdl") {
    el.innerHTML = head + hdl(s, ctx.H) + slot(ctx.T, s.id);
    el.querySelectorAll("[data-mark]").forEach((m) => m.addEventListener("click", () => {
      const n = m.dataset.mark, t = el.querySelector(`.hk[data-mark="${n}"]`); if (!t) return;
      el.querySelectorAll(".hk.on").forEach((x) => x.classList.remove("on")); t.classList.add("on");
      t.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }));
  } else if (s.kind === "chip") {
    const P = ctx.CELLS.parts, tot = s.parts.reduce((a, p) => a + P[p].cells, 0);
    el.innerHTML = head + `<div class="win"></div><div class="foot">` +
      `<div class="big">${fmt(tot)} <small>of ${fmt(ctx.TOTAL ?? ctx.CELLS.logic_cells)} logic cells</small></div>` +
      `<ul class="parts">${s.parts.map((p) => `<li><i style="background:${col(P[p].kind)}"></i>${esc(PART[p])}<span>${fmt(P[p].cells)}</span></li>`).join("")}</ul>` +
      `<div class="dkey">${["control", "compute", "storage", "memory", "pins"].map((k) => `<span><i style="background:${col(k)}"></i>${KINDS[k].name}</span>`).join("")}<span><i style="background:#3a4449"></i>the rest of the die</span></div>` +
      slot(ctx.T, s.id) + `</div>`;
  } else if (s.kind === "pan") {
    const links = GDS.map((g) => `<div><a href="${g.href}" download>${esc(g.label)} <small>${g.size}</small></a><a href="${viewer(g.href)}" target="_blank" rel="noopener">open in a viewer</a></div>`).join("");
    el.innerHTML = head + `<div class="win"></div><div class="foot">` +
      (s.size ? `<div class="big">${s.size} <small>${fmt(s.cells)} logic cells</small></div>` : "") +
      `<svg class="mini" viewBox="-2 -2 1384 ${M2 + 230}" width="100%" role="img" aria-label="Both layouts drawn to one scale, with the part the camera shows marked">` +
      `<rect x="0" y="${M1}" width="1378.16" height="225.76" class="die${s.die === "tiny" ? " dim" : ""}"/><text x="0" y="${M1 - 14}">beyond-tinygpu · 1,378 µm</text>` +
      `<rect x="0" y="${M2}" width="508.76" height="225.76" class="die${s.die === "beyond" ? " dim" : ""}"/><text x="0" y="${M2 - 14}">tiny-gpu's design · 509 µm</text>` +
      (s.die !== "both" ? `<rect class="vr" x="0" y="0" width="0" height="0"/>` : "") + `</svg>` +
      `<div class="dkey">${LAYERS.map(([n, c]) => `<span><i style="background:${c}"></i>${n}</span>`).join("")}</div>` +
      `<div class="scalebar"><i></i><span></span>${s.die !== "both" ? `<button type="button" class="again">Pan again</button>` : ""}</div>` + slot(ctx.T, s.id) + `<div class="gds">${links}</div></div>`;

  }
}

// Fabrication's pans: where the camera is, on a map of both layouts at one scale, and a scale bar.
// cam: the camera ({ at, d }); px: screen pixels per µm; G: the dies' sizes and where tiny-gpu's sits
export function panHud(el, cam, px, G) {
  const win = el.querySelector(".win"), vr = el.querySelector(".vr"), bar = el.querySelector(".scalebar");
  if (!win || !bar) return;
  const w = innerWidth / px, h = win.getBoundingClientRect().height / px;
  const tiny = cam.at[1] < 0, both = Math.abs(cam.at[1] - (G.TY0 + G.H) / 2) < 1;
  const y0 = tiny ? G.TY0 : 0, top = tiny ? M2 : M1;
  if (!both && vr) {
    vr.setAttribute("x", Math.max(0, cam.at[0] - w / 2)); vr.setAttribute("width", Math.min(w, (tiny ? G.TW : G.W)));
    const yc = top + (G.H - (cam.at[1] - y0)), hh = Math.min(h, G.H);
    vr.setAttribute("y", yc - hh / 2); vr.setAttribute("height", hh);
  }
  const want = 120 / px, L = [10, 20, 50, 100, 200, 500].find((x) => x >= want * 0.6) ?? 500;
  bar.querySelector("i").style.width = L * px + "px"; bar.querySelector("span").textContent = `${L} µm`;
}
