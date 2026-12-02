// ================================================================
// ENVIRONMENTS: living backgrounds in place of the grid, chosen with the grid
// dial in the top-right (js/grid.js) or ?grid=…
//
//   grazers     small open-mouthed creatures walk the grid lines and eat the
//               orbit rings' dots, carry them as a tail, and divide at ten;
//               the rings grow back and hungry grazers fade, so they balance.
//   worldlines  a line per section, in its color, gathering behind the spheres
//               and spreading to the edges, with a branch for every thing in
//               it. Point at a line for its name and count (bottom-right),
//               press it to open the section; press a branch to open that thing.
//   mycelium    rest the pointer and threads grow along the grid lines from
//               there, branching toward the spheres and flowering on them;
//               old threads die back.
//
// ARCHIVED, only from the address:
//   chart       a sea chart of your visit (?grid=chart): js/chart.js
// One 2D canvas over the page (behind the spheres, except grazers, which
// walk in front of the rings they eat) that never takes the pointer; input.js
// asks islandAt() whether a press landed on an island. Styles: css/style.css, "Environments".
// ================================================================

import { palette, onThemeChange, sectionColor } from "./theme.js";
import { chart } from "./chart.js";
import { SECTIONS } from "./content.js";
import { openSection, openItem } from "./panel.js";
import { state } from "./state.js";

// what pressing this point does (an island on the chart), for js/input.js; null if nothing
let islandHit = null;
export const islandAt = (x, y) => islandHit?.(x, y) ?? null;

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
    islandHit = null;
    const make = DRAFTS[kind];
    canvas.hidden = !make;
    if (!make) { ctx.clearRect(0, 0, W, H); return; }
    // grazers walk in front of the rings they eat; the others lie behind the spheres
    const sphereCanvas = scene?.canvas?.isConnected ? scene.canvas : null;
    if (sphereCanvas) (kind === "grazers" ? sphereCanvas.after(canvas) : sphereCanvas.before(canvas));
    else if (!canvas.isConnected) document.body.prepend(canvas);
    resize();
    draft = make(env);
    islandHit = draft.hit ?? null;
    canvas.draft = draft;                         // for poking at from the console
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
  }
  return { set };
}

const DRAFTS = { chart, grazers, worldlines, mycelium };


// ---------------------------------------------------------------- grazers
function grazers(env) {
  const { ctx, scene } = env;
  const SPEED = 36;                 // px/s along a grid line
  const BITE = 11;                  // px: how close a dot must pass to be eaten
  const DIVIDE_AT = 10;             // dots eaten before dividing
  const MOST = 28;                  // the population never grows past this
  const HUNGER = 70;                // s without food before a grazer fades
  const REGROW = 1.1;               // s between dots growing back
  const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  const dots = [];
  const flashes = [];
  let regrow = 0, empty = 0;

  const node = () => [1 + Math.floor(Math.random() * (env.W / G - 2)), 1 + Math.floor(Math.random() * (env.H / G - 2))];
  const born = (i, j, dir = Math.floor(Math.random() * 4)) => ({ i, j, dir, u: 0, fed: 0, hungry: 0, age: 0, fade: 1, x: i * G, y: j * G, chew: 0 });
  const herd = [born(...node()), born(...node())];

  // the nearest uneaten dot within reach, for steering at a crossing
  function nearest(x, y) {
    let best = null, bd = 260 * 260;
    for (let k = 0; k < dots.length; k += 4) {
      const dx = dots[k + 2] - x, dy = dots[k + 3] - y, d = dx * dx + dy * dy;
      if (d < bd) { bd = d; best = [dots[k + 2], dots[k + 3]]; }
    }
    return best;
  }
  function turn(g) {
    const aim = nearest(g.x, g.y);
    const ok = DIRS.map((d, k) => k).filter((k) => {
      const ni = g.i + DIRS[k][0], nj = g.j + DIRS[k][1];
      return ni >= 0 && nj >= 0 && ni * G <= env.W && nj * G <= env.H && k !== (g.dir + 2) % 4;
    });
    if (!ok.length) { g.dir = (g.dir + 2) % 4; return; }
    if (aim && Math.random() < 0.8) {
      ok.sort((a, b) => Math.hypot(g.x + DIRS[a][0] * G - aim[0], g.y + DIRS[a][1] * G - aim[1]) - Math.hypot(g.x + DIRS[b][0] * G - aim[0], g.y + DIRS[b][1] * G - aim[1]));
      g.dir = ok[0];
    } else if (!ok.includes(g.dir) || Math.random() < 0.35) g.dir = ok[Math.floor(Math.random() * ok.length)];
  }

  let ate = 0;
  return {
    debug: () => ({ herd: herd.length, fed: herd.map((g) => g.fed), ate, dots: dots.length / 4 }),
    resize() {},
    end() { scene?.regrowAll?.(); },
    step(dt) {
      scene?.ringDots?.(dots);
      regrow += dt;
      if (regrow > REGROW) { regrow = 0; scene?.regrowDot?.(); }

      for (const g of herd) {
        g.age += dt; g.hungry += dt; g.chew = Math.max(0, g.chew - dt);
        // walk toward the next crossing
        g.u += (SPEED * dt) / G;
        while (g.u >= 1) { g.u -= 1; g.i += DIRS[g.dir][0]; g.j += DIRS[g.dir][1]; turn(g); }
        g.x = (g.i + DIRS[g.dir][0] * g.u) * G;
        g.y = (g.j + DIRS[g.dir][1] * g.u) * G;
        // eat what passes in front of the mouth
        if (g.fade === 1) for (let k = 0; k < dots.length; k += 4) {
          if (Math.abs(dots[k + 2] - g.x) < BITE && Math.abs(dots[k + 3] - g.y) < BITE) {
            scene.eatDot(dots[k], dots[k + 1]);
            flashes.push({ x: dots[k + 2], y: dots[k + 3], t: 0 });
            dots[k + 2] = -1e5;
            g.fed++; ate++; g.hungry = 0; g.chew = 0.35;
          }
        }
        if (g.hungry > HUNGER) g.fade -= dt / 4;
      }
      // divide: the full one splits, the new one heading the other way
      for (const g of [...herd]) {
        if (g.fed >= DIVIDE_AT && herd.length < MOST) {
          g.fed = 0;
          const child = born(g.i, g.j, (g.dir + 2) % 4);
          child.u = 1 - g.u; child.i = g.i + DIRS[g.dir][0]; child.j = g.j + DIRS[g.dir][1];
          herd.push(child);
        } else if (g.fed >= DIVIDE_AT) g.fed = DIVIDE_AT - 1;
      }
      for (let k = herd.length - 1; k >= 0; k--) if (herd[k].fade <= 0) herd.splice(k, 1);
      // never empty for long: a new one wanders in
      if (!herd.length) { empty += dt; if (empty > 5) { empty = 0; herd.push(born(...node())); } }
      for (const f of flashes) f.t += dt;
      while (flashes.length && flashes[0].t > 0.5) flashes.shift();
    },
    draw(t) {
      for (const f of flashes) {
        ctx.strokeStyle = env.ink(0.6 * (1 - f.t / 0.5));
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(f.x, f.y, 2 + f.t * 14, 0, Math.PI * 2); ctx.stroke();
      }
      for (const g of herd) {
        const a = Math.max(0, g.fade), heading = Math.atan2(DIRS[g.dir][1], DIRS[g.dir][0]);
        const appear = Math.min(1, g.age / 0.8);
        // what it has eaten, trailing behind
        ctx.fillStyle = env.ink(0.75 * a);
        for (let k = 0; k < g.fed; k++) {
          const back = 10 + k * 5;
          ctx.beginPath(); ctx.arc(g.x - Math.cos(heading) * back, g.y - Math.sin(heading) * back, 1.2, 0, Math.PI * 2); ctx.fill();
        }
        // the body: an open arc, its mouth working faster while it chews
        const open = (0.18 + 0.16 * (0.5 + 0.5 * Math.sin(t * (g.chew ? 22 : 6) + g.i))) * Math.PI;
        ctx.strokeStyle = env.ink(0.9 * a);
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(g.x, g.y, 6.5 * appear, heading + open, heading - open + Math.PI * 2);
        ctx.stroke();
      }
    },
  };
}


// ---------------------------------------------------------------- world lines
function worldlines(env) {
  // One line per section, in its color, running left to right. They all pass
  // through the spheres (where they gather and hide behind them) and spread
  // toward the edges, crossing as they twist. Each line puts out a branch for
  // every thing in its section; branches you've opened this visit stay lit.
  // Point at a line and the bottom-right names it and counts its branches;
  // press it to open the section. Point at a branch to see what it is; press
  // it to open that thing. An open section's line comes forward; the rest fade.
  const { ctx } = env;
  const STEP = 6;
  const lines = SECTIONS.map((section, i) => ({
    section,
    phase: (i / SECTIONS.length) * Math.PI * 2,
    radius: 0.62 + 0.38 * ((i * 7) % SECTIONS.length) / SECTIONS.length,
    wob: [2 + i % 3, 0.005 + 0.001 * i, 0.25 + 0.05 * i],
    lit: 0,
  }));
  const opened = new Set();
  const onThing = (e) => { if (state.current) opened.add(state.current.name + "/" + (e.detail?.title ?? e.detail?.caption ?? "")); };
  addEventListener("thing-opened", onThing);

  // the readout, bottom-right: the line you're pointing at (or the open one)
  const readout = document.createElement("p");
  readout.className = "env-readout";
  document.body.append(readout);
  let shown = "", rolling = 0;

  // where a line is at x: spread by distance from the middle, twisting as it goes
  const R = () => Math.min(env.H * 0.38, 330);
  const yOf = (l, x, t) => {
    const cx = env.W / 2, d = Math.min(1, Math.abs(x - cx) / cx);
    const spread = d ** 0.9;
    const twist = (x / env.W) * Math.PI * 2.2 + t * 0.05;
    return env.H / 2 + R() * spread * l.radius * Math.cos(l.phase + twist) + spread * l.wob[0] * Math.sin(x * l.wob[1] + t * l.wob[2]);
  };
  const depthOf = (l, x, t) => 0.5 + 0.5 * Math.sin(l.phase + (x / env.W) * Math.PI * 2.2 + t * 0.05);

  // branches: one per thing, placed along the outer stretches of the line
  const branches = lines.flatMap((l, i) => {
    const items = l.section.items.slice(0, 16);
    return items.map((item, k) => {
      const side = k % 2 ? 1 : -1;                        // left half or right half
      const u = 0.12 + 0.72 * ((Math.floor(k / 2) + 0.5 + i * 0.37) % Math.ceil(items.length / 2)) / Math.ceil(items.length / 2);
      return { line: l, item, x: env.W / 2 + side * u * env.W / 2, dir: ((k + i) % 3) - 1 || 1, len: 26 + ((k * 13 + i * 7) % 20) };
    });
  });
  const branchEnd = (b, t) => {
    const y = yOf(b.line, b.x, t);
    return [b.x + b.len * 0.9, y + b.dir * b.len * 0.55];
  };
  const idOf = (b) => b.line.section.name + "/" + (b.item.title ?? b.item.caption ?? "");

  // what the pointer is on
  let overLine = null, overBranch = null, now = 0;
  const near = (x, y) => {
    let bb = null, bd = 12;
    for (const b of branches) {
      const [ex, ey] = branchEnd(b, now), d = Math.hypot(ex - x, ey - y);
      if (d < bd) { bd = d; bb = b; }
    }
    let bl = null, ld = 9;
    for (const l of lines) { const d = Math.abs(yOf(l, x, now) - y); if (d < ld) { ld = d; bl = l; } }
    // the middle is the spheres' to answer
    if (Math.hypot(x - env.W / 2, y - env.H / 2) < Math.min(env.W, env.H) * 0.3) return [null, null];
    return [bb, bb ? bb.line : bl];
  };
  const onMove = (e) => {
    const onUI = e.target.closest?.("header, nav, main, dialog, button, a, .palette-menu");
    [overBranch, overLine] = onUI ? [null, null] : near(e.clientX, e.clientY);
    document.documentElement.classList.toggle("over-island", !!overLine && !state.hovered);
  };
  addEventListener("pointermove", onMove);
  const hit = (x, y) => {
    const [b, l] = near(x, y);
    if (b) return () => { openSection(b.line.section); openItem(b.item); };
    if (l) return () => openSection(l.section);
    return null;
  };

  return {
    hit,
    resize() {},
    end() {
      readout.remove();
      removeEventListener("thing-opened", onThing);
      removeEventListener("pointermove", onMove);
      document.documentElement.classList.remove("over-island");
    },
    step(dt, t) {
      now = t;
      const focus = overLine ?? lines.find((l) => l.section === state.current) ?? null;
      for (const l of lines) l.lit += ((l === focus ? 1 : 0) - l.lit) * (1 - Math.exp(-6 * dt));
      const text = focus ? `${(focus.section.label ?? focus.section.name).toLowerCase()}  ${String(focus.section.items.length).padStart(2, "0")}` : "";
      if (text !== shown) { shown = text; rolling = 0.4; }
      if (rolling > 0) {
        rolling -= dt;
        readout.textContent = rolling > 0 ? shown.replace(/\d/g, () => Math.floor(Math.random() * 10)) : shown;
      }
    },
    draw(t) {
      const open = state.current;
      const n = Math.ceil(env.W / STEP) + 1;
      ctx.lineCap = "round";
      for (const l of lines) {
        const hex = sectionColor(l.section, SECTIONS);
        const quiet = open && open !== l.section ? 0.35 : 1;
        // drawn in short runs, each as bright as that part's depth in the twist
        for (let s = 0; s < n - 1; s++) {
          const x = s * STEP, depth = depthOf(l, x, t);
          ctx.strokeStyle = env.rgba(hex, (0.06 + 0.16 * depth + 0.55 * l.lit) * quiet);
          ctx.lineWidth = 0.8 + 0.6 * l.lit;
          ctx.beginPath(); ctx.moveTo(x, yOf(l, x, t)); ctx.lineTo(x + STEP, yOf(l, x + STEP, t)); ctx.stroke();
        }
      }
      // branches: a short curve off the line; opened ones stay lit
      for (const b of branches) {
        const hex = sectionColor(b.line.section, SECTIONS);
        const quiet = open && open !== b.line.section ? 0.35 : 1;
        const seen = opened.has(idOf(b)), on = b === overBranch;
        const y = yOf(b.line, b.x, t), [ex, ey] = branchEnd(b, t);
        ctx.strokeStyle = env.rgba(hex, (0.05 + 0.12 * depthOf(b.line, b.x, t) + 0.4 * b.line.lit + (seen ? 0.3 : 0) + (on ? 0.5 : 0)) * quiet);
        ctx.lineWidth = on ? 1.2 : 0.8;
        ctx.beginPath(); ctx.moveTo(b.x, y); ctx.quadraticCurveTo(b.x + b.len * 0.5, y, ex, ey); ctx.stroke();
      }
      // what a pointed-at branch is
      if (overBranch) {
        const [ex, ey] = branchEnd(overBranch, t);
        ctx.font = "italic 13px Spectral, Times, serif";
        ctx.textAlign = ex > env.W - 180 ? "right" : "left";
        ctx.fillStyle = env.ink(0.85);
        ctx.fillText((overBranch.item.title ?? overBranch.item.caption ?? "").toLowerCase(), ex + (ctx.textAlign === "left" ? 8 : -8), ey + 4);
        ctx.textAlign = "center";
      }
    },
  };
}


// ---------------------------------------------------------------- mycelium
function mycelium(env) {
  const { ctx } = env;
  const SPEED = 26;                 // px/s a thread grows along a grid line
  const BRANCH = 0.2;               // chance of forking at a crossing
  const LIVE = 45, DIE = 20;        // s a thread lasts, then s it takes to fade
  const MOST_TIPS = 70, MOST_EDGES = 1100;
  const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  const taken = new Map();          // "i,j" → when it was reached
  const edges = [], tips = [], flowers = [];
  let t = 0, lastSeed = -99;

  const key = (i, j) => i + "," + j;
  const inside = (i, j) => i >= 0 && j >= 0 && i * G <= env.W && j * G <= env.H;
  const reach = () => Math.min(env.W, env.H) * 0.3;     // the spheres' outer edge, roughly
  function seed(i, j) {
    if (!inside(i, j) || tips.length > MOST_TIPS - 4) return;
    taken.set(key(i, j), t);
    for (const k of [0, 1, 2, 3]) if (Math.random() < 0.6) tips.push({ i, j, dir: k, u: 0, life: 12 + Math.random() * 22 });
    flowers.push({ i, j, t, seed: true });
  }
  seed(Math.round(env.W / G * 0.18), Math.round(env.H / G * 0.78));

  function arrive(tip) {
    const i = tip.i + DIRS[tip.dir][0], j = tip.j + DIRS[tip.dir][1];
    edges.push({ a: [tip.i, tip.j], b: [i, j], t });
    taken.set(key(i, j), t);
    tip.i = i; tip.j = j; tip.u = 0; tip.life--;
    // touching the spheres: it flowers and stops
    if (Math.hypot(i * G - env.W / 2, j * G - env.H / 2) < reach()) { flowers.push({ i, j, t }); return false; }
    if (tip.life <= 0) return false;
    const free = [0, 1, 2, 3].filter((k) => k !== (tip.dir + 2) % 4 && inside(i + DIRS[k][0], j + DIRS[k][1]) && !taken.has(key(i + DIRS[k][0], j + DIRS[k][1])));
    if (!free.length) return false;
    // lean toward the spheres, and keep going straight a little more often than not
    const weight = (k) => {
      const nx = (i + DIRS[k][0]) * G - env.W / 2, ny = (j + DIRS[k][1]) * G - env.H / 2;
      return (k === tip.dir ? 2 : 1) * (1 + 1.6 * (Math.hypot(i * G - env.W / 2, j * G - env.H / 2) - Math.hypot(nx, ny)) / G);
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
      // a resting pointer plants a colony
      const p = env.pointer;
      if (p.seen && p.rest > 0.8 && t - lastSeed > 2.5) {
        lastSeed = t;
        const i = Math.round(p.x / G), j = Math.round(p.y / G);
        if (Math.hypot(i * G - env.W / 2, j * G - env.H / 2) > reach()) seed(i, j);
      }
      // if everything has died back, start again somewhere quiet
      if (!tips.length && !edges.length) seed(Math.round(Math.random() * env.W / G), Math.random() < 0.5 ? 1 : Math.floor(env.H / G) - 1);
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
        const a = age < LIVE ? 0.5 - 0.25 * (age / LIVE) : 0.25 * (1 - (age - LIVE) / DIE);
        if (a <= 0) continue;
        ctx.strokeStyle = env.ink(a);
        ctx.beginPath(); ctx.moveTo(e.a[0] * G, e.a[1] * G); ctx.lineTo(e.b[0] * G, e.b[1] * G); ctx.stroke();
      }
      // growing tips: the part of the line grown so far, and a bright point
      for (const tip of tips) {
        const x = tip.i * G, y = tip.j * G, x2 = x + DIRS[tip.dir][0] * G * tip.u, y2 = y + DIRS[tip.dir][1] * G * tip.u;
        ctx.strokeStyle = env.ink(0.6);
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x2, y2); ctx.stroke();
        ctx.fillStyle = env.ink(0.95);
        ctx.beginPath(); ctx.arc(x2, y2, 1.4, 0, Math.PI * 2); ctx.fill();
      }
      // flowers where threads touch the spheres (and where a colony began)
      for (const f of flowers) {
        const age = t - f.t, grow = Math.min(1, age / 1.5), a = Math.min(1, (24 - age) / 6);
        ctx.strokeStyle = env.ink(0.5 * a);
        ctx.fillStyle = env.ink(0.8 * a);
        const r = f.seed ? 3 : 2 + 4 * grow;
        ctx.beginPath(); ctx.arc(f.i * G, f.j * G, r, 0, Math.PI * 2); f.seed ? ctx.fill() : ctx.stroke();
        if (!f.seed) { ctx.beginPath(); ctx.arc(f.i * G, f.j * G, 1.3, 0, Math.PI * 2); ctx.fill(); }
      }
    },
  };
}
