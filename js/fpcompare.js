// ================================================================
// The GPU card's comparison slide, two tabs. First the whole run: the 16 x 16
// ball filling in on both chips on one shared clock. Then where the run's cycles go on each
// of the five designs, one bar each, and what each change cut. The picture: block 10's
// layouts on both chips, drawn at the same scale.
// Cycles: each design's SystemVerilog on the sandbox bench, memory that answers
// in 10 clocks (tools/floorplan/trace_bench.py, rebench.py ... BLOCK, breakdown.py). The
// layouts are the chips' own (floorplan.json, floorplan-warps.json).
// Used by js/floorplan.js when a slide's `floorplan` is a list of two files:
// [first chip, two-warp chip]. Same interface: render(urls), attach(img, host, urls).
// Styles: css/style.css, "Floorplan stepper" and "Floorplan comparison".
// ================================================================
import { CATS, INK, GREY, SPACER, FONT, fillRects, drawTag } from "./floorplan.js";

const W = 900, SCALE = 2, X = 32, MAPW = 836;
const fmt = (v) => v.toLocaleString("en-US");

let cache = null;
async function load(urls) {
  if (cache?.key === urls.join()) return cache;
  const [a, b] = await Promise.all(urls.map(async (u) => (await fetch(u)).json()));
  const k = MAPW / Math.max(a.die[0], b.die[0]);           // one scale for both: sizes compare
  let y = 112;
  const chips = [a, b].map((data, n) => {
    const map = { x: X, y: y + 26, w: data.die[0] * k, h: data.die[1] * k, k, dh: data.die[1] };
    y = map.y + map.h + 30;
    const index = Object.fromEntries(data.groups.map((g, i) => [g.id, i]));
    const two = n === 1;
    const tags = [0, 1, 2, 3].map((t) => ({ text: `ALU ${t}`, at: centre(data, map, index[`alu.t${t}`]), bit: 1 << index[`alu.t${t}`] }));
    for (let i = 1; i < tags.length; i++) {               // nudge a tag down until it clears the ones before it
      for (let j = 0; j < i; j++) {
        const [x0, y0] = tags[j].at, [x1, y1] = tags[i].at;
        if (Math.abs(x1 - x0) < 62 && Math.abs(y1 - y0) < 22) { tags[i].at = [x1, y0 + 24]; j = -1; }
      }
    }
    return { data, map, tags, two,
             name: two ? "beyond-tinygpu" : "tiny-gpu's design", tiles: two ? "8 × 2 tiles" : "3 × 2 tiles" };
  });
  cache = { key: urls.join(), chips, height: Math.ceil(y + 10), block: a.block };
  return cache;
}

// A tag goes where its group's cells are densest (as js/floorplan.js)
function centre(data, map, gi) {
  const [dw, dh] = data.die, nx = 14, ny = 4, bins = new Float64Array(nx * ny), r = data.groups[gi].rects;
  for (let i = 0; i < r.length; i += 4) {
    const bx = Math.min(nx - 1, Math.floor((r[i] + r[i + 2] / 2) / dw * nx));
    const by = Math.min(ny - 1, Math.floor((r[i + 1] + r[i + 3] / 2) / dh * ny));
    bins[by * nx + bx] += r[i + 2] * r[i + 3];
  }
  let best = -1, at = 0;
  bins.forEach((v, i) => { if (v > best) { best = v; at = i; } });
  const x = (at % nx + 0.5) / nx * dw, y = (Math.floor(at / nx) + 0.5) / ny * dh;
  return [map.x + x * map.k, map.y + (map.dh - y) * map.k];
}

export async function render(urls) {
  const { chips, height, block } = await load(urls);
  const canvas = document.createElement("canvas");
  canvas.width = W * SCALE; canvas.height = height * SCALE;
  const ctx = canvas.getContext("2d");
  ctx.scale(SCALE, SCALE);
  ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, W, height);
  ctx.fillStyle = INK; ctx.font = `700 24px ${FONT}`; ctx.textBaseline = "alphabetic";
  ctx.fillText("One block on both chips", X, 48);
  ctx.fillStyle = GREY; ctx.font = `16px ${FONT}`;
  ctx.fillText(`Block ${block}: pixels ${block * 4}–${block * 4 + 3} of the shading kernel. Drawn at the same scale.`, X, 76);
  for (const c of chips) {
    ctx.fillStyle = INK; ctx.font = `600 15px ${FONT}`; ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";   // drawTag centres
    ctx.fillText(c.name, X, c.map.y - 9);
    const w = ctx.measureText(c.name).width;
    ctx.fillStyle = GREY; ctx.font = `14px ${FONT}`;
    ctx.fillText(`${c.tiles}, ${Math.round(c.data.die[0] / 100)} × ${Math.round(c.data.die[1] / 100)} µm: ${c.data.cycles.length} cycles for this block`,
      X + w + 14, c.map.y - 9);
    fillRects(ctx, c.map, c.data.spacers, SPACER);
    for (const g of c.data.groups) fillRects(ctx, c.map, g.rects, CATS[g.cat].cell);
    ctx.strokeStyle = "#999"; ctx.lineWidth = 1;
    ctx.strokeRect(c.map.x - 0.5, c.map.y - 0.5, c.map.w + 1, c.map.h + 1);
    for (const t of c.tags) drawTag(ctx, t.text, t.at, false);
  }
  const blob = await new Promise((done) => canvas.toBlob(done, "image/png"));
  return URL.createObjectURL(blob);
}

// ---------- the whole run: the 16 x 16 ball filling in on both chips ----------
// Thread i shades pixel i (tests/kernels/ball.asm); a block's four pixels appear on the cycle its
// STR reaches data memory (run_totals.stored, from rebench.py). Both chips run on one clock.
const RATE = 1500;                                          // cycles a second, the same for both
const CELL = 8;
const shade = (i) => {
  const c = i % 16, r = i >> 4, d = (c - 7) * (c - 8) + (r - 7) * (r - 8);
  return d >= 43 ? 0 : 250 - 5 * d;
};
function makeRace(chips, block) {
  const el = document.createElement("div");
  el.className = "fpc-race";
  el.innerHTML = chips.map((c) => `
    <figure><canvas width="${16 * CELL}" height="${16 * CELL}" role="img"
      aria-label="The ball as ${c.name} shades it"></canvas>
      <figcaption><b>${c.name}</b><span></span></figcaption></figure>`).join("");
  const balls = chips.map((c, i) => {
    const fig = el.querySelectorAll("figure")[i];
    return { ctx: fig.querySelector("canvas").getContext("2d"), say: fig.querySelector("span"),
             stored: c.data.run_totals.stored, total: c.data.run_totals.cycles };
  });
  const end = Math.max(...balls.map((b) => b.total));
  let t = 0, raf = 0, timer = 0, last = 0;
  // The next frame, or a timer if the browser holds frames back (a busy 3D scene, a throttled
  // view): whichever comes first draws, so the ball never sits blank.
  const halt = () => { cancelAnimationFrame(raf); clearTimeout(timer); raf = timer = 0; };
  const next = () => { halt(); raf = requestAnimationFrame(tick); timer = setTimeout(tick, 50); };
  function draw() {
    for (const b of balls) {
      const { ctx } = b;
      ctx.clearRect(0, 0, 16 * CELL, 16 * CELL);
      for (let i = 0; i < 256; i++) {
        const k = i >> 2, on = k < b.stored.length && b.stored[k] <= t, v = shade(i);
        ctx.fillStyle = on ? `rgb(${v},${v},${v})` : "rgba(128,128,128,0.18)";
        ctx.fillRect((i % 16) * CELL, (i >> 4) * CELL, CELL - (on ? 0 : 1), CELL - (on ? 0 : 1));
      }
      ctx.strokeStyle = "#d6b656"; ctx.lineWidth = 2;                 // block 10's four pixels
      const i0 = block * 4;
      ctx.strokeRect((i0 % 16) * CELL + 1, (i0 >> 4) * CELL + 1, 4 * CELL - 2, CELL - 2);
      b.say.textContent = t >= b.total ? `done, ${fmt(b.total)} cycles` : `cycle ${fmt(Math.floor(t))}`;
    }
  }
  function tick() {
    // Real time, not the frame's timestamp: that one can stall or sit before start()'s reading,
    // and the ball would stop partway. Capped at a quarter second a frame, so a hidden tab picks up where it left off.
    const now = performance.now();
    t = Math.min(end, t + Math.min(250, Math.max(0, now - last)) / 1000 * RATE); last = now;
    draw();
    if (t < end) next(); else halt();
  }
  const api = {
    el,
    start() { if (t >= end) t = 0; last = performance.now(); next(); },
    stop: halt,
    finish() { api.stop(); t = end; draw(); },
  };
  el.addEventListener("click", () => (raf ? api.stop() : api.start()));
  el.title = "Click to pause or replay";
  draw();
  return api;
}

// ---------- the second tab: where the cycles go on each design ----------
// One bar per design, the whole run of the ball, each cycle in one bucket (tools/floorplan/breakdown.py).
// Colours: the dataviz reference palette, ALUs / fetching / waiting / fixed steps; validate_palette.js
// passes in this order on both themes' surfaces (light: under 3:1, relieved by the key, the numbers
// in each bar's label and the sentence under it). Drafts B and C: gpu-drafts/block-tab.html.
const KINDS = [["ALUs working", "#f2a600", "#d28e05"], ["Fetching instructions", "#257de0", "#338ced"],
               ["Waiting on data memory", "#f47230", "#e76624"], ["Fixed steps", "#00b894", "#00a888"]];
const DESIGNS = [
  ["gpu_one_core", "tiny-gpu", "The starting point: one instruction at a time, each fetched from program memory."],
  ["gpu_one_divergence", "+ a program counter per thread", "+960 cycles: threads that branch differently now both run, so 46 wrong pixels become 0."],
  ["gpu_one_cache", "+ an instruction cache", "−16,571 cycles of fetching: the 25 instructions are fetched once, then answered in 4 cycles instead of 15."],
  ["gpu_one_pipeline", "+ fetching ahead", "−5,822 cycles of fetching: the next instruction arrives while this one runs."],
  ["gpu_one_warps", "+ a second warp", "−4,372 cycles of fixed steps: while one group of four threads decodes, reads and writes back, the other uses the ALUs."],
];
function makeBars(counts) {
  const el = document.createElement("div");
  el.className = "fpc-bars";
  const dark = document.documentElement.dataset.theme !== "light";
  const max = Math.max(...DESIGNS.map(([id]) => counts[id].reduce((a, b) => a + b)));
  el.innerHTML = `<p class="fpc-key">${KINDS.map(([n, l, d]) => `<span><i style="background:${dark ? d : l}"></i>${n}</span>`).join("")}</p>` +
    DESIGNS.map(([id, name, cut]) => {
      const v = counts[id], total = v.reduce((a, b) => a + b);
      const label = `${name}: ${fmt(total)} cycles. ` + v.map((x, k) => `${KINDS[k][0]} ${fmt(x)}`).join(", ");
      return `<p class="fpc-row"><span class="fpc-name">${name}</span><span class="fpc-tally">${fmt(total)}</span></p>
        <div class="fpc-bar" role="img" aria-label="${label}" style="width:${100 * total / max}%">${v.map((x, k) =>
          `<span title="${KINDS[k][0]}: ${fmt(x)}" style="flex:${x};background:${dark ? KINDS[k][2] : KINDS[k][1]}"></span>`).join("")}</div>
        <p class="fpc-cut">${cut}</p>`;
    }).join("") +
    `<p class="fpc-end">Left at 4,907 cycles: fixed steps 51%, ALUs 19%, waiting on memory 18%, fetching 12%. The fixed steps are the next thing to cut.</p>`;
  return el;
}

export async function attach(img, host, urls) {
  const { chips, block } = await load(urls);
  const [tiny, two] = chips;
  const counts = await (await fetch(new URL("rtl/breakdown.json", new URL(urls[0], location.href)))).json();
  const rt = (c) => c.data.run_totals;
  host.hidden = false;
  host.innerHTML = `
    <p class="fpc-tabs" role="tablist">
      <button type="button" role="tab" data-v="run" aria-selected="true">The whole picture</button>
      <button type="button" role="tab" data-v="bars" aria-selected="false">Where the cycles go</button></p>`;
  const race = makeRace(chips, block);
  const note = document.createElement("p");
  note.className = "fpc-run";
  note.textContent = `The whole run on one clock: ${rt(tiny).busy}% against ${rt(two).busy}% ALUs busy. Outlined: block ${block}, the block in the picture.`;
  let bars = makeBars(counts);
  host.append(race.el, note, bars);
  const theme = new MutationObserver(() => { const b = makeBars(counts); b.hidden = bars.hidden; bars.replaceWith(b); bars = b; });
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const view = (v) => {
    host.querySelectorAll(".fpc-tabs button").forEach((b) => b.setAttribute("aria-selected", b.dataset.v === v));
    race.el.hidden = note.hidden = v !== "run";
    bars.hidden = v !== "bars";
    if (v === "run") still ? race.finish() : race.start(); else race.stop();
  };
  host.querySelectorAll(".fpc-tabs button").forEach((b) => b.addEventListener("click", () => view(b.dataset.v)));
  view("run");
  return () => { race.stop(); theme.disconnect(); host.replaceChildren(); host.hidden = true; };
}
