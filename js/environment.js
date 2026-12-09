// ================================================================
// MYCELIUM: the living background (js/grid.js turns it on).
// Rest the pointer and threads grow along the grid lines from there,
// branching toward the spheres and flowering on them; old threads die back.
// One 2D canvas behind the spheres, not taking the pointer.
// Styles: css/style.css, "Environments".
// ================================================================

import { palette, onThemeChange } from "./theme.js";

const G = 40;                                     // the CSS grid's tile (css/style.css)
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;

// "#rrggbb" + alpha → "rgba(…)"
const rgba = (hex, a) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
};

export function initEnvironment(scene) {
  const canvas = document.createElement("canvas");
  canvas.className = "environment";
  canvas.setAttribute("aria-hidden", "true");
  canvas.hidden = true;
  const ctx = canvas.getContext("2d");
  let W = 0, H = 0;
  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    canvas.style.width = W + "px"; canvas.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draft?.resize?.();
  }
  addEventListener("resize", resize);

  // the pointer, and how long it has rested
  const pointer = { x: -1e4, y: -1e4, rest: 0, seen: false };
  addEventListener("pointermove", (e) => {
    if (Math.hypot(e.clientX - pointer.x, e.clientY - pointer.y) > 3) pointer.rest = 0;
    pointer.x = e.clientX; pointer.y = e.clientY; pointer.seen = true;
  });

  let ink = palette().dots.color, bg = palette().pageBackground;
  onThemeChange(() => { ink = palette().dots.color; bg = palette().pageBackground; });

  const env = {
    ctx, pointer, scene,
    get W() { return W; }, get H() { return H; },
    ink: (a) => rgba(ink, a),
    rgba,
    bg: (a) => rgba(bg, a),
    sectionOpen: () => !document.querySelector("main")?.hidden,
  };

  let draft = null, raf = 0, last = 0, t = 0;
  function loop(now) {
    raf = 0;
    if (!draft) return;
    const dt = Math.min(0.05, (now - last) / 1000 || 0) * (REDUCED ? 0.4 : 1);
    last = now; t += dt;
    pointer.rest += dt;
    ctx.clearRect(0, 0, W, H);
    if (!document.body.classList.contains("boring")) { draft.step(dt, t); draft.draw(t); }
    raf = requestAnimationFrame(loop);
  }

  function set(kind) {
    draft?.end?.();
    draft = null;
    const make = DRAFTS[kind];
    canvas.hidden = !make;
    if (!make) { ctx.clearRect(0, 0, W, H); return; }
    // behind the spheres
    const sphereCanvas = scene?.canvas?.isConnected ? scene.canvas : null;
    if (sphereCanvas) sphereCanvas.before(canvas);
    else if (!canvas.isConnected) document.body.prepend(canvas);
    resize();
    draft = make(env);
    canvas.draft = draft;                         // for poking at from the console
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
  }
  return { set };
}

const DRAFTS = { mycelium: (env) => mycelium(env, flatSpace(env)) };


// ---------------------------------------------------------------- mycelium
// Where mycelium grows: crossings (i, j) of the page's grid, and where each one is on
// the screen.
//   pos(i, j)    → [x, y] on the screen
//   fade(i, j)   → 0…1, how much of a thread there shows
//   inside(i, j) → whether it can grow there
//   node(x, y)   → the crossing nearest a point on the screen, or null
//   step()       → once a frame, before the rest
function flatSpace(env) {
  return {
    cell: G,
    pos: (i, j) => [i * G, j * G],
    fade: () => 1,
    inside: (i, j) => i >= 0 && j >= 0 && i * G <= env.W && j * G <= env.H,
    node: (x, y) => [Math.round(x / G), Math.round(y / G)],
    start: () => [Math.round(env.W / G * 0.18), Math.round(env.H / G * 0.78)],
    random: () => [Math.round(Math.random() * env.W / G), Math.random() < 0.5 ? 1 : Math.floor(env.H / G) - 1],
    step() {},
  };
}

function mycelium(env, space) {
  const { ctx } = env;
  const G = space.cell;
  const SPEED = 26;                 // px/s a thread grows along a grid line
  const BRANCH = 0.2;               // chance of forking at a crossing
  const LIVE = 45, DIE = 20;        // s a thread lasts, then s it takes to fade
  const MOST_TIPS = 70, MOST_EDGES = 1100;
  const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  const taken = new Map();          // "i,j" → when it was reached
  const edges = [], tips = [], flowers = [];
  let t = 0, lastSeed = -99;

  const key = (i, j) => i + "," + j;
  const inside = space.inside;
  const reach = () => Math.min(env.W, env.H) * 0.3;     // the spheres' outer edge, roughly
  const fromMiddle = (i, j) => { const [x, y] = space.pos(i, j); return Math.hypot(x - env.W / 2, y - env.H / 2); };
  function seed(at) {
    if (!at) return;
    const [i, j] = at;
    if (!inside(i, j) || tips.length > MOST_TIPS - 4) return;
    taken.set(key(i, j), t);
    for (const k of [0, 1, 2, 3]) if (Math.random() < 0.6) tips.push({ i, j, dir: k, u: 0, life: 12 + Math.random() * 22 });
    flowers.push({ i, j, t, seed: true });
  }
  space.step();
  seed(space.start());

  function arrive(tip) {
    const i = tip.i + DIRS[tip.dir][0], j = tip.j + DIRS[tip.dir][1];
    edges.push({ a: [tip.i, tip.j], b: [i, j], t });
    taken.set(key(i, j), t);
    tip.i = i; tip.j = j; tip.u = 0; tip.life--;
    // touching the spheres: it flowers and stops
    if (fromMiddle(i, j) < reach()) { flowers.push({ i, j, t }); return false; }
    if (tip.life <= 0) return false;
    const free = [0, 1, 2, 3].filter((k) => k !== (tip.dir + 2) % 4 && inside(i + DIRS[k][0], j + DIRS[k][1]) && !taken.has(key(i + DIRS[k][0], j + DIRS[k][1])));
    if (!free.length) return false;
    // lean toward the spheres, and keep going straight a little more often than not
    const here = fromMiddle(i, j), [x, y] = space.pos(i, j);
    const weight = (k) => {
      const ni = i + DIRS[k][0], nj = j + DIRS[k][1], [nx, ny] = space.pos(ni, nj);
      return (k === tip.dir ? 2 : 1) * (1 + 1.6 * (here - fromMiddle(ni, nj)) / Math.max(4, Math.hypot(nx - x, ny - y)));
    };
    const pick = () => {
      const ws = free.map((k) => Math.max(0.1, weight(k))), sum = ws.reduce((a, b) => a + b, 0);
      let r = Math.random() * sum;
      for (let n = 0; n < free.length; n++) if ((r -= ws[n]) <= 0) return free.splice(n, 1)[0];
      return free.pop();
    };
    tip.dir = pick();
    if (free.length && Math.random() < BRANCH && tips.length < MOST_TIPS) tips.push({ i, j, dir: pick(), u: 0, life: tip.life * 0.8 });
    return true;
  }

  return {
    debug: () => ({ tips: tips.length, edges: edges.length, taken: taken.size }),
    resize() {},
    step(dt) {
      t += dt;
      space.step();
      // a resting pointer plants a colony
      const p = env.pointer;
      if (p.seen && p.rest > 0.8 && t - lastSeed > 2.5) {
        lastSeed = t;
        const at = space.node(p.x, p.y);
        if (at && fromMiddle(...at) > reach()) seed(at);
      }
      // if everything has died back, start again somewhere quiet
      if (!tips.length && !edges.length) seed(space.random());
      for (let k = tips.length - 1; k >= 0; k--) {
        const tip = tips[k];
        tip.u += (SPEED * dt) / G;
        if (tip.u >= 1 && !arrive(tip)) tips.splice(k, 1);
      }
      // the oldest threads die back, and free their crossings for new growth
      while (edges.length && (t - edges[0].t > LIVE + DIE || edges.length > MOST_EDGES)) {
        const e = edges.shift();
        const kb = key(...e.b);
        if (taken.get(kb) === e.t) taken.delete(kb);
      }
      for (const [k, when] of taken) if (t - when > LIVE + DIE) taken.delete(k);
      while (flowers.length && t - flowers[0].t > 24) flowers.shift();
    },
    draw() {
      ctx.lineWidth = 1;
      ctx.lineCap = "round";
      for (const e of edges) {
        const age = t - e.t;
        const f = (space.fade(...e.a) + space.fade(...e.b)) / 2;
        const a = f * (age < LIVE ? 0.5 - 0.25 * (age / LIVE) : 0.25 * (1 - (age - LIVE) / DIE));
        if (a <= 0) continue;
        const [ax, ay] = space.pos(...e.a), [bx, by] = space.pos(...e.b);
        ctx.strokeStyle = env.ink(a);
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
      }
      // growing tips: the part of the line grown so far, and a bright point
      for (const tip of tips) {
        const f = space.fade(tip.i, tip.j);
        const [x, y] = space.pos(tip.i, tip.j), [nx, ny] = space.pos(tip.i + DIRS[tip.dir][0], tip.j + DIRS[tip.dir][1]);
        const x2 = x + (nx - x) * tip.u, y2 = y + (ny - y) * tip.u;
        ctx.strokeStyle = env.ink(0.6 * f);
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x2, y2); ctx.stroke();
        ctx.fillStyle = env.ink(0.95 * f);
        ctx.beginPath(); ctx.arc(x2, y2, 1.4, 0, Math.PI * 2); ctx.fill();
      }
      // flowers where threads touch the spheres (and where a colony began)
      for (const fl of flowers) {
        const age = t - fl.t, grow = Math.min(1, age / 1.5), a = Math.min(1, (24 - age) / 6) * space.fade(fl.i, fl.j);
        const [x, y] = space.pos(fl.i, fl.j);
        ctx.strokeStyle = env.ink(0.5 * a);
        ctx.fillStyle = env.ink(0.8 * a);
        const r = fl.seed ? 3 : 2 + 4 * grow;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); fl.seed ? ctx.fill() : ctx.stroke();
        if (!fl.seed) { ctx.beginPath(); ctx.arc(x, y, 1.3, 0, Math.PI * 2); ctx.fill(); }
      }
    },
  };
}
