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
chip.setSafe({ bottom: 250, top: 40 }, 0);         // frame shots above the caption and the terms box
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

// ---------- shots ----------
const ghost = { fill: 0.06, logic: 0.1, ff: 0.1, delay: 0.1, clock: 0.1, rails: 0, m2: 0, m3: 0, m4: 0, power: 0, pins: 0 };
const cellsOnly = { rails: 0, m2: 0, m3: 0, m4: 0, power: 0, pins: 0 };
const [fx, fy] = ffAt, fw = 7.82, fh = 3.2;
const inside = { ...ghost, fill: 0.03, logic: 0.03, ff: 0.03, delay: 0.03, clock: 0.03, "d:diffusion": 1, "d:polysilicon": 1, "d:local interconnect": 0.9, "d:metal 1": 0.85 };
const allAlus = (o) => Object.fromEntries(ALUS.map((id) => [id, o]));
const allParts = (o) => ({ ...allAlus(o), ...Object.fromEntries(OTHERS.map((id) => [id, o])) });
const fetchParts = { fetcher: 1, program_mem_controller: 1 };
const tilted = { focus: "chip", tilt: 0.55, turn: 0.15, lift: 3 };
const PLAY = { from: 41, rate: 30 };                 // block 10 plays from 41 s at 30 cycles a second
const playEnd = PLAY.from + cycles.length / PLAY.rate;
const T = playEnd + 1;                               // the shots after it

// terms: [word, plain definition], shown in the box at the right as each shot introduces them
const shots = [
  { t: 0, dur: 0, step: "1 / 8", title: "A GPU, as a factory would print it",
    text: "This is a small GPU, a processor built to run the same program on many pieces of data at once, laid out as a real chip. It is about half a millimetre wide.",
    terms: [["Chip layout", "the exact shapes a factory prints, layer by layer, to make the chip"], ["GPU", "graphics processing unit: many simple processors working side by side"]],
    state: { focus: "chip", tilt: 0.01 } },
  { t: 4, dur: 3, text: "Every small box is a cell, a ready-made circuit. Blue cells calculate, yellow cells remember, and grey cells are spacers that only fill gaps.",
    terms: [["Cell", "a prebuilt circuit, such as a logic gate or a memory bit, placed by software"], ["Logic gate", "a circuit that combines bits, such as AND or OR"]],
    state: { ...tilted, show: cellsOnly, colour: "kinds" } },
  { t: 12, dur: 2.5, step: "2 / 8", title: "The parts of the GPU",
    text: "Each part has one job. An instruction is fetched from memory, decoded, and carried out by the ALUs, using numbers kept in the registers. Results go back to memory through the memory units.",
    terms: [["Instruction", "one step of a program, such as \"multiply these two numbers\""], ["ALU", "arithmetic logic unit: the circuit that adds, subtracts, multiplies and compares"], ["Register", "a tiny, fast storage slot inside the processor"]],
    state: { ...tilted, show: { ...ghost, ...allParts(0.9) }, labels: PARTS } },
  { t: 23, dur: 2.5, step: "3 / 8", title: "Four pixels at once",
    text: "The ball is 255 pixels, and every pixel runs the same short program. The GPU gives four threads one pixel and one ALU each, then runs every instruction on all four at the same time. That is parallel processing: four results for the cost of one instruction.",
    terms: [["Thread", "one copy of the program, working on one pixel"], ["Block", "four threads that run together; block 10 shades pixels 40 to 43"], ["Parallel processing", "doing many calculations at the same moment instead of one after another"]],
    state: { ...tilted, show: { ...ghost, ...allAlus(1) }, labels: ALU_LABELS } },
  { t: 37, dur: 2.5, step: "4 / 8", title: "One block, cycle by cycle",
    text: `Every part lights up on the cycles it is working. The four ALUs always light together, because they share each instruction, but they work in only ${aluBusy} of the block's ${cycles.length} cycles. For ${fetching} cycles the GPU is waiting for its next instruction to arrive from memory.`,
    terms: [["Cycle", "one tick of the chip's clock; every part takes one step per tick"], ["Fetching", "reading the next instruction from program memory, outside the chip"]],
    state: { ...tilted, focus: [0, 0, W, H + 70], pad: 1.2, show: { ...ghost, fill: 0.03, ...allParts(0.12) }, labels: PARTS } },
  { t: T, dur: 3, step: "5 / 8", title: "Where a pixel's numbers wait",
    text: "Between instructions, each thread keeps its numbers in its registers. Every bit of every register is stored in a flip-flop like the bright one here.",
    terms: [["Bit", "a single 0 or 1; a number is stored as 8 bits on this GPU"], ["Flip-flop", "a circuit that remembers one bit until the next tick of the clock"]],
    state: { focus: [fx - 26, fy - 12, fw + 52, fh + 24], tilt: 0.8, turn: 0.4, lift: 3, show: { ...cellsOnly, fill: 0.12, logic: 0.2, ff: 0.3, delay: 0.2, clock: 0.2, ffbox: 1 }, colour: "kinds", beacon: "ff",
      labels: [{ text: "one register bit", at: [fx + fw / 2, fy + fh], z: 0.7 }] } },
  { t: T + 8, dur: 2.5, text: "A flip-flop is built in layers: silicon at the bottom, gates that switch it on and off, and two layers of wiring that connect everything.",
    terms: [["Silicon", "the material the chip is made of; current flows through it"], ["Gate", "a strip that turns the silicon under it on or off"]],
    state: { focus: [fx, fy + 0.6, fw, fh], show: inside, tilt: 0.95, turn: 0.75, lift: 4, explode: 1, pad: 2.3,
      labels: [{ text: "silicon", at: [fx + fw + 0.2, fy + 0.5], z: 0.06 }, { text: "gates", at: [fx + fw + 0.2, fy + 1.2], z: 0.49 }, { text: "local wiring", at: [fx + fw + 0.2, fy + 2], z: 0.98 }, { text: "metal wiring", at: [fx + fw + 0.2, fy + 2.9], z: 1.47 }] } },
  { t: T + 16, dur: 2.5, text: `Wherever a red gate crosses green silicon there is a transistor, an electrically controlled switch. This flip-flop uses ${chip.transistors} of them to remember a single bit.`,
    terms: [["Transistor", "a switch with no moving parts; the whole GPU has about 94,500"]],
    state: { focus: "ff", show: { ...inside, "d:local interconnect": 0, "d:metal 1": 0, transistors: 1 }, tilt: 0.01, lift: 4, explode: 0, pad: 1.3 } },
  { t: T + 24, dur: 3.5, step: "6 / 8", title: "What limits this chip",
    text: "The ALUs are busy only 2.9% of the time. The program is just 25 instructions long, yet every instruction is fetched from memory again, and the next fetch cannot start until the current instruction is finished. The chip spends its time waiting, not computing.",
    terms: [["Bottleneck", "the slowest step, which holds everything else back"], ["Memory-bound", "limited by how fast data arrives, not by how fast it is processed"]],
    state: { ...tilted, show: { ...ghost, ...allAlus(0.35), ...fetchParts }, labels: [PARTS[2], PARTS[0]] } },
  { t: T + 36, dur: 2.5, step: "7 / 8", title: "How beyond-tinygpu does better",
    text: "beyond-tinygpu keeps the program in a small memory on the chip, fetches each next instruction early, and switches between two groups of threads so the ALUs have work while one group waits. The ALUs are then busy 18.3% of the time, and the ball renders 6.3 times faster, on about twice the logic.",
    terms: [["Instruction cache", "a small on-chip copy of the program, so instructions don't travel from memory each time"], ["Warp", "a group of threads that share instructions; a second warp fills the gaps"]],
    state: { ...tilted, turn: -0.2, show: { ...ghost, ...allAlus(1) }, labels: ALU_LABELS } },
  { t: T + 48, dur: 2.5, step: "8 / 8", title: "Room for improvement",
    text: "About half of beyond-tinygpu's cycles still go to fixed bookkeeping around each instruction, such as decoding it and reading and writing registers. More groups of threads, or overlapping those steps, could hide more of it, at the cost of more area. Neither chip has been manufactured: these results come from simulating the design.",
    terms: [["Simulation", "running the design in software, cycle by cycle, before it is built"]],
    state: { focus: "chip", tilt: 0.01, show: { ...ghost, ...allParts(0.5) }, labels: PARTS } },
];
export const DURATION = T + 60;

// ---------- the HUD while block 10 plays ----------
const hud = document.querySelector("#hud"), now = document.querySelector("#now"), strip = document.querySelector("#strip");
document.querySelector("#key").innerHTML = KINDS.map(([n, c]) => `<span><i style="background:${c}"></i>${n}</span>`).join("");
const sx = strip.getContext("2d");
function drawHud(n) {
  sx.fillStyle = "#1c1f2e"; sx.fillRect(0, 0, strip.width, strip.height);
  const w = strip.width / cycles.length;
  for (let i = 0; i < n; i++) { sx.fillStyle = KINDS[kindOf(cycles[i])][1]; sx.fillRect(i * w, 0, Math.ceil(w), strip.height); }
  const busy = cycles.slice(0, n).filter((c) => c[4] & G["alu.t0"].bit).length;
  now.textContent = `cycle ${n} of ${cycles.length} · the four ALUs have worked in ${busy}`;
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
