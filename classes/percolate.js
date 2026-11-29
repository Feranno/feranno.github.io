// ================================================================
// PERCOLATE: the cover of classes/. Raphael's School of Athens, and when
// you point at it, Laurentius de Voltolina's lecture seeps through it,
// block by block, out from the cursor, each block flickering through a
// 1-bit dither on its way (the idea of martinsit.ca's hover images).
// Move away and the School of Athens seeps back from where you left.
//
// The lecture's people surface on their own, a beat after the cursor's
// bloom: the eager ones at the front, the one looking away to the window,
// the sleeper in the back row. Leaving, the sleeper is the last to go.
// POINTS (below) are where they are in lecture.jpg (1600 × 1291).
//
// Phones and tablets: a tap swaps the pictures. Reduced motion: a plain
// crossfade. Without JavaScript the <img> fallback shows the School of
// Athens. Styles: .cover in classes/index.html.
// ================================================================
(() => {
  const fig = document.querySelector(".cover");
  if (!fig) return;
  const frame = fig.querySelector(".cover-frame");
  const canvas = fig.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const SRC = { a: "../projects/classes/cover.jpg", b: "../projects/classes/lecture.jpg" };
  const CELL = 9;                  // block size, in CSS pixels
  const DOT = 2;                   // dither dot size, in CSS pixels
  const SPREAD = 0.5;              // chance a block on the front turns this step
  const STEPS = 3;                 // spread steps per frame
  const LECTURE = { w: 1600, h: 1291 };
  const POINTS = [                 // [x, y, delay ms after the cursor]
    [150, 660, 140],                // the old man at the front, looking up
    [830, 335, 230],                // front row, looking up at the lecturer
    [1060, 560, 300],               // front row, looking up
    [1480, 520, 420],               // turned away, toward the window side
    [1360, 735, 560],               // the back row, asleep
  ];
  const SLEEPER = [1360, 735, 7];  // ... who resists the School of Athens coming back (radius in blocks)
  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

  const load = (src) => new Promise((ok, fail) => { const i = new Image(); i.onload = () => ok(i); i.onerror = fail; i.src = src; });

  let imgs, W, H, dpr, cols, rows, cellPx;
  let layer = {};                   // a, b: the pictures; da, db: their dithers, all at canvas size
  let state, phase, queued;         // per block: 0 = Athens, 1 = lecture; dither frames left; queue epoch
  let target = 0, front = [], epoch = 0, running = false, timers = [];
  let fitB;                         // how lecture.jpg maps onto the canvas, for POINTS

  // Draw img into a w × h canvas, cropped to fill (like object-fit: cover)
  function cover(img, w, h) {
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    const s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    const dw = img.naturalWidth * s, dh = img.naturalHeight * s;
    const ox = (w - dw) / 2, oy = (h - dh) / 2;
    const g = c.getContext("2d");
    g.imageSmoothingQuality = "high";
    g.drawImage(img, ox, oy, dw, dh);
    return { canvas: c, s, ox, oy };
  }

  // A 1-bit ordered dither of a layer, in the page's ink and paper colors
  function dither(src) {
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
  function rgb(hex) {
    const h = hex.trim().replace("#", "");
    const n = parseInt(h.length === 3 ? h.replace(/./g, "$&$&") : h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function build() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = frame.getBoundingClientRect();
    W = Math.round(rect.width * dpr); H = Math.round(rect.height * dpr);
    if (!W || !H) return false;
    canvas.width = W; canvas.height = H;
    const a = cover(imgs.a, W, H), b = cover(imgs.b, W, H);
    fitB = b;
    layer = { a: a.canvas, b: b.canvas };
    layer.da = dither(layer.a);
    layer.db = dither(layer.b);
    cellPx = CELL * dpr;
    cols = Math.ceil(W / cellPx); rows = Math.ceil(H / cellPx);
    const keep = state && state.length === cols * rows ? state : null;
    state = keep ?? new Uint8Array(cols * rows).fill(target);
    phase = new Uint8Array(cols * rows);
    queued = new Uint32Array(cols * rows);
    ctx.drawImage(target ? layer.b : layer.a, 0, 0);
    for (let i = 0; i < state.length; i++) if (state[i] !== target) paint(i);
    return true;
  }

  function paint(i) {
    const x = (i % cols) * cellPx, y = ((i / cols) | 0) * cellPx;
    const src = phase[i] ? (state[i] ? layer.db : layer.da) : (state[i] ? layer.b : layer.a);
    const w = Math.min(cellPx, W - x), h = Math.min(cellPx, H - y);
    ctx.drawImage(src, x, y, w, h, x, y, w, h);
  }

  function cellAt(px, py) {   // canvas pixels → block index
    const cx = Math.min(cols - 1, Math.max(0, (px / cellPx) | 0));
    const cy = Math.min(rows - 1, Math.max(0, (py / cellPx) | 0));
    return cy * cols + cx;
  }
  function pointCell([ix, iy]) {   // a spot in lecture.jpg → block index
    return cellAt(fitB.ox + ix * fitB.s, fitB.oy + iy * fitB.s);
  }
  function seed(i) {
    if (queued[i] === epoch) return;
    queued[i] = epoch;
    front.push(i);
  }
  function neighbors(i, fn) {
    const x = i % cols, y = (i / cols) | 0;
    if (x > 0) fn(i - 1);
    if (x < cols - 1) fn(i + 1);
    if (y > 0) fn(i - cols);
    if (y < rows - 1) fn(i + cols);
  }

  // How likely block i is to turn this step. Going back to the School of
  // Athens, the sleeper holds on: his blocks wait until every other block
  // has turned, then go slowly.
  let sleeper = null, inZone = null, pending = 0, zonePending = 0;
  function zone() {
    inZone = new Uint8Array(cols * rows);
    for (let i = 0; i < inZone.length; i++) {
      const dx = (i % cols) - sleeper.x, dy = ((i / cols) | 0) - sleeper.y;
      if (dx * dx + dy * dy < sleeper.r * sleeper.r) inZone[i] = 1;
    }
  }
  function chance(i) {
    if (target === 0 && inZone && inZone[i]) return pending - zonePending > 0 ? 0 : 0.12;
    return SPREAD;
  }

  function step() {
    const next = [];
    for (const i of front) {
      if (state[i] === target && !phase[i]) { neighbors(i, (n) => { if (queued[n] !== epoch) { queued[n] = epoch; next.push(n); } }); continue; }
      if (Math.random() < chance(i)) {
        state[i] = target;
        pending--;
        if (inZone && inZone[i]) zonePending--;
        phase[i] = 2 + ((Math.random() * 5) | 0);    // a few frames of dither first
        paint(i);
        neighbors(i, (n) => { if (queued[n] !== epoch) { queued[n] = epoch; next.push(n); } });
      } else next.push(i);
    }
    front = next;
  }

  // One tick = 1/60 s. Ticks follow the clock, not the frame rate, so the
  // spread runs at the same speed on 60 Hz, 120 Hz and throttled screens.
  const TICK = 1000 / 60;
  let last = 0;
  function tick() {
    for (let s = 0; s < STEPS; s++) step();
    // count down the dither; a block shows its picture when done
    for (let i = 0; i < phase.length; i++) {
      if (phase[i]) { phase[i]--; if (!phase[i]) paint(i); }
    }
  }
  function frameTick(now) {
    const n = Math.min(40, Math.max(1, Math.round((now - last) / TICK)));
    last = now;
    for (let k = 0; k < n; k++) tick();
    if (front.length || phase.some((p) => p)) requestAnimationFrame(frameTick);
    else running = false;
  }
  function run() {
    if (running) return;
    running = true;
    last = performance.now() - TICK;
    requestAnimationFrame(frameTick);
  }

  // Turn toward picture t (1 = the lecture), starting from canvas point (px, py)
  function go(t, px, py) {
    if (t === target && front.length) return;
    target = t;
    epoch++;
    front = [];
    timers.forEach(clearTimeout);
    timers = [];
    fig.classList.toggle("is-lecture", t === 1);
    canvas.setAttribute("aria-label", t ? LABEL.b : LABEL.a);
    if (REDUCED) { state.fill(t); ctx.drawImage(t ? layer.b : layer.a, 0, 0); return; }
    pending = 0; zonePending = 0;
    for (let i = 0; i < state.length; i++) if (state[i] !== t) { pending++; if (inZone && inZone[i]) zonePending++; }
    seed(cellAt(px, py));
    if (t === 1) {
      for (const [x, y, delay] of POINTS) timers.push(setTimeout(() => { seed(pointCell([x, y])); run(); }, delay));
    }
    run();
  }

  const LABEL = {
    a: "Raphael's School of Athens: philosophers debating under a vaulted hall.",
    b: "Laurentius de Voltolina's lecture: a master reads from a pulpit; some students look up, some talk, one turns away, one sleeps in the back row.",
  };

  function pos(e) {
    const r = canvas.getBoundingClientRect();
    return [(e.clientX - r.left) * dpr, (e.clientY - r.top) * dpr];
  }

  Promise.all([load(SRC.a), load(SRC.b)]).then(([a, b]) => {
    imgs = { a, b };
    if (!build()) return;
    const [sx, sy] = [SLEEPER[0], SLEEPER[1]];
    const sc = pointCell([sx, sy]);
    sleeper = { x: sc % cols, y: (sc / cols) | 0, r: SLEEPER[2] };
    zone();
    fig.classList.add("is-ready");
    canvas.setAttribute("aria-label", LABEL.a);

    // Mouse and pen: hover. Touch: tap to swap.
    canvas.addEventListener("pointerenter", (e) => { if (e.pointerType !== "touch") go(1, ...pos(e)); });
    canvas.addEventListener("pointerleave", (e) => { if (e.pointerType !== "touch") go(0, ...pos(e)); });
    canvas.addEventListener("pointerup", (e) => { if (e.pointerType === "touch") go(target ? 0 : 1, ...pos(e)); });
    canvas.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(target ? 0 : 1, W / 2, H / 2); }
    });

    // Re-fit on resize, and re-dither when the ☀/☾ switch changes the colors
    let t;
    new ResizeObserver(() => {
      clearTimeout(t);
      t = setTimeout(() => {
        if (!build()) return;
        const c = pointCell([SLEEPER[0], SLEEPER[1]]);
        sleeper = { x: c % cols, y: (c / cols) | 0, r: SLEEPER[2] };
        zone();
      }, 150);
    }).observe(frame);
    new MutationObserver(() => { layer.da = dither(layer.a); layer.db = dither(layer.b); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  }).catch(() => {});   // images failed: the <img> stays
})();
