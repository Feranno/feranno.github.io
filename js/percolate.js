// ================================================================
// PERCOLATE (photos): a click makes the next picture seep through the
// current one, block by block, out from where you clicked, each block
// flickering through a 1-bit dither on its way. The same effect as the
// classes/ cover (classes/percolate.js), but cycling through any number of
// pictures on click instead of two on hover.
//
// Used by panel.js on the enlarged copy of a photo with `percolate` in
// content.js, e.g. the layup photo: layup → Russell → Fujino → layup.
//
// Reduced motion: the picture swaps at once. Until the first click the
// plain <img> shows, so nothing loads early.
// ================================================================

const CELL = 9;                  // block size, in CSS pixels
const DOT = 2;                   // dither dot size, in CSS pixels
const SPREAD = 0.5;              // chance a block on the front turns this step
const STEPS = 3;                 // spread steps per frame
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const TICK = 1000 / 60;
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;

const load = (src) => new Promise((ok, fail) => { const i = new Image(); i.onload = () => ok(i); i.onerror = fail; i.src = src; });

function rgb(value) {
  const h = value.trim().replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/./g, "$&$&") : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

// Draw img into a w × h canvas, cropped to fill (like object-fit: cover)
function cover(img, w, h) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  const g = c.getContext("2d");
  g.imageSmoothingQuality = "high";
  g.drawImage(img, (w - img.naturalWidth * s) / 2, (h - img.naturalHeight * s) / 2, img.naturalWidth * s, img.naturalHeight * s);
  return c;
}

// A 1-bit ordered dither of a layer, in the page's ink and paper colors
function dither(src, W, H, dpr) {
  const css = getComputedStyle(document.documentElement);
  const ink = rgb(css.getPropertyValue("--text")), paper = rgb(css.getPropertyValue("--bg"));
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const g = c.getContext("2d");
  const data = src.getContext("2d").getImageData(0, 0, W, H).data;
  const out = g.createImageData(W, H);
  const d = Math.max(1, Math.round(DOT * dpr));
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      const lum = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
      const t = (BAYER[((y / d | 0) % 4) * 4 + ((x / d | 0) % 4)] + 0.5) / 16;
      const col = lum > t ? ink : paper;
      out.data[i] = col[0]; out.data[i + 1] = col[1]; out.data[i + 2] = col[2]; out.data[i + 3] = 255;
    }
  }
  g.putImageData(out, 0, 0);
  return c;
}

// frame: the element holding the <img>. caption: the element naming it.
// stages: [{ image, caption }, ...], the first being the photo itself.
// Returns next(event, to): turn to the following picture (or to stage `to`),
// spreading from the click point. Its promise settles once the picture is whole.
export function percolate(frame, caption, stages) {
  let canvas, ctx, imgs, layers, dithers;
  let W, H, dpr, cols, rows, cellPx;
  let state, phase, queued, front = [], epoch = 0, running = false, last = 0;
  let target = 0, ready = null, settled = [];   // settled: resolvers waiting for the spread to finish

  function build() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = frame.getBoundingClientRect();
    // the frame may be zoomed by the hover effect: measure its layout size
    W = Math.round(frame.offsetWidth * dpr); H = Math.round(frame.offsetHeight * dpr);
    if (!W || !H || !rect.width) return false;
    canvas.width = W; canvas.height = H;
    layers = imgs.map((img) => cover(img, W, H));
    dithers = layers.map((l) => dither(l, W, H, dpr));
    cellPx = CELL * dpr;
    cols = Math.ceil(W / cellPx); rows = Math.ceil(H / cellPx);
    state = new Uint8Array(cols * rows).fill(target);   // after a resize, show the current picture whole
    phase = new Uint8Array(cols * rows);
    queued = new Uint32Array(cols * rows);
    front = [];
    ctx.drawImage(layers[target], 0, 0);
    return true;
  }

  function setup() {
    if (ready) return ready;
    ready = Promise.all(stages.map((s) => load(s.image))).then((loaded) => {
      imgs = loaded;
      canvas = document.createElement("canvas");
      canvas.className = "percolate";
      canvas.setAttribute("aria-hidden", "true");
      frame.appendChild(canvas);
      ctx = canvas.getContext("2d");
      if (!build()) return false;
      let t;
      new ResizeObserver(() => { clearTimeout(t); t = setTimeout(build, 150); }).observe(frame);
      new MutationObserver(() => { if (layers) dithers = layers.map((l) => dither(l, W, H, dpr)); })
        .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
      return true;
    }).catch(() => false);
    return ready;
  }

  function paint(i) {
    const x = (i % cols) * cellPx, y = ((i / cols) | 0) * cellPx;
    const src = phase[i] ? dithers[state[i]] : layers[state[i]];
    const w = Math.min(cellPx, W - x), h = Math.min(cellPx, H - y);
    ctx.drawImage(src, x, y, w, h, x, y, w, h);
  }
  function neighbors(i, fn) {
    const x = i % cols, y = (i / cols) | 0;
    if (x > 0) fn(i - 1);
    if (x < cols - 1) fn(i + 1);
    if (y > 0) fn(i - cols);
    if (y < rows - 1) fn(i + cols);
  }
  function step() {
    const next = [];
    const push = (n) => { if (queued[n] !== epoch) { queued[n] = epoch; next.push(n); } };
    for (const i of front) {
      if (state[i] === target && !phase[i]) { neighbors(i, push); continue; }
      if (Math.random() < SPREAD) {
        state[i] = target;
        phase[i] = 2 + ((Math.random() * 5) | 0);    // a few frames of dither first
        paint(i);
        neighbors(i, push);
      } else next.push(i);
    }
    front = next;
  }
  function tick() {
    for (let s = 0; s < STEPS; s++) step();
    for (let i = 0; i < phase.length; i++) if (phase[i]) { phase[i]--; if (!phase[i]) paint(i); }
  }
  // Ticks follow the clock, so the spread runs at the same speed on any screen
  function frameTick(now) {
    const n = Math.min(40, Math.max(1, Math.round((now - last) / TICK)));
    last = now;
    for (let k = 0; k < n; k++) tick();
    if (front.length || phase.some((p) => p)) requestAnimationFrame(frameTick);
    else { running = false; settled.splice(0).forEach((ok) => ok()); }
  }

  return async function next(e, to) {
    if (!(await setup())) return;
    target = Number.isInteger(to) ? to : (target + 1) % stages.length;
    caption.textContent = stages[target].caption ?? "";
    frame.closest("button")?.setAttribute("aria-label", target === 0
      ? `${stages[0].caption}: click to close` : `${stages[target].caption}: click for the next picture`);
    if (REDUCED) { state.fill(target); ctx.drawImage(layers[target], 0, 0); return; }   // async: settles at once
    // start from the click; a keyboard press has no position, so start from the middle
    const r = canvas.getBoundingClientRect();
    const fx = e && e.detail ? (e.clientX - r.left) / r.width : 0.5;
    const fy = e && e.detail ? (e.clientY - r.top) / r.height : 0.5;
    const cx = Math.min(cols - 1, Math.max(0, (fx * cols) | 0)), cy = Math.min(rows - 1, Math.max(0, (fy * rows) | 0));
    epoch++;
    front = [cy * cols + cx];
    queued[front[0]] = epoch;
    const whole = new Promise((ok) => settled.push(ok));
    if (!running) { running = true; last = performance.now() - TICK; requestAnimationFrame(frameTick); }
    return whole;
  };
}
