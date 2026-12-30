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
// chapter, view (the second word of the header), and what each view draws. The order is the ladder's:
// the whole GPU, tiny-gpu's core, the ALU, then each feature beyond-tinygpu added, in the order it was built.
const W1 = ["registers.w1", "lsu.w1", "pc.w1", "decoder.w1", "fetchahead.w1", "fetcher.w1", "scheduler.w1", "arbiter"];
export const SLIDES = [
  // tiny-gpu, as it was before anything was added
  { id: "core-arch", ch: "tiny-gpu", view: "Architecture", kind: "arch", gpu: ["core"], tiny: true },
  { id: "core-run", ch: "tiny-gpu", view: "In practice", kind: "trace", one: "core", names: ["tiny-gpu, one warp"] },
  { id: "core-hdl", ch: "tiny-gpu", view: "HDL", kind: "hdl", file: "warps", spec: "core" },
  { id: "alu-hdl", ch: "tiny-gpu", view: "HDL", kind: "hdl", file: "alu" },
  { id: "gpu-hdl", ch: "tiny-gpu", view: "HDL", kind: "hdl", file: "dispatcher" },
  // where tiny-gpu's 30,849 clocks go, and what each feature below takes out of them (rtl/breakdown.json)
  { id: "clocks", ch: "Clocks", view: "The ball", kind: "clocks" },
  // each speed feature, in the order of the clock bucket it cuts: diagram, run, HDL
  { id: "cache-arch", ch: "Instruction cache", view: "Architecture", kind: "arch", gpu: ["core"], core: ["cache"] },
  { id: "cache-run", ch: "Instruction cache", view: "In practice", kind: "trace", feat: "cache", names: ["divergence", "instruction cache"], cut: ["gpu_one_divergence", "gpu_one_cache", 1], cells: ["icache"] },
  { id: "cache-hdl", ch: "Instruction cache", view: "HDL", kind: "hdl", file: "warps", spec: "cache" },
  { id: "fa-arch", ch: "Fetch ahead", view: "Architecture", kind: "arch", gpu: ["core"], core: ["fetchahead"] },
  { id: "fa-run", ch: "Fetch ahead", view: "In practice", kind: "trace", feat: "pipeline", names: ["instruction cache", "fetch ahead"], cut: ["gpu_one_cache", "gpu_one_pipeline", 1], cells: ["fetchahead.w0", "fetchahead.w1"] },
  { id: "fa-hdl", ch: "Fetch ahead", view: "HDL", kind: "hdl", file: "warps", spec: "fetchahead" },
  { id: "warps-arch", ch: "Two warps", view: "Architecture", kind: "arch", gpu: ["core"], core: ["w1", "arbiter"] },
  { id: "warps-run", ch: "Two warps", view: "In practice", kind: "trace", feat: "warps", names: ["one warp", "two warps"], cut: ["gpu_one_pipeline", "gpu_one_warps", 3], cells: W1 },
  { id: "warps-hdl", ch: "Two warps", view: "HDL", kind: "hdl", file: "warps", spec: "warps" },
  // divergence last: it fixes wrong pixels and costs clocks
  { id: "div-run", ch: "Divergence", view: "In practice", kind: "trace", feat: "divergence", names: ["tiny-gpu", "divergence"], lanes: true, wrong: true, cells: ["pc.w0", "pc.w1"] },
  { id: "div-hdl", ch: "Divergence", view: "HDL", kind: "hdl", file: "warps", spec: "divergence" },
  { id: "all-chip", ch: "All together", view: "On the chip", kind: "chip", parts: Object.keys(PART), byKind: true },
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

// which boxes a figure lights: "all" lights nothing and dims nothing; otherwise the named parts get a white
// outline and the rest is dimmed
const looks = (lit) => {
  const L = new Set(lit), all = L.has("all");
  return { on: (k) => !all && L.has(k), dim: (k) => !all && !L.has(k) };
};

// the GPU on the chip, as cover.svg draws it, with the part a view zooms into lit
function gpuFigure(lit, coreLabel = "Core\n2 warps × 4 threads") {
  const { on, dim } = looks(lit);
  const o = (k, x = {}) => ({ ...x, lit: on(k), dim: dim(k) });
  return svg(240, 318, `
    <text x="0" y="12" class="ttl">GPU</text>
    <rect x="0.5" y="20.5" width="239" height="200" rx="6" class="frame"/>
    ${arrow(45, -0, 45, 30, { label: "thread count", lx: 50, ly: 12 })}
    ${box(10, 32, 70, 30, "storage", "DCR", o("dcr"))}
    ${box(90, 32, 140, 30, "control", "Dispatcher", o("dispatcher"))}
    ${box(10, 84, 220, 70, "none", coreLabel, o("core"))}
    ${arrow(150, 62, 150, 84, { label: "block, start", lx: 145, ly: 77, anchor: "end" })}
    ${arrow(190, 84, 190, 62, { label: "" })}
    <text x="195" y="77" class="wl">done</text>
    ${box(10, 170, 105, 40, "memory", "Program memory\ncontroller", o("progmem", { small: true }))}
    ${box(125, 170, 105, 40, "memory", "Data memory\ncontroller", o("datamem", { small: true }))}
    ${arrow(62, 154, 62, 170)}${arrow(177, 154, 177, 170)}
    <text x="72" y="250" class="ttl">Off the chip</text>
    <rect x="0.5" y="254.5" width="239" height="62" rx="6" class="frame"/>
    ${box(10, 266, 105, 40, "offchip", "Program\nmemory", { small: true })}
    ${box(125, 266, 105, 40, "offchip", "Data\nmemory", { small: true })}
    ${arrow(62, 210, 62, 266, { label: "1 byte a clock", lx: 68, ly: 232 })}${arrow(177, 210, 177, 266)}
  `, "The GPU: DCR, dispatcher, one core, program and data memory controllers, and the program and data memory off the chip");
}

// the finished core, two warps. lit: the parts a slide is about ("w1": all of warp 1)
function coreFigure(lit) {
  const { on, dim } = looks(lit), w1 = on("w1");
  const b = (k, kind, x, y, w, h, label, small) => {
    const L = on(k) || (w1 && x >= 190);
    return box(x, y, w, h, kind, label, { lit: L, dim: !L && dim(k), small });
  };
  let lanes = "";
  for (const x0 of [10, 190]) for (let i = 0; i < 4; i++) {
    const x = x0 + i * 42;
    lanes += b("pc", "control", x, 196, 38, 24, "PC", true) + b("regs", "storage", x, 224, 38, 24, "Regs", true) + b("lsu", "memory", x, 252, 38, 24, "LSU", true);
  }
  let warps = "";
  for (const x of [10, 190]) warps +=
    b("fetcher", "memory", x, 82, 84, 28, "Fetcher", true) + b("fetchahead", "memory", x + 88, 82, 82, 28, "Fetch ahead", true) +
    b("decoder", "control", x, 118, 170, 28, "Decoder") + b("stage", "control", x, 154, 170, 28, "Stage control · F D R W E U");
  return svg(360, 430, `
    <text x="0" y="12" class="ttl">Core, inside</text>
    <text x="360" y="12" class="wl" text-anchor="end">↑ program memory controller</text>
    ${box(10, 22, 340, 34, "storage", "Instruction cache · 32 lines, both warps", { lit: on("cache"), dim: dim("cache") })}
    <text x="10" y="76" class="wh">warp 0</text><text x="190" y="76" class="wh">warp 1</text>
    ${warps}
    ${arrow(95, 56, 95, 82, { dim: dim("cache") && dim("fetcher") && dim("fetchahead") })}${arrow(275, 56, 275, 82, { dim: dim("cache") && dim("fetcher") && dim("fetchahead") })}
    ${lanes}
    <text x="10" y="292" class="wl">4 threads</text><text x="190" y="292" class="wl">4 threads</text>
    ${arrow(95, 296, 95, 318, { label: "rs, rt, op", dim: dim("arbiter") && dim("alu") })}
    ${arrow(275, 296, 275, 318, { label: "rs, rt, op", dim: dim("arbiter") && dim("alu") })}
    ${box(10, 318, 340, 32, "control", "ALU arbiter · one warp in EXECUTE a clock", { lit: on("arbiter"), dim: dim("arbiter") })}
    ${[0, 1, 2, 3].map((i) => box(10 + i * 87, 366, 79, 30, "compute", "ALU", { lit: on("alu"), dim: dim("alu") })).join("")}
    ${arrow(180, 350, 180, 366, { dim: dim("arbiter") && dim("alu") })}
    <path d="M350,381 L358,381 L358,236 L355,236" class="wire${dim("arbiter") && dim("alu") && dim("regs") ? " dim" : ""}" marker-end="url(#ah)"/>
    <text x="356" y="412" class="wl" text-anchor="end">result → the warp's Regs</text>
    <text x="10" y="426" class="wl">LSUs ↓ data memory controller, 8 ports</text>
  `, "The finished core: a shared instruction cache, two warps each with a fetcher, fetch ahead, decoder, stage control and four threads of PC, registers and LSU, an ALU arbiter and four shared ALUs");
}

// tiny-gpu's core, as Majmudar built it: one warp, an ALU in every thread, no cache
function tinyCoreFigure() {
  let lanes = "";
  for (let i = 0; i < 4; i++) {
    const x = 10 + i * 86;
    lanes += box(x, 148, 80, 26, "control", "PC", { small: true }) + box(x, 178, 80, 26, "compute", "ALU", { small: true }) +
      box(x, 208, 80, 26, "storage", "Regs", { small: true }) + box(x, 238, 80, 26, "memory", "LSU", { small: true });
  }
  return svg(360, 300, `
    <text x="0" y="12" class="ttl">Core, inside</text>
    <text x="360" y="12" class="wl" text-anchor="end">↑ program memory controller</text>
    ${arrow(60, 16, 60, 26)}
    ${box(10, 26, 160, 30, "memory", "Fetcher")}
    ${box(180, 26, 170, 30, "control", "Decoder")}
    ${box(10, 66, 340, 32, "control", "Scheduler · F D R W E U")}
    <text x="10" y="126" class="wh">one warp</text><text x="350" y="126" class="wl" text-anchor="end">thread 0 … thread 3</text>
    ${arrow(180, 98, 180, 146)}
    ${lanes}
    <text x="10" y="292" class="wl">LSUs ↓ data memory controller, 4 ports</text>
  `, "tiny-gpu's core: a fetcher, a decoder and a scheduler for one warp, and four threads, each with its own PC, ALU, registers and LSU");
}

function keyRow(kinds, litLabel) {
  return `<div class="dkey">${kinds.map((k) => `<span><i style="background:${col(k)}"></i>${KINDS[k].name}</span>`).join("")}${litLabel ? `<span><i class="litkey"></i>${litLabel}</span>` : ""}</div>`;
}

// ---------- the clock-by-clock strip (the same picture as the Run tab's) ----------
// win: one window of traces.json; lanes: draw each clock's four threads under it, lit where the thread is active
function strip(win, title, lanes) {
  const n = win.rows[0].s.length, lw = 54, rh = 20;
  const cw = n <= 42 ? 13 : Math.floor((556 / n) * 100) / 100, lh = lanes ? 20 : 0;
  const rows = win.rows.length;
  let g = "";
  win.rows.forEach((r, w) => {
    const y = 4 + w * (rh + 8 + lh);
    g += `<text x="${lw - 8}" y="${y + 14}" text-anchor="end" class="wl">warp ${w}</text>`;
    if (lanes) g += `<text x="${lw - 8}" y="${y + rh + 13}" text-anchor="end" class="ck">threads</text>`;
    for (let i = 0; i < n; i++) {
      const L = r.s[i], x = lw + i * cw;
      if (r.pf[i] === "f") g += `<rect x="${x + 0.5}" y="${y + rh + 1}" width="${Math.max(1, cw - 1)}" height="3" fill="${col("memory")}"/>`;
      if (lanes && L !== ".") for (let t = 0; t < 4; t++) if (r.act[i] >> t & 1)
        g += `<rect x="${x}" y="${y + rh + 4 + t * 4}" width="${cw}" height="3" fill="#c9d6da"/>`;
      if (L === ".") continue;
      const [, k, a] = STAGE[L], gap = cw >= 6 ? 1 : 0;
      g += `<rect x="${x + gap}" y="${y}" width="${cw - 2 * gap}" height="${rh}" rx="${gap ? 2 : 0}" fill="${col(k)}" fill-opacity="${a * 0.85}" stroke="${col(k)}" stroke-opacity="${L === "e" && gap ? 0.9 : 0}"/>` +
        (cw >= 10.5 ? `<text x="${x + cw / 2}" y="${y + 14}" text-anchor="middle" class="st${a > 0.6 ? " dk" : ""}">${L.toUpperCase()}</text>` : "");
    }
  });
  const ya = 4 + rows * (rh + 8 + lh);
  g += `<text x="${lw - 8}" y="${ya + 14}" text-anchor="end" class="wl">ALUs</text>`;
  for (let i = 0; i < n; i++) if (win.rows.some((r) => r.s[i] === "E")) g += `<rect x="${lw + i * cw + (cw >= 6 ? 1 : 0)}" y="${ya}" width="${cw >= 6 ? cw - 2 : cw}" height="${rh}" rx="${cw >= 6 ? 2 : 0}" fill="${col("compute")}"/>`;
  const yx = ya + rh + 6, step = n <= 50 ? 10 : 40;
  g += `<line x1="${lw}" y1="${yx}" x2="${lw + n * cw}" y2="${yx}" class="ax"/>`;
  for (let i = 0; i <= n; i += step) g += `<line x1="${lw + i * cw}" y1="${yx}" x2="${lw + i * cw}" y2="${yx + 4}" class="ax"/><text x="${lw + i * cw}" y="${yx + 16}" text-anchor="${i ? (i + step > n ? "end" : "middle") : "start"}" class="ck">${i ? "" : "clock "}${fmt(win.from + i)}</text>`;
  const H = yx + 22, Wd = lw + n * cw + 4;
  return `<div class="trow" style="max-width:${Wd}px"><div class="thead"><b>${esc(title)}</b><span>${fmt(win.clocks)} clocks · ALUs used ${win.busy}%</span></div>` +
    svg(Wd, H, g, `${title}: each warp's stage on clocks ${win.from} to ${win.from + n - 1}`) + `</div>`;
}
function stageKey(lanes, noAhead) {
  return `<div class="dkey">${Object.entries(STAGE).map(([L, [n, k, a]]) => `<span><i style="background:${a ? col(k) : "transparent"};opacity:${a ? Math.max(0.5, a) : 1};border:1px solid ${col(k)}"></i>${L} ${n}</span>`).join("")}${noAhead ? "" : `<span><i style="height:3px;background:${col("memory")}"></i>fetch ahead out</span>`}${lanes ? `<span><i style="height:8px;background:repeating-linear-gradient(#c9d6da 0 2px,transparent 2px 3px)"></i>active threads</span>` : ""}</div>`;
}



// the lines under a feature's number: the clock bucket it cuts (rtl/breakdown.json), the wrong pixels it removes, its cells
function featureLines(s, ctx) {
  const P = ctx.CELLS.parts, out = [];
  if (s.cut) {
    const [from, to, i] = s.cut, n = ctx.BD.order[i];
    out.push(`<div class="cut"><i style="background:${col(CLOCK_KINDS[i])}"></i>${esc(n)} <b>${fmt(ctx.BD[from][i])} → ${fmt(ctx.BD[to][i])}</b></div>`);
  }
  if (s.wrong) out.push(`<div class="cut">Wrong pixels <b>${ctx.WRONG.length} → 0</b>${wrongGrid(ctx.WRONG)}</div>`);
  if (s.cells) out.push(`<div class="cut">Logic cells <b>${fmt(s.cells.reduce((a, p) => a + P[p].cells, 0))}</b> of ${fmt(ctx.TOTAL ?? ctx.CELLS.logic_cells)}</div>`);
  return out.join("");
}
// the ball's 16 × 16 pixels as tiny-gpu drew them, the wrong ones outlined (assets/run_tiny.json)
function wrongGrid(wrong) {
  const W = new Set(wrong), k = 9;
  let g = "";
  for (let i = 0; i < 256; i++) g += `<rect x="${(i % 16) * k}" y="${Math.floor(i / 16) * k}" width="${k - 1}" height="${k - 1}" fill="${W.has(i) ? "none" : "#2c373c"}" stroke="${W.has(i) ? "#ff3b30" : "none"}" stroke-width="1.2"/>`;
  return svg(16 * k, 16 * k, g, `The ball's 16 by 16 pixels; ${wrong.length} are wrong on tiny-gpu's design`).replace('style="max-width:100%', 'style="margin-top:6px;max-width:100%');
}

// ---------- where the clocks go: one bar per design, split by what the core waits on (rtl/breakdown.json) ----------
const CLOCK_ROWS = [["gpu_one_core", "tiny-gpu"], ["gpu_one_divergence", "divergence"], ["gpu_one_cache", "instruction cache"],
  ["gpu_one_pipeline", "fetch ahead"], ["gpu_one_warps", "two warps"]];
const CLOCK_KINDS = ["compute", "memory", "offchip", "control"];   // ALUs working, fetching, waiting on data memory, fixed steps
function clocksFigure(BD) {
  const lw = 118, w = 450, rh = 46, gap = 22, top = 18;
  const sum = (v) => v.reduce((a, b) => a + b, 0);
  const mx = Math.max(...CLOCK_ROWS.map(([k]) => sum(BD[k]))), base = sum(BD.gpu_one_core), sc = w / mx;
  let g = `<line x1="${lw + base * sc}" y1="4" x2="${lw + base * sc}" y2="${top + CLOCK_ROWS.length * (rh + gap) - gap + 6}" stroke="#7f9299" stroke-dasharray="3 3"/>` +
    `<text x="${lw + base * sc}" y="-4" text-anchor="middle" class="ck">tiny-gpu</text>`;
  CLOCK_ROWS.forEach(([k, name], r) => {
    const y = top + r * (rh + gap), v = BD[k];
    g += `<text x="${lw - 12}" y="${y + rh / 2 + 4}" text-anchor="end" class="wh">${esc(name)}</text>`;
    let x = lw;
    v.forEach((n, i) => {
      const ww = n * sc;
      g += `<rect x="${x + 0.5}" y="${y + 0.5}" width="${Math.max(0, ww - 2)}" height="${rh - 1}" rx="4" fill="${col(CLOCK_KINDS[i])}" fill-opacity="0.16" stroke="${col(CLOCK_KINDS[i])}"/>`;
      if (ww > 56) g += `<text x="${x + ww / 2}" y="${y + rh / 2 + 4}" text-anchor="middle" class="sm">${fmt(n)}</text>`;
      x += ww;
    });
    g += `<text x="${x + 10}" y="${y + rh / 2 + 5}" class="wh">${fmt(sum(v))}</text>`;
  });
  const H = top + CLOCK_ROWS.length * (rh + gap);
  const key = `<div class="dkey">${BD.order.map((n, i) => `<span><i style="background:${col(CLOCK_KINDS[i])}"></i>${esc(n)}</span>`).join("")}</div>`;
  const tbl = `<table class="ctab"><tr><th></th>${BD.order.map((n, i) => `<th><i style="background:${col(CLOCK_KINDS[i])}"></i>${esc(n)}</th>`).join("")}</tr>` +
    CLOCK_ROWS.map(([k, name]) => `<tr><td>${esc(name)}</td>${BD[k].map((n) => `<td>${fmt(n)}</td>`).join("")}</tr>`).join("") + `</table>`;
  return `<div class="big">${fmt(base)} <small>clocks for the ball</small></div>` +
    `<figure class="clk">${svg(lw + w + 70, H, g, "Clocks for the ball by design, split into ALUs working, fetching instructions, waiting on data memory and fixed steps")}</figure>` + tbl;
}

// ---------- the dispatcher at work: which block each warp holds, over the whole run ----------
function blocksFigure(B) {
  const lw = 54, w = 552, rh = 26, sc = w / B.clocks;
  let g = "";
  B.warps.forEach((segs, wi) => {
    const y = 4 + wi * (rh + 10);
    g += `<text x="${lw - 8}" y="${y + 17}" text-anchor="end" class="wl">warp ${wi}</text>`;
    segs.forEach(([a, b, k], j) => {
      const x = lw + a * sc, ww = Math.max(1, (b - a) * sc - 1);
      g += `<rect x="${x}" y="${y}" width="${ww}" height="${rh}" fill="${col("control")}" fill-opacity="${j % 2 ? 0.45 : 0.85}"/>`;
      if (ww > 14) g += `<text x="${x + ww / 2}" y="${y + 17}" text-anchor="middle" class="st dk">${k}</text>`;
    });
  });
  const yx = 4 + B.warps.length * (rh + 10);
  g += `<line x1="${lw}" y1="${yx}" x2="${lw + w}" y2="${yx}" class="ax"/>`;
  for (let c = 0; c <= B.clocks; c += 1000) g += `<line x1="${lw + c * sc}" y1="${yx}" x2="${lw + c * sc}" y2="${yx + 4}" class="ax"/><text x="${lw + c * sc}" y="${yx + 16}" text-anchor="${c ? "middle" : "start"}" class="ck">${c ? "" : "clock "}${fmt(c)}</text>`;
  g += `<text x="${lw + w}" y="${yx + 16}" text-anchor="end" class="ck">${fmt(B.clocks)}</text>`;
  const n = B.warps.reduce((a, s) => a + s.length, 0);
  return `<div class="big">${n} <small>blocks of 4 threads, ${B.warps.length} warps, ${fmt(B.clocks)} clocks</small></div>` +
    `<div class="scrollx"><div class="trow">${svg(lw + w + 4, yx + 22, g, `The block each warp holds over the run: ${n} blocks, numbered in the order the dispatcher sends them`)}</div></div>`;
}

// ---------- the HDL with its wires ----------
// ports: the module's, with where each comes from or goes to; marks: the numbered places in the sketch, each a
// set of line ranges in the file. A feature inside warps.sv has no ports of its own.
const HDLSPEC = {
  dispatcher: {
    module: "dispatcher",
    ports: {
      in: [["start", "1", "the host"], ["thread_count", "[7:0]", "DCR"], ["core_done", "[1:0]", "warps · done"]],
      out: [["core_start, core_reset", "[1:0]", "warps · start, warp_reset"], ["core_block_id", "[1:0][7:0]", "warps · block_id"],
        ["core_thread_count", "[1:0][2:0]", "warps · thread_count"], ["done", "1", "the host"]],
    },
    marks: [
      { n: 1, k: "control", what: "total_blocks: thread_count over 4, rounded up", lines: [[21, 21]] },
      { n: 2, k: "control", what: "an idle warp slot gets the next block", lines: [[32, 40]] },
      { n: 3, k: "control", what: "a finished block: the slot goes back to idle", lines: [[41, 45]] },
      { n: 4, k: "control", what: "done once every block is back", lines: [[47, 49]] },
    ],
    sketch: () => svg(624, 246, `<g transform="translate(2,10)">
      ${box(0, 0, 70, 30, "storage", "DCR")}
      ${arrow(70, 15, 168, 15, { label: "thread_count", lx: 76, ly: 8 })}
      ${box(168, 0, 250, 30, "control", "total_blocks = ⌈thread_count / 4⌉", { mark: 1 })}
      ${box(0, 70, 130, 34, "control", "warp slot i idle")}
      ${arrow(130, 87, 180, 87)}
      ${arrow(293, 30, 293, 62, { label: "sent < total_blocks", lx: 298, ly: 50 })}
      ${box(180, 62, 260, 50, "control", "block_id ← sent\nthread_count ← min(left, 4)", { mark: 2 })}
      ${arrow(440, 87, 500, 87, { label: "start[i]", lx: 444, ly: 80 })}
      ${box(500, 70, 108, 34, "none", "warps")}
      <path d="M554,104 L554,157 L442,157" class="wire" marker-end="url(#ah)"/><text x="560" y="134" class="wl">done[i]</text>
      ${box(180, 140, 260, 34, "control", "warp_reset[i] ← 1 · finished + 1", { mark: 3 })}
      <path d="M180,157 L65,157 L65,106" class="wire" marker-end="url(#ah)"/>
      ${arrow(310, 174, 310, 196)}
      ${box(180, 196, 260, 30, "control", "blocks_done == total_blocks", { mark: 4 })}
      ${arrow(180, 211, 100, 211, { label: "done → host", lx: 96, ly: 204, anchor: "end" })}
    </g>`, "The dispatcher's wires: the DCR's thread count sets the number of blocks; each idle warp slot gets the next block and starts; a finished warp goes back to idle; done rises once every block is back"),
  },
  alu: {
    module: "alu",
    ports: {
      in: [["op", "[1:0]", "the decoder, through the arbiter"], ["rs, rt", "[7:0]", "the thread's registers"]],
      out: [["result", "[7:0]", "the thread's registers, in UPDATE"], ["nzp", "[2:0]", "the thread's PC, for BRnzp"]],
    },
    marks: [
      { n: 1, k: "compute", what: "ADD and SUB wrap at 256", lines: [[11, 12]] },
      { n: 2, k: "compute", what: "MUL keeps the low 8 bits", lines: [[13, 13]] },
      { n: 3, k: "compute", what: "DIV, and divide by zero", lines: [[14, 14]] },
      { n: 4, k: "compute", what: "op picks one answer", lines: [[9, 10], [15, 16]] },
      { n: 5, k: "compute", what: "the compare flags for CMP", lines: [[18, 18]] },
    ],
    sketch: () => svg(624, 226, `<g transform="translate(2,10)">
      ${box(0, 34, 70, 28, "storage", "rs [7:0]", { small: true })}
      ${box(0, 82, 70, 28, "storage", "rt [7:0]", { small: true })}
      <path d="M70,48 L112,48 M70,96 L112,96 M112,8 L112,186" class="wire"/>
      ${["ADD", "SUB", "MUL · low 8 bits", "DIV · ÷0 → FF"].map((t, i) => arrow(112, 14 + i * 36, 150, 14 + i * 36) +
        box(150, i * 36, 150, 28, "compute", t, { mark: [1, 1, 2, 3][i], small: true }) + arrow(300, 14 + i * 36, 350, 66)).join("")}
      ${box(350, 36, 80, 60, "compute", "pick\nby op", { mark: 4 })}
      ${arrow(390, 4, 390, 36, { label: "op [1:0]", lx: 396, ly: 18 })}
      ${arrow(430, 66, 476, 66, { label: "result", lx: 434, ly: 59 })}
      ${box(476, 52, 130, 28, "storage", "Regs, in UPDATE", { small: true })}
      ${arrow(112, 186, 150, 186)}
      ${box(150, 172, 200, 28, "compute", "rs < rt · rs == rt · rs > rt", { mark: 5, small: true })}
      ${arrow(350, 186, 476, 186, { label: "nzp [2:0]", lx: 368, ly: 179 })}
      ${box(476, 172, 130, 28, "control", "PC, for BRnzp", { small: true })}
    </g>`, "The ALU's wires: rs and rt go to an adder, a subtractor, a multiplier and a divider and to a comparator; op picks one result for the registers, and the comparator's three flags go to the PC"),
  },
  core: {
    module: "warps",
    marks: [
      { n: 1, k: "control", what: "eight states in a 3-bit core_state", lines: [[32, 33]] },
      { n: 2, k: "control", what: "each stage switches its parts on", lines: [[123, 130]] },
      { n: 3, k: "control", what: "IDLE: start a block", lines: [[167, 171]] },
      { n: 4, k: "memory", what: "FETCH: wait for the fetcher", lines: [[172, 175]] },
      { n: 5, k: "control", what: "DECODE, then REQUEST", lines: [[176, 183]] },
      { n: 6, k: "compute", what: "WAIT for the LSUs, then EXECUTE", lines: [[184, 185]] },
      { n: 7, k: "storage", what: "UPDATE: the next instruction, or DONE", lines: [[186, 194]] },
    ],
    sketch: () => {
      const st = [["FETCH", "F", 4, "fetcher"], ["DECODE", "D", 5, "decoder"], ["REQUEST", "R", 5, "LSUs ask\ndata memory"],
        ["WAIT", "W", 6, "LSUs wait"], ["EXECUTE", "E", 6, "ALUs"], ["UPDATE", "U", 7, "Regs write ·\nnext PC"]];
      return svg(624, 236, `<g transform="translate(2,10)">
        ${box(0, 0, 100, 30, "control", "IDLE · start", { mark: 3, small: true })}
        ${arrow(50, 30, 50, 52)}
        ${st.map(([name, L, m, who], i) => { const x = i * 102, k = STAGE[L][1];
          return box(x, 52, 90, 34, k, name, { mark: m, small: true }) + (i < 5 ? arrow(x + 90, 69, x + 102, 69) : "") +
            `<path d="M${x + 45},86 L${x + 45},112" class="wire dim" stroke-dasharray="3 3"/>` +
            box(x, 112, 90, 40, "none", who, { small: true }); }).join("")}
        <path d="M555,52 L555,40 L72,40 L72,52" class="wire" marker-end="url(#ah)"/>
        <text x="320" y="34" class="wl" text-anchor="middle">next instruction</text>
        ${arrow(555, 40, 555, 6)}<text x="561" y="14" class="wl">DONE</text>
        ${box(0, 178, 260, 30, "control", "core_state · 8 states in 3 bits", { mark: 1, small: true })}
        ${box(290, 178, 300, 30, "control", "fetch_stage … update_stage → the parts", { mark: 2, small: true })}
      </g>`, "The core's six stages in a loop: fetch, decode, request, wait, execute, update, each switching on its part, then the next instruction or done");
    },
  },
  divergence: {
    module: "warps",
    marks: [
      { n: 1, k: "control", what: "a PC per thread, and a live mask", lines: [[143, 147]] },
      { n: 2, k: "control", what: "active: live and at the warp's PC", lines: [[148, 152]] },
      { n: 3, k: "control", what: "the lowest next PC among live threads", lines: [[153, 158]] },
      { n: 4, k: "control", what: "start: one live bit per thread in the block", lines: [[169, 170]] },
      { n: 5, k: "control", what: "UPDATE moves the warp to the lowest PC", lines: [[187, 190]] },
      { n: 6, k: "storage", what: "only active threads write and load", lines: [[228, 228]] },
    ],
    sketch: () => svg(624, 246, `<g transform="translate(2,10)">
      ${[0, 1, 2, 3].map((i) => box(0, i * 32, 90, 26, "control", `tpc[${i}]`, { mark: i ? 0 : 1, small: true }) + arrow(90, 13 + i * 32, 130, 13 + i * 32)).join("")}
      ${box(0, 136, 90, 26, "storage", "live[3:0]", { mark: 1, small: true })}
      ${arrow(90, 149, 130, 110)}
      ${box(130, 0, 160, 128, "control", "active[i] =\nlive[i] and\ntpc[i] == current_pc", { mark: 2 })}
      ${arrow(290, 30, 350, 30, { label: "active", lx: 296, ly: 23 })}
      ${box(350, 12, 140, 36, "storage", "Regs · LSU · PC on", { mark: 6, small: true })}
      ${arrow(420, 48, 420, 84, { label: "next_pc[i]", lx: 426, ly: 70 })}
      ${box(350, 84, 140, 40, "control", "lowest live\nnext PC", { mark: 3, small: true })}
      ${arrow(490, 104, 520, 104)}
      ${box(520, 84, 86, 40, "control", "current_pc", { mark: 5, small: true })}
      <path d="M563,124 L563,184 L210,184 L210,130" class="wire" marker-end="url(#ah)"/>
      <text x="390" y="178" class="wl" text-anchor="middle">current_pc</text>
      ${box(0, 196, 190, 28, "control", "live[i] ← i < thread_count", { mark: 4, small: true })}
      ${arrow(45, 196, 45, 164)}
    </g>`, "Divergence's wires: each thread keeps its own PC; a thread is active when it is live and at the warp's PC; the warp then moves to the lowest next PC among live threads"),
  },
  cache: {
    module: "warps",
    marks: [
      { n: 1, k: "storage", what: "32 lines, each with a tag and a valid bit", lines: [[48, 50]] },
      { n: 2, k: "storage", what: "the low 5 bits pick a line; a hit when its tag matches", lines: [[54, 56]] },
      { n: 3, k: "storage", what: "a hit answers in one clock", lines: [[67, 68]] },
      { n: 4, k: "memory", what: "a miss asks program memory", lines: [[69, 72]] },
      { n: 5, k: "storage", what: "the answer fills the line", lines: [[74, 80]] },
    ],
    sketch: () => svg(624, 246, `<g transform="translate(2,10)">
      ${box(0, 0, 110, 30, "memory", "fetcher: address", { small: true })}
      ${arrow(110, 15, 150, 15)}
      ${box(150, 0, 170, 30, "storage", "index = address[4:0]", { mark: 2, small: true })}
      ${arrow(235, 30, 235, 60)}
      ${box(150, 60, 170, 80, "storage", "32 lines\nline · tag · valid", { mark: 1 })}
      ${arrow(320, 100, 360, 100)}
      ${box(360, 80, 120, 40, "storage", "tag == address\nand valid", { mark: 2, small: true })}
      ${arrow(480, 92, 500, 30, { label: "hit", lx: 494, ly: 66 })}
      ${box(500, 10, 106, 34, "storage", "instruction,\n1 clock", { mark: 3, small: true })}
      ${arrow(420, 120, 420, 150, { label: "miss", lx: 426, ly: 140 })}
      ${box(360, 150, 246, 34, "memory", "program memory controller", { mark: 4, small: true })}
      <path d="M420,184 L420,214 L360,214" class="wire" marker-end="url(#ah)"/>
      ${box(150, 200, 210, 28, "storage", "line, tag, valid ← answer", { mark: 5, small: true })}
      ${arrow(235, 200, 235, 140)}
    </g>`, "The cache's wires: the address's low five bits pick one of 32 lines; a matching tag answers in one clock; a miss asks program memory and fills the line with the answer"),
  },
  fetchahead: {
    module: "warps",
    marks: [
      { n: 1, k: "memory", what: "the fetch-ahead registers", lines: [[119, 121]] },
      { n: 2, k: "memory", what: "the fetch ahead asks the cache too", lines: [[132, 134]] },
      { n: 3, k: "control", what: "REQUEST: ask for the next instruction", lines: [[180, 183]] },
      { n: 4, k: "memory", what: "the answer lands in pf_instr", lines: [[165, 165]] },
      { n: 5, k: "memory", what: "FETCH: use it if the PC matches", lines: [[172, 175]] },
      { n: 6, k: "storage", what: "UPDATE: skip FETCH", lines: [[190, 192]] },
    ],
    sketch: () => svg(624, 246, `<g transform="translate(2,10)">
      ${box(0, 0, 120, 34, "storage", "REQUEST", { mark: 3, small: true })}
      ${arrow(120, 17, 230, 17, { label: "pf_pc ← pc + 1", lx: 132, ly: 10 })}
      ${box(230, 0, 150, 34, "storage", "instruction cache", { mark: 2, small: true })}
      ${arrow(380, 17, 460, 17, { label: "f_ready", lx: 392, ly: 10 })}
      ${box(460, 0, 146, 34, "memory", "pf_instr · pf_state 2", { mark: 4, small: true })}
      ${box(230, 54, 150, 28, "memory", "pf_pc · pf_state · use_pf", { mark: 1, small: true })}
      <path d="M533,34 L533,104 L330,104 L330,126" class="wire" marker-end="url(#ah)"/>
      ${box(0, 126, 120, 34, "storage", "UPDATE", { mark: 6, small: true })}
      ${arrow(120, 143, 230, 143, { label: "next PC", lx: 132, ly: 136 })}
      ${box(230, 126, 200, 34, "control", "next PC == pf_pc ?", { small: true })}
      ${arrow(430, 143, 496, 143, { label: "yes", lx: 438, ly: 136 })}
      ${box(496, 126, 110, 34, "control", "DECODE", { small: true })}
      ${arrow(330, 160, 330, 196, { label: "no", lx: 336, ly: 182 })}
      ${box(230, 196, 200, 30, "memory", "FETCH", { mark: 5, small: true })}
    </g>`, "Fetch ahead's wires: in REQUEST the warp asks the cache for the instruction after this one; when the next PC matches it, the warp goes straight to DECODE and skips FETCH"),
  },
  warps: {
    module: "warps",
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
    sketch: () => svg(624, 226, `<g transform="translate(2,10)">
      ${box(0, 18, 120, 30, "control", "warp 0 · WAIT", { mark: 4 })}
      ${box(0, 66, 120, 30, "control", "warp 1 · WAIT", { mark: 4 })}
      ${arrow(120, 33, 196, 50, { label: "want_exec[0]", lx: 130, ly: 28 })}
      ${arrow(120, 81, 196, 64, { label: "want_exec[1]", lx: 130, ly: 92 })}
      ${box(196, 38, 150, 38, "control", "first_from(want, eptr)", { mark: 1 })}
      ${box(220, 0, 102, 24, "storage", "eptr", { mark: 2, small: true })}
      ${arrow(271, 24, 271, 38)}
      ${arrow(346, 57, 420, 57, { label: "grant[1:0]", lx: 356, ly: 51 })}
      ${box(420, 40, 180, 34, "control", "WAIT → EXECUTE", { mark: 5 })}
      ${arrow(510, 74, 510, 110, { label: "in_execute", lx: 514, ly: 96 })}
      ${box(380, 110, 220, 34, "control", "x: warp in EXECUTE · mux", { mark: 3 })}
      ${arrow(380, 127, 312, 127, { label: "op, rs, rt", lx: 322, ly: 141 })}
      ${box(196, 112, 116, 30, "compute", "ALU × 4", { mark: 3 })}
      ${arrow(254, 142, 254, 176, { label: "alu_result[i]", lx: 258, ly: 164 })}
      ${box(150, 176, 210, 32, "storage", "result latch · warp w, thread i", { mark: 6 })}
    </g>`, "The arbiter's wires: each warp in WAIT raises want_exec; first_from picks one from eptr; grant moves that warp to EXECUTE; the mux sends its operands to the four ALUs; each thread latches its result"),
  },
};
function hdl(slide, H) {
  const spec = HDLSPEC[slide.spec ?? slide.file], text = H.files[slide.file].split("\n");
  const port = (p) => `<div class="prt"><code>${esc(p[0])}</code> <span class="w">${esc(p[1])}</span><small>${esc(p[2])}</small></div>`;
  const ports = spec.ports ? `<div class="ports"><div class="pttl">module ${esc(spec.module)}</div><div class="pcols"><div><div class="ph">in</div>${spec.ports.in.map(port).join("")}</div><div><div class="ph">out</div>${spec.ports.out.map(port).join("")}</div></div></div>`
    : `<div class="ports in"><div class="pttl">inside module ${esc(spec.module)}</div></div>`;
  const KW = /\b(module|endmodule|input|output|logic|assign|always_ff|always_comb|begin|end|if|else|case|endcase|default|for|int|localparam|function|endfunction|automatic|genvar|posedge)\b/g;
  const chunk = (m) => m.lines.map(([a, b]) => {
    const ls = text.slice(a - 1, b), pad = Math.min(...ls.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length));
    return ls.map((l, i) => { const [code, ...c] = esc(l.slice(pad)).split("//");
      return `<div><span class="ln">${a + i}</span>${code.replace(KW, '<span class="kw">$1</span>')}${c.length ? `<span class="cm">//${c.join("//")}</span>` : ""}</div>`; }).join("");
  }).join(`<div class="sk"><span class="ln"></span>…</div>`);
  const code = spec.marks.map((m) => `<section class="hk" data-mark="${m.n}" style="--k:${col(m.k)}"><div class="hh"><span class="mk">${m.n}</span>${esc(m.what)}</div><pre>${chunk(m)}</pre></section>`).join("");
  return ports + `<figure class="sketch">${spec.sketch()}</figure><div class="src">${esc(slide.file)}.sv · the chip's RTL · press a number to find its lines</div>` + code;
}

// ---------- the words: Feranno's, or a marked gap ----------
const slot = (T, id) => T[id] ? `<p class="slot">${esc(T[id])}</p>` : `<p class="slot gap">[your words · ${id}]</p>`;

// ---------- one slide ----------
// ctx: { TR: traces.json, H: hdl-chip.json, CELLS: cells.json, T: design-text.json, i, n }
export function render(el, s, ctx) {
  const head = `<header class="dh"><span class="ch">${esc(s.ch)}</span><span class="vw">${esc(s.view)}</span></header>`;
  el.className = "dz " + s.kind;
  if (s.kind === "arch") {
    const all = s.gpu.includes("all");
    el.innerHTML = head + `<div class="figs"><figure>${gpuFigure(s.gpu, s.tiny ? "Core\n1 warp × 4 threads" : undefined)}</figure>` +
      `<figure>${s.tiny ? tinyCoreFigure() : coreFigure(s.core)}</figure></div>` +
      keyRow(["control", "compute", "storage", "memory", "offchip"], all ? "" : s.tiny ? "This slide's part" : "This feature's parts") + slot(ctx.T, s.id);
  } else if (s.kind === "trace") {
    if (s.one) {
      const t = ctx.TR[s.one];
      el.innerHTML = head + `<div class="big">${fmt(t.clocks)} <small>clocks for the ball</small></div>` +
        `<div class="scrollx">${strip(t, s.names[0])}</div>` + stageKey(false, true) + slot(ctx.T, s.id);
    } else {
      const t = ctx.TR[s.feat];
      el.innerHTML = head + `<div class="big">${fmt(t.before.clocks)} → ${fmt(t.after.clocks)} <small>clocks for the ball</small></div>` +
        featureLines(s, ctx) +
        `<div class="scrollx">${strip(t.before, s.names[0], s.lanes)}${strip(t.after, s.names[1], s.lanes)}</div>` + stageKey(s.lanes) + slot(ctx.T, s.id);
    }
  } else if (s.kind === "clocks") {
    el.innerHTML = head + clocksFigure(ctx.BD) + slot(ctx.T, s.id);
  } else if (s.kind === "blocks") {
    el.innerHTML = head + blocksFigure(ctx.TR.blocks) + slot(ctx.T, s.id);
  } else if (s.kind === "hdl") {
    el.innerHTML = head + hdl(s, ctx.H) + slot(ctx.T, s.id);
    el.querySelectorAll("[data-mark]").forEach((m) => m.addEventListener("click", () => {
      const n = m.dataset.mark, t = el.querySelector(`.hk[data-mark="${n}"]`); if (!t) return;
      el.querySelectorAll(".hk.on").forEach((x) => x.classList.remove("on")); t.classList.add("on");
      t.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }));
  } else if (s.kind === "chip") {
    const P = ctx.CELLS.parts, tot = s.parts.reduce((a, p) => a + (P[p]?.cells ?? 0), 0);
    el.innerHTML = head + `<div class="win"></div><div class="foot">` +
      `<div class="big">${fmt(tot)} <small>of ${fmt(ctx.TOTAL ?? ctx.CELLS.logic_cells)} cells on the finished chip, before fill and tap cells</small></div>` +
      (s.byKind ? `<div class="cut">tiny-gpu's design <b>${fmt(PANS[0].cells)}</b> logic cells</div>` : "") +
      (s.byKind ? `<ul class="parts">${["control", "compute", "storage", "memory", "pins"].map((k) => `<li><i style="background:${col(k)}"></i>${KINDS[k].name}<span>${fmt(s.parts.filter((p) => P[p].kind === k).reduce((a, p) => a + P[p].cells, 0))}</span></li>`).join("")}</ul>`
        : `<ul class="parts">${s.parts.map((p) => `<li><i style="background:${col(P[p].kind)}"></i>${esc(PART[p])}<span>${fmt(P[p].cells)}</span></li>`).join("")}</ul>`) +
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
