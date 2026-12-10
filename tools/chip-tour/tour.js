// The GPU card's last slide: follow pixel 40 of the ball from the whole chip to the ALU that shades it,
// watch block 10 run cycle by cycle, then go down into one of thread 0's register flip-flops.
//
// The chip: tiny-gpu's design as LibreLane laid it out (projects/beyond-tinygpu/chip-3d/chip.json, from
// tt-beyond-tinygpu run 47830060044). Which cells belong to which ALU, and what each one does on every
// cycle of block 10: projects/beyond-tinygpu/floorplan-block-tiny.json (same run; tools/floorplan/).
// The floorplan's coordinates are the layout's core, in 10 nm; the 3D chip's are the GDS, in µm:
// cell x − 2.46 µm, y − 0.43 µm (flip-flops − 0.59 µm, their GDS box is taller). Checked: 94% of ALU 0's
// cells land exactly on a 3D cell; the rest are off by 0.01 µm of rounding.
import { createChip } from "../../projects/beyond-tinygpu/chip-3d/engine.js";

const FPS = 30;
const ROOT = "../../projects/beyond-tinygpu/";
const [chipData, fp] = await Promise.all([
  fetch(ROOT + "chip-3d/chip.json").then((r) => r.json()),
  fetch(ROOT + "floorplan-block-tiny.json").then((r) => r.json()),
]);

// ---------- the floorplan's groups, in 3D chip µm ----------
const toChip = (r, ffShift = false) => {
  const out = [];
  for (let i = 0; i < r.length; i += 4) out.push((r[i] - 246) / 100, (r[i + 1] - (ffShift && r[i + 2] === 782 ? 59 : 43)) / 100, r[i + 2] / 100, r[i + 3] / 100);
  return out;
};
const G = Object.fromEntries(fp.groups.map((g, k) => [g.id, { ...g, bit: 1 << k, um: toChip(g.rects, true) }]));

// The four kinds of cycle, as on slide 3 (js/fpcompare.js): the first that applies
const KINDS = [
  ["ALUs working", "#d28e05"],
  ["Fetching instructions", "#338ced"],
  ["Waiting on data memory", "#e76624"],
  ["Fixed steps", "#00a888"],
];
const ALUS = ["alu.t0", "alu.t1", "alu.t2", "alu.t3"];
const ALU_ANY = ALUS.reduce((m, id) => m | G[id].bit, 0);
const kindOf = (c) => ((c[4] & ALU_ANY) ? 0 : c[0] === 1 ? 1 : c[0] === 4 ? 2 : 3);
// Which kind of work each group's cells do, for the colour they light up in
const ROLE = (id) => id.startsWith("alu") ? 0 : ["fetcher", "program_mem_controller"].includes(id) ? 1
  : id.startsWith("lsu") || id === "data_mem_controller" ? 2 : 3;
const cycles = fp.cycles, fetching = cycles.filter((c) => kindOf(c) === 1).length, aluBusy = cycles.filter((c) => c[4] & G["alu.t0"].bit).length;

// One of thread 0's register flip-flops (dfxtp_2, 7.82 µm wide), in a row the same way up as the
// flip-flop chip.json describes (odd rows), near the middle of the register cells
const regs = G["registers.t0"].um, cand = [];
for (let i = 0; i < regs.length; i += 4) if (Math.abs(regs[i + 2] - 7.82) < 0.01 && Math.round((regs[i + 1] + 0.59) / 2.72) % 2 === 1) cand.push([regs[i], regs[i + 1]]);
const mid = [cand.reduce((a, c) => a + c[0], 0) / cand.length, cand.reduce((a, c) => a + c[1], 0) / cand.length];
const ffAt = cand.sort((a, b) => Math.hypot(a[0] - mid[0], a[1] - mid[1]) - Math.hypot(b[0] - mid[0], b[1] - mid[1]))[0];

const stage = document.querySelector("#stage");
const chip = await createChip(stage, ROOT + "chip-3d/chip.json", { manual: true, ffAt, pixelRatio: Number(new URLSearchParams(location.search).get("dpr") ?? devicePixelRatio) });
const { W, H } = chip;
chip.setSafe({ bottom: 250, top: 40, right: 460, left: 60 }, 0);        // frame shots above the caption and the terms box
const SHADES = ["#f2a600", "#c98a12", "#a2711b", "#7d5a20"];
ALUS.forEach((id, k) => chip.overlay(id, G[id].um, SHADES[k]));
for (const id of Object.keys(G)) if (!ALUS.includes(id) && id !== "glue") chip.overlay(id, G[id].um, KINDS[ROLE(id)][1]);
const OTHERS = Object.keys(G).filter((id) => !ALUS.includes(id) && id !== "glue");

// ---------- where to pin each part's label: the densest 24 µm square of its cells ----------
// (away from the labels already placed in the same set, so they don't sit on each other)
function anchor(ids, used = []) {
  const bins = new Map();
  for (const id of ids) { const r = G[id].um; for (let i = 0; i < r.length; i += 4) {
    const k = `${Math.floor((r[i] + r[i + 2] / 2) / 24)},${Math.floor((r[i + 1] + r[i + 3] / 2) / 24)}`;
    bins.set(k, (bins.get(k) ?? 0) + r[i + 2] * r[i + 3]);
  } }
  const ranked = [...bins].sort((p, q) => q[1] - p[1]).map(([k]) => k.split(",").map((v) => Number(v) * 24 + 12));
  const at = ranked.find(([x, y]) => used.every(([ux, uy]) => Math.abs(x - ux) > 190 || Math.abs(y - uy) > 60)) ?? ranked[0];
  used.push(at);
  return at;
}
const labelSet = (list) => { const used = []; return list.map(([text, ids, colour]) => ({ text, at: anchor(ids, used), z: 0.6, colour })); };
const PARTS = labelSet([
  ["ALUs: do the arithmetic", ALUS, KINDS[0][1]],
  ["Fetcher: gets each instruction", ["fetcher", "program_mem_controller"], KINDS[1][1]],
  ["Memory units: load and store pixels", ["data_mem_controller", "lsu.t0", "lsu.t1", "lsu.t2", "lsu.t3"], KINDS[2][1]],
  ["Registers: hold each thread's numbers", ["registers.t0", "registers.t1", "registers.t2", "registers.t3"], KINDS[3][1]],
  ["Decoder: reads each instruction", ["decoder"], KINDS[3][1]],
]);
const ALU_LABELS = labelSet(ALUS.map((id, k) => [`ALU ${k}: pixel ${40 + k}`, [id], SHADES[k]]));

// ---------- the trade-off: cycles to render the ball against logic cells, one point per design ----------
// Cycles: projects/beyond-tinygpu/rtl/breakdown.json (the whole ball, memory answering in 10 clocks).
// Cells: yosys synth -flatten, generic gates (tools/gpu-overview.py).
const DESIGNS = [
  ["tiny-gpu", 30849, 7442],
  ["+ program counter per thread", 31809, 7935],
  ["+ instruction cache", 15238, 10386],
  ["+ fetching ahead", 9416, 10298],
  ["+ second warp", 4907, 15568],
];
const chart = document.querySelector("#chart"), cx = chart.getContext("2d");
let chartStep = -1;
function drawChart() {
  const w = chart.width, h = chart.height, L = 92, R = 30, T = 46, B = 64;
  cx.clearRect(0, 0, w, h);
  if (chartStep < 0) return;
  cx.fillStyle = "rgba(11,13,23,.86)"; cx.fillRect(0, 0, w, h);
  cx.strokeStyle = "#3a3f5c"; cx.lineWidth = 2; cx.strokeRect(1, 1, w - 2, h - 2);
  const X = (c) => L + (c - 6000) / (16000 - 6000) * (w - L - R), Y = (y) => T + (1 - y / 36000) * (h - T - B);
  cx.font = "500 22px Inter, sans-serif"; cx.fillStyle = "#fff"; cx.textAlign = "left";
  cx.fillText("Speed against hardware", 24, 32);
  cx.font = "18px Inter, sans-serif"; cx.fillStyle = "#8a8fa8";
  cx.strokeStyle = "#262a40"; cx.lineWidth = 1.5;
  for (const v of [0, 10000, 20000, 30000]) { cx.beginPath(); cx.moveTo(L, Y(v)); cx.lineTo(w - R, Y(v)); cx.stroke(); cx.textAlign = "right"; cx.fillText(v ? `${v / 1000}k` : "0", L - 10, Y(v) + 6); }
  for (const v of [8000, 12000, 16000]) { cx.textAlign = "center"; cx.fillText(`${v / 1000}k`, X(v), h - B + 26); }
  cx.textAlign = "center"; cx.fillText("logic cells (hardware) →", (L + w - R) / 2, h - 12);
  cx.save(); cx.translate(22, (T + h - B) / 2 + 10); cx.rotate(-Math.PI / 2); cx.fillText("← cycles (lower is faster)", 0, 0); cx.restore();
  cx.strokeStyle = "#8a8fa8"; cx.lineWidth = 2; cx.beginPath();
  DESIGNS.slice(0, chartStep + 1).forEach(([, y, c], k) => (k ? cx.lineTo(X(c), Y(y)) : cx.moveTo(X(c), Y(y)))); cx.stroke();
  DESIGNS.slice(0, chartStep + 1).forEach(([name, y, c], k) => {
    const now = k === chartStep;
    cx.fillStyle = now ? "#f2b134" : "#b8bccf"; cx.beginPath(); cx.arc(X(c), Y(y), now ? 10 : 6, 0, 7); cx.fill();
    if (now) {
      cx.font = "600 19px Inter, sans-serif"; cx.fillStyle = "#fff"; cx.textAlign = c > 12000 ? "right" : "left";
      const tx = X(c) + (c > 12000 ? -18 : 18);
      cx.fillText(name, tx, Y(y) - 6);
      cx.font = "18px Inter, sans-serif"; cx.fillStyle = "#b8bccf";
      cx.fillText(`${fmt(y)} cycles · ${fmt(c)} cells`, tx, Y(y) + 18);
    }
  });
}
const fmt = (v) => v.toLocaleString("en-US");

// ---------- shots ----------
const ghost = { fill: 0.06, logic: 0.1, ff: 0.1, delay: 0.1, clock: 0.1, rails: 0, m2: 0, m3: 0, m4: 0, power: 0, pins: 0 };
const cellsOnly = { rails: 0, m2: 0, m3: 0, m4: 0, power: 0, pins: 0 };
const allAlus = (o) => Object.fromEntries(ALUS.map((id) => [id, o]));
const allParts = (o) => ({ ...allAlus(o), ...Object.fromEntries(OTHERS.map((id) => [id, o])) });
const only = (ids, o = 1) => ({ ...ghost, ...allParts(0.1), ...Object.fromEntries(ids.map((id) => [id, o])) });
const REGS = ["registers.t0", "registers.t1", "registers.t2", "registers.t3"];
const tilted = { focus: "chip", tilt: 0.55, turn: 0.15, lift: 3 };
const pick = (...texts) => PARTS.filter((l) => texts.some((t) => l.text.startsWith(t)));
const PC_LABEL = labelSet([["Program counter: one for all four threads", ["pc"], KINDS[3][1]]]);
const PLAY = { from: 24, rate: 34 };                 // block 10 plays from 24 s at 34 cycles a second
const playEnd = PLAY.from + cycles.length / PLAY.rate;
const T = playEnd + 0.5;

const shots = [
  { t: 0, dur: 0, chart: -1, step: "The chip", title: "tiny-gpu's design, as a real chip",
    text: "It renders the 255-pixel ball in 30,849 cycles. Each step below finds what holds it back, fixes it, and counts what the fix costs in hardware.",
    terms: [["Cycle", "one tick of the chip's clock; fewer cycles means faster"], ["Logic cell", "one small prebuilt circuit; more cells means a bigger chip"]],
    state: { focus: "chip", tilt: 0.01 } },
  { t: 3, dur: 3, chart: 0, state: { ...tilted, show: { ...ghost, ...allParts(0.9) }, labels: PARTS } },
  { t: 11, dur: 2.5, chart: 1, step: "Step 1 of 4", title: "Bottleneck: wrong pixels",
    text: "The four threads of a block share one program counter, so when they branch differently, some follow the wrong path and 46 pixels come out wrong. A program counter per thread fixes every pixel, for 493 more cells and 3% more cycles.",
    terms: [["Program counter", "keeps track of which instruction a thread runs next"], ["Branch", "an instruction that jumps, so threads can take different paths"]],
    state: { ...tilted, show: only(["pc", ...ALUS], 1), labels: [...PC_LABEL, ...pick("ALUs")] } },
  { t: 21, dur: 2.5, step: "Step 2 of 4", title: "Bottleneck: waiting for instructions",
    text: `Watch one block run. For ${fetching} of its ${cycles.length} cycles the GPU is fetching its next instruction from memory outside the chip. The ALUs work in only ${aluBusy}.`,
    terms: [["Fetching", "reading the next instruction from program memory, outside the chip"], ["ALU", "the circuit that does the arithmetic"]],
    state: { ...tilted, focus: [0, 0, W, H + 70], pad: 1.2, show: { ...ghost, fill: 0.03, ...allParts(0.12) }, labels: PARTS } },
  { t: T, dur: 2.5, chart: 2,
    text: "The fix: an instruction cache, a small memory on the chip that keeps the program's 25 instructions after the first fetch. The ball now takes 15,238 cycles, 2.1 times faster, for 2,451 more cells.",
    terms: [["Instruction cache", "a small on-chip copy of the program, so instructions stop coming from memory"]],
    state: { ...tilted, show: only(["fetcher", "program_mem_controller"]), labels: pick("Fetcher") } },
  { t: T + 11, dur: 2.5, chart: 3, step: "Step 3 of 4", title: "Bottleneck: one fetch at a time",
    text: "Fetching is still 42% of the cycles, because each instruction waits until the one before it has finished. Fetching the next instruction early cuts the ball to 9,416 cycles, 1.6 times faster, and the design gets 88 cells smaller.",
    terms: [["Fetching ahead", "asking for the next instruction while the current one is still running"]],
    state: { ...tilted, turn: -0.15, show: only(["fetcher", "program_mem_controller"]), labels: pick("Fetcher") } },
  { t: T + 22, dur: 2.5, chart: 4, step: "Step 4 of 4", title: "Bottleneck: fixed steps",
    text: "Now 73% of the cycles go to the fixed steps around each instruction: decoding it, reading registers and writing results back, while the ALUs sit idle. A second warp uses the ALUs during those steps: 4,907 cycles, 1.9 times faster, but the largest cost, 5,270 more cells.",
    terms: [["Warp", "a group of four threads; with two, one computes while the other does its fixed steps"], ["Register", "a tiny, fast storage slot that holds a thread's numbers"]],
    state: { ...tilted, show: only(["decoder", ...REGS, ...ALUS]), labels: pick("ALUs", "Registers", "Decoder") } },
  { t: T + 34, dur: 3, chart: 4, step: "The trade-off", title: "6.3 times faster, on 2.09 times the hardware",
    text: "Each fix bought speed with hardware, except one: fetching ahead saved cycles and cells at once. The instruction cache bought the most speed per cell; the second warp cost the most.",
    terms: [["Trade-off", "giving up one thing, here chip area, to gain another, here speed"]],
    state: { focus: "chip", tilt: 0.01, show: { ...ghost, ...allParts(0.6) }, labels: PARTS } },
  { t: T + 45, dur: 3, chart: 4, step: "What's left", title: "The next bottleneck",
    text: "Fixed steps are still 51% of beyond-tinygpu's cycles. More warps, or overlapping those steps with the ALUs' work, could hide more of them, and each would again cost area. Waiting on data memory is 18% of the cycles, so faster data memory alone could save at most that.",
    terms: [["Area", "how much chip a design takes; more area costs more to make"]],
    state: { ...tilted, turn: 0.35, show: only(["decoder", ...REGS]), labels: pick("Registers", "Decoder") } },
];
export const DURATION = T + 58;

// ---------- the HUD while block 10 plays ----------
const hud = document.querySelector("#hud"), now = document.querySelector("#now"), strip = document.querySelector("#strip");
document.querySelector("#key").innerHTML = KINDS.map(([n, c]) => `<span><i style="background:${c}"></i>${n}</span>`).join("");
const sx = strip.getContext("2d");
function drawHud(n) {
  sx.fillStyle = "#1c1f2e"; sx.fillRect(0, 0, strip.width, strip.height);
  const w = strip.width / cycles.length;
  for (let i = 0; i < n; i++) { sx.fillStyle = KINDS[kindOf(cycles[i])][1]; sx.fillRect(i * w, 0, Math.ceil(w), strip.height); }
  const busy = cycles.slice(0, n).filter((c) => c[4] & G["alu.t0"].bit).length;
  now.textContent = `block 10 · cycle ${n} of ${cycles.length} · the ALUs have worked in ${busy}`;
}

// ---------- the clock ----------
const $ = (s) => document.querySelector(s);
let labelColours = {};
let fired = 0, t = 0;
function at(time) {
  while (fired < shots.length && shots[fired].t <= time + 1e-6) {
    const s = shots[fired++];
    chip.apply(s.state, s.dur);
    if (s.step) $("#step").textContent = s.step;
    if (s.title) $("#title").textContent = s.title;
    if (s.text) $("#text").textContent = s.text;
    if (s.chart != null) { chartStep = s.chart; drawChart(); }
    if (s.terms) $("#terms").replaceChildren();
    labelColours = Object.fromEntries((s.state.labels ?? []).filter((l) => l.colour).map((l) => [l.text, l.colour]));
    for (const [w, d] of s.terms ?? []) { const li = document.createElement("li"); li.innerHTML = `<b>${w}</b> ${d}`; $("#terms").append(li); }
  }
  for (const el of document.querySelectorAll(".chip-label")) el.style.borderLeft = labelColours[el.textContent] ? `4px solid ${labelColours[el.textContent]}` : "";
  const playing = time >= PLAY.from && time < playEnd + 1;
  hud.hidden = !playing;
  if (playing) {
    const n = Math.min(cycles.length, Math.floor((time - PLAY.from) * PLAY.rate) + 1), c = cycles[n - 1];
    for (const id of ALUS) chip.set(id, c[4] & G[id].bit ? 1 : 0.12);
    for (const id of OTHERS) chip.set(id, c[4] & G[id].bit ? 0.95 : 0.12);
    drawHud(n);
  }
}
// Draw frame n (record.mjs calls these in order, from 0)
window.frameAt = (n) => { const next = n / FPS; at(next); chip.tick(next - t || 1 / FPS); t = next; };
window.tour = { FPS, DURATION, frames: Math.ceil(DURATION * FPS), ffAt, aluBusy };
// In a browser it plays in real time; ?from=40 skips ahead to 40 s
if (!navigator.webdriver) { let n = 0; const skip = Number(new URLSearchParams(location.search).get("from") ?? 0) * FPS; while (n < skip) window.frameAt(n++); const go = () => { if (n < window.tour.frames) { window.frameAt(n++); setTimeout(go, 1000 / FPS); } }; go(); }
