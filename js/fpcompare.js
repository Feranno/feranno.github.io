// ================================================================
// The GPU card's comparison slide, two tabs. First the whole run: the 16 x 16
// ball filling in on both chips on one shared clock. Then one block of the shading kernel (the
// ball) on the first chip (tiny-gpu's settings) and on the two-warp chip,
// drawn at the same scale, one clock cycle at a time, with a sentence for
// what each chip is doing. Same work, not the same clock: each side starts
// when its core starts the block and ends when the block is done.
// Cycles: each design's SystemVerilog on the sandbox bench, memory that answers
// in 10 clocks (tools/floorplan/trace_bench.py, rebench.py ... BLOCK). The
// layouts are the chips' own (floorplan.json, floorplan-warps.json).
// Used by js/floorplan.js when a slide's `floorplan` is a list of two files:
// [first chip, two-warp chip]. Same interface: render(urls), attach(img, host, urls).
// Styles: css/style.css, "Floorplan stepper" and "Floorplan comparison".
// ================================================================
import { CATS, INK, GREY, SPACER, FONT, fillRects, drawTag } from "./floorplan.js";

const W = 900, SCALE = 2, X = 32, MAPW = 836;
const KINDS = [["#d6b656", "ALUs working"], ["#6c8ebf", "Fetching"], ["#a9c0e0", "Waiting"], ["#c9c9c9", "Other steps"]];
const ARITH = ["ADD", "SUB", "MUL", "DIV", "CMP"];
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
    let alu = 0;
    for (let t = 0; t < 4; t++) alu |= 1 << index[`alu.t${t}`];
    const two = n === 1, me = data.warp ?? 0;
    const kind = (c) => (c[4] & alu) ? 0
      : (c[0] === 1 || (two && c[2] === 1)) ? 1
      : (c[0] === 4 || (two && c[2] === 4)) ? 2 : 3;
    const tags = [0, 1, 2, 3].map((t) => ({ text: `ALU ${t}`, at: centre(data, map, index[`alu.t${t}`]), bit: 1 << index[`alu.t${t}`] }));
    for (let i = 1; i < tags.length; i++) {               // nudge a tag down until it clears the ones before it
      for (let j = 0; j < i; j++) {
        const [x0, y0] = tags[j].at, [x1, y1] = tags[i].at;
        if (Math.abs(x1 - x0) < 62 && Math.abs(y1 - y0) < 22) { tags[i].at = [x1, y0 + 24]; j = -1; }
      }
    }
    // this block's PC on each cycle (on the two-warp core, its warp's)
    const pc = (c) => two ? c[2 * me + 1] : c[1];
    const aluCycles = new Uint32Array(data.cycles.length + 1);
    data.cycles.forEach((c, i) => { aluCycles[i + 1] = aluCycles[i] + ((c[4] & alu) ? 1 : 0); });
    return { data, map, alu, kinds: data.cycles.map(kind), tags, two, me, pc, aluCycles,
             name: two ? "beyond-tinygpu" : "tiny-gpu's design", tiles: two ? "8 × 2 tiles" : "3 × 2 tiles" };
  });
  cache = { key: urls.join(), chips, height: Math.ceil(y + 10), n: Math.max(a.cycles.length, b.cycles.length), block: a.block };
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

// ---------- what a chip is doing on one cycle, in words ----------
const opOf = (data, pc) => (data.program[pc] ?? "").split(" ")[0];
const code = (data, pc) => `<code>${data.program[pc] ?? ""}</code>`;

function tinyLine(data, [st, pc, fs]) {
  const op = opOf(data, pc), mem = op === "LDR" || op === "STR";
  switch (st) {
    case 0: return "Between blocks: the dispatcher hands the core its next 4 threads.";
    case 1: return fs === 1
      ? `Fetch: the fetcher has asked program memory for ${code(data, pc)}. Memory answers about 10 cycles later, and nothing else in the core runs until it does.`
      : `Fetch: ${code(data, pc)} has arrived.`;
    case 2: return `Decode: the decoder turns ${code(data, pc)} into control signals.`;
    case 3: return mem ? "Request: each thread's load/store unit (LSU) asks data memory." : "Request: each thread reads its registers.";
    case 4: return mem ? "Wait: the core waits for all four LSUs; memory answers about 10 cycles later." : "Wait: no memory access, so one cycle.";
    case 5: return ARITH.includes(op) ? `Execute: all four ALUs compute ${code(data, pc)} at once, one per thread.`
      : `Execute: ${code(data, pc)} gives the ALUs nothing to do.`;
    case 6: return op === "RET" ? "Update: every thread reached RET, so the block is done." : "Update: results go into the registers; the program counter moves on.";
    default: return "Done: the block is finished.";
  }
}

function warpLine(data, st, pc, fs, pf) {
  const op = opOf(data, pc), mem = op === "LDR" || op === "STR";
  const ahead = pf === 1 ? " Its fetcher is also fetching the next instruction ahead." : "";
  switch (st) {
    case 0: return "waiting for the dispatcher to hand it a block.";
    case 1: return fs === 1
      ? `fetch: asks the instruction cache for ${code(data, pc)}. A hit answers in about 4 cycles; a miss goes to program memory.${ahead}`
      : `fetch: ${code(data, pc)} is here.${ahead}`;
    case 2: return `decode: ${code(data, pc)}${pf === 2 ? ", already fetched ahead, so no fetch wait" : ""}.${ahead}`;
    case 3: return (mem ? "request: its four LSUs ask data memory." : "request: its threads read their registers.") + ahead;
    case 4: return (mem ? "wait: for data memory, about 10 cycles." : "wait: for its turn on the shared ALUs.") + ahead;
    case 5: return (ARITH.includes(op) ? `execute: the four ALUs compute ${code(data, pc)} for this warp.`
      : `execute: ${code(data, pc)} needs no ALU.`) + ahead;
    case 6: return op === "RET" ? "update: every thread reached RET, so its block is done." : "update: results go into its registers.";
    default: return "done: its block is finished.";
  }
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
  let t = 0, raf = 0, last = 0;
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
  function tick(now) {
    t = Math.min(end, t + (now - last) / 1000 * RATE); last = now;
    draw();
    raf = t < end ? requestAnimationFrame(tick) : 0;
  }
  const api = {
    el,
    start() { cancelAnimationFrame(raf); if (t >= end) t = 0; last = performance.now(); raf = requestAnimationFrame(tick); },
    stop() { cancelAnimationFrame(raf); raf = 0; },
    finish() { api.stop(); t = end; draw(); },
  };
  el.addEventListener("click", () => (raf ? api.stop() : api.start()));
  el.title = "Click to pause or replay";
  draw();
  return api;
}

export async function attach(img, host, urls) {
  const { chips, n, block } = await load(urls);
  const [tiny, two] = chips;
  const overlay = document.createElement("canvas");
  overlay.className = "fp-overlay";
  overlay.setAttribute("aria-hidden", "true");
  img.insertAdjacentElement("afterend", overlay);
  const place = () => {
    Object.assign(overlay.style, { left: `${img.offsetLeft}px`, top: `${img.offsetTop}px`,
      width: `${img.offsetWidth}px`, height: `${img.offsetHeight}px` });
    const dpr = devicePixelRatio || 1;
    overlay.width = Math.round(img.offsetWidth * dpr);
    overlay.height = Math.round(img.offsetHeight * dpr);
    draw();
  };
  const L = tiny.data.program.length;
  const rt = (c) => c.data.run_totals;

  host.hidden = false;
  host.innerHTML = `
    <p class="fpc-tabs" role="tablist">
      <button type="button" role="tab" data-v="run" aria-selected="true">The whole picture</button>
      <button type="button" role="tab" data-v="block" aria-selected="false">Block ${block}, cycle by cycle</button></p>
    <div class="fpc-block">
    ${chips.map((c, i) => `
      <div class="fpc-chip" data-i="${i}">
        <p class="fpc-row"><span class="fpc-name">${c.name}</span><span class="fpc-tally"></span></p>
        <div class="fpc-prog" title="Instructions of the kernel: done, now, to come" aria-hidden="true">${Array.from({ length: L }, () => "<i></i>").join("")}</div>
        <canvas class="fp-strip fpc-strip" role="slider" tabindex="0" aria-label="Clock cycle, ${c.name}"
          aria-valuemin="1" aria-valuemax="${n}"></canvas>
        <p class="fpc-say"></p>
      </div>`).join("")}
    <p class="fp-key">${KINDS.map(([c, name]) => `<span><i style="background:${c}"></i>${name}</span>`).join("")}</p>
    <div class="fp-controls">
      <button type="button" class="fp-back" aria-label="One cycle back">◀</button>
      <button type="button" class="fp-play" aria-label="Play">▶</button>
      <button type="button" class="fp-next" aria-label="One cycle on">▶|</button>
      <span class="fp-cycle"></span>
    </div></div>`;
  const $ = (s) => host.querySelector(s);
  const race = makeRace(chips, block);
  const note = document.createElement("p");
  note.className = "fpc-run";
  note.textContent = `The whole run on one clock: ${rt(tiny).busy}% against ${rt(two).busy}% ALUs busy. Outlined: block ${block}, in the next tab.`;
  host.querySelector(".fpc-block").before(race.el, note);
  const parts = chips.map((c, i) => {
    const el = host.querySelector(`.fpc-chip[data-i="${i}"]`);
    return { tally: el.querySelector(".fpc-tally"), ticks: [...el.querySelectorAll(".fpc-prog i")],
             strip: el.querySelector(".fpc-strip"), say: el.querySelector(".fpc-say") };
  });
  const play = $(".fp-play");
  let at = -1, timer = null;

  // The strip: one sliver per cycle, both on the longer block's axis
  function drawStrips() {
    parts.forEach(({ strip }, i) => {
      const c = chips[i], dpr = devicePixelRatio || 1, w = strip.clientWidth, h = strip.clientHeight;
      if (!w) return;
      strip.width = Math.round(w * dpr); strip.height = Math.round(h * dpr);
      const ctx = strip.getContext("2d");
      ctx.scale(dpr, dpr);
      const step = w / n;
      c.kinds.forEach((k, j) => { ctx.fillStyle = KINDS[k][0]; ctx.fillRect(j * step, 3, Math.max(step, 1), h - 6); });
      if (at >= 0) {
        ctx.fillStyle = "rgba(255,255,255,0.55)";
        ctx.fillRect((at + 1) * step, 3, Math.max(0, c.kinds.length - at - 1) * step, h - 6);
        ctx.fillStyle = getComputedStyle(host).color;
        ctx.fillRect(Math.min(w - 2, (at + 0.5) * step - 1), 0, 2, h);
      }
    });
  }
  for (const { strip } of parts) {
    const seek = (e) => { const r = strip.getBoundingClientRect(); stop(); show(Math.floor((e.clientX - r.left) / r.width * n)); };
    strip.addEventListener("pointerdown", (e) => {
      strip.setPointerCapture(e.pointerId); seek(e);
      strip.addEventListener("pointermove", seek);
      strip.addEventListener("pointerup", () => strip.removeEventListener("pointermove", seek), { once: true });
    });
    strip.addEventListener("keydown", (e) => {
      const d = { ArrowLeft: -1, ArrowRight: 1, PageDown: -20, PageUp: 20 }[e.key];
      if (d) { e.preventDefault(); e.stopPropagation(); stop(); show(at + d); }
    });
  }

  // Over each map: the parts working this cycle at full strength, the rest faded
  function draw() {
    const ctx = overlay.getContext("2d");
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, overlay.width, overlay.height);
    if (at < 0) return;
    const s = overlay.width / W;
    ctx.setTransform(s, 0, 0, s, 0, 0);
    for (const c of chips) {
      const { map } = c, cyc = c.data.cycles[at];
      ctx.fillStyle = "rgba(255,255,255,0.8)";
      ctx.fillRect(map.x - 1, map.y - 1, map.w + 2, map.h + 2);
      if (!cyc) {
        ctx.fillStyle = INK; ctx.font = `600 15px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(`Block ${block} done in ${c.data.cycles.length} cycles`, map.x + map.w / 2, map.y + map.h / 2);
        continue;
      }
      c.data.groups.forEach((g, k) => { if (cyc[4] & (1 << k)) fillRects(ctx, map, g.rects, CATS[g.cat].cell); });
      for (const t of c.tags) drawTag(ctx, t.text, t.at, (cyc[4] & t.bit) !== 0);
    }
  }

  function words(c) {
    const cyc = c.data.cycles[at];
    if (!cyc) return `Block ${block} is done.${c.two ? " The two warps go on with other blocks." : ""}`;
    if (!c.two) return tinyLine(c.data, cyc);
    const me = c.me, other = 1 - me;
    const mine = `<b>Block ${block}</b> (warp ${me}), ${warpLine(c.data, cyc[2 * me], cyc[2 * me + 1], cyc[9 + me], cyc[7 + me])}`;
    const os = cyc[2 * other], op = cyc[2 * other + 1];
    const theirs = os === 5 && ARITH.includes(opOf(c.data, op))
      ? `<b>Meanwhile block ${cyc[5 + other]}</b> (warp ${other}) has the ALUs: ${code(c.data, op)}.`
      : `<b>Meanwhile block ${cyc[5 + other]}</b> (warp ${other}), ${warpLine(c.data, os, op, cyc[9 + other], cyc[7 + other])}`;
    return `${mine}<br>${theirs}`;
  }

  function show(k) {
    at = Math.max(0, Math.min(n - 1, k));
    $(".fp-cycle").textContent = `cycle ${at + 1} of ${n}`;
    chips.forEach((c, i) => {
      const p = parts[i], m = Math.min(at + 1, c.data.cycles.length), cyc = c.data.cycles[at];
      p.strip.setAttribute("aria-valuenow", at + 1);
      p.tally.textContent = `${m} of ${c.data.cycles.length} cycles · ALUs used on ${c.aluCycles[m]}`;
      const pc = cyc ? c.pc(cyc) : L;
      p.ticks.forEach((t, j) => { t.className = j < pc ? "done" : j === pc ? "now" : ""; });
      p.say.innerHTML = words(c);
    });
    draw(); drawStrips();
  }
  function stop() { clearInterval(timer); timer = null; play.textContent = "▶"; play.setAttribute("aria-label", "Play"); }
  function start() {
    if (at >= n - 1) at = -1;
    play.textContent = "❚❚"; play.setAttribute("aria-label", "Pause");
    timer = setInterval(() => { if (at >= n - 1) return stop(); show(at + 1); }, 1000 / 20);   // 20 cycles a second
  }
  play.addEventListener("click", () => (timer ? stop() : start()));
  $(".fp-back").addEventListener("click", () => { stop(); show(at - 1); });
  $(".fp-next").addEventListener("click", () => { stop(); show(at + 1); });

  chips.forEach((c, i) => {
    parts[i].tally.textContent = `${c.data.cycles.length} cycles · ALUs used on ${c.aluCycles[c.data.cycles.length]}`;
    parts[i].say.textContent = c.two
      ? `Block ${block} runs on warp ${c.me} while warp ${1 - c.me} works on the blocks either side of it.`
      : `Block ${block} has the whole core to itself.`;
  });
  $(".fp-cycle").textContent = `${n} cycles`;

  const watch = new ResizeObserver(() => { place(); drawStrips(); });
  watch.observe(img);
  parts.forEach((p) => watch.observe(p.strip));
  place(); drawStrips();
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const view = (v) => {
    host.querySelectorAll(".fpc-tabs button").forEach((b) => b.setAttribute("aria-selected", b.dataset.v === v));
    race.el.hidden = note.hidden = v !== "run";
    $(".fpc-block").hidden = v !== "block";
    if (v === "run") { stop(); still ? race.finish() : race.start(); }
    else { race.stop(); drawStrips(); if (!still) start(); }
  };
  host.querySelectorAll(".fpc-tabs button").forEach((b) => b.addEventListener("click", () => view(b.dataset.v)));
  view("run");
  return () => { stop(); race.stop(); watch.disconnect(); overlay.remove(); host.replaceChildren(); host.hidden = true; };
}
