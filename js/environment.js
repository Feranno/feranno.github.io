// ================================================================
// ENVIRONMENTS: living backgrounds in place of the grid (js/grid.js).
//   worldlines  field lines between two slowly drifting poles, one per
//               section in its color, with a stem and a light for every
//               thing in it (dim until opened, then full, kept between
//               visits). Point at a line for its name and how much of it
//               you've opened (bottom-right); press it to open the section,
//               press a tip to open that thing. "world lines" in the look
//               picker (js/looks.js) opens it in wonder, without dust.
//   mycelium    rest the pointer and threads grow along the grid lines from
//               there, branching toward the spheres and flowering on them;
//               old threads die back.
// One 2D canvas behind the spheres and one in front (for world lines' lights),
// neither taking the pointer; input.js asks islandAt() whether a press landed
// on something here. Styles: css/style.css, "Environments".
// ================================================================

import { palette, onThemeChange, sectionColor } from "./theme.js";
import { SECTIONS } from "./content.js";
import { openSection, openItem } from "./panel.js";
import { state, view } from "./state.js";
import { opened } from "./trail.js";
import { createScreens } from "./screens.js";
import { records, cardsOf, levelOf, groupBy, orderBy, rings, TONES } from "./views.js";

// what pressing this point does (a world line or a tip), for js/input.js; null if nothing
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
  // a second layer in front of the spheres, for what shows over them (the world lines' lights)
  const over = document.createElement("canvas");
  over.className = "environment";
  over.setAttribute("aria-hidden", "true");
  over.hidden = true;
  const top = over.getContext("2d");
  let W = 0, H = 0;
  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    for (const [c, g] of [[canvas, ctx], [over, top]]) {
      c.width = W * dpr; c.height = H * dpr;
      c.style.width = W + "px"; c.style.height = H + "px";
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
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
    ctx, top, pointer, scene,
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
    if (!over.hidden) top.clearRect(0, 0, W, H);
    if (!document.body.matches(".boring, .mapmode")) { draft.step(dt, t); draft.draw(t); }
    raf = requestAnimationFrame(loop);
  }

  function set(kind) {
    draft?.end?.();
    draft = null;
    islandHit = null;
    const make = DRAFTS[kind];
    canvas.hidden = !make;
    over.hidden = true;
    top.clearRect(0, 0, W, H);
    if (!make) { ctx.clearRect(0, 0, W, H); return; }
    // behind the spheres
    const sphereCanvas = scene?.canvas?.isConnected ? scene.canvas : null;
    if (sphereCanvas) sphereCanvas.before(canvas);
    else if (!canvas.isConnected) document.body.prepend(canvas);
    resize();
    if (sphereCanvas) sphereCanvas.after(over); else if (!over.isConnected) canvas.after(over);
    draft = make(env);
    over.hidden = !draft.usesTop;
    islandHit = draft.hit ?? null;
    canvas.draft = draft;                         // for poking at from the console
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
  }
  return { set };
}

// the world lines' layouts, by the look that picks them (js/looks.js)
const DRAFTS = {
  worldlines,
  "worldlines-trunk": (env) => worldlines(env, "trunk"),
  "worldlines-arcs": (env) => worldlines(env, "arcs"),
  mycelium: (env) => mycelium(env, flatSpace(env)),
};

// Control points for line k at time t on a W by H page, for the layouts besides
// the default field lines. Each is shaped to leave the right of the page, where
// cards open (45% across, 120px down), readable.
const smooth = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
// k of K lines (K varies: one per group the shape's function made)
const LAYOUTS = {
  // all lines leave one point beside the top-left and fan out, one lane each
  // one shared trunk from the left that splits into one fork per group; two groups split up and down, mirrored
  trunk(k, t, W, H, K) {
    const mid = (K - 1) / 2, o = [W * 0.04, H * 0.5], pts = [];
    const end = K === 2 ? H * (k ? 0.74 : 0.26) : H * (K > 1 ? 0.26 + 0.5 * k / (K - 1) : 0.5);
    const spread = 0.2 + 0.08 * Math.abs(k - mid);
    for (let j = 0; j <= 8; j++) {
      const u = j / 8, b = smooth((u - spread) / 0.38);
      pts.push([o[0] + (W * 1.04 - o[0]) * u, (o[1] + (k - mid) * 2.2 * (1 - b)) * (1 - b) + end * b + Math.sin(t * 0.3 + k) * H * 0.008 * b]);
    }
    return pts;
  },
  // concentric arcs about a point at the left, earliest outermost
  arcs(k, t, W, H, K) {
    // with the list panel open (body.vlist, 284px), the arcs fit in the page to its right
    const x0 = document.body.classList.contains("vlist") ? Math.min(284, W * 0.4) : 0, w = W - x0;
    const u = K > 1 ? k / (K - 1) : 0, c = [x0 + w * 0.08, H * 0.5];
    // one gentle sweep for every ring, so each arc's ends (r·sin(sweep) above and below the center) stay on the page
    // with room for the stems, and the radii step evenly from the outermost to the innermost, however many rings there are
    const sweep = 0.55 * (1 + 0.04 * Math.sin(t * 0.2)), pts = [];
    const rMax = Math.min(w * 0.8, H * 0.42 / Math.sin(0.55 * 1.04));
    const r = rMax * (1 - 0.8 * u) * (1 + 0.015 * Math.sin(t * 0.3 + k));
    for (let j = 0; j <= 10; j++) {
      const a = -sweep + 2 * sweep * j / 10;
      pts.push([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]);
    }
    return pts;
  },
};


// ---------------------------------------------------------------- world lines
function worldlines(env, layout = "field") {
  // One line per section, in its color. Each line puts out a stem for every
  // thing in its section, with a small ball of light at its tip: dim until
  // you've opened that thing, then full, and it stays lit on later visits
  // (kept in this browser), so the lines light up as you explore. Point at a
  // line and the bottom-right names it and counts what you've opened of it;
  // press it to open the section. Point at a tip to see what it is; press it
  // to open that thing. An open section's line comes forward.
  //
  //
  // The lines are field lines between two poles, lower left and upper right,
  // each slowly circling its own spot: every line leaves one pole, bows out by
  // its own amount (three one way, three the other), and comes home to the
  // other, curling a little past each. The bulges lean toward one pole and
  // then the other.
  const { ctx } = env;
  const N = 140;                                           // points along each line

  // Which lines there are depends on the view (js/looks.js): sections, one per
  // section; tone, one per tone step; arcs, one per ring. Each line carries the
  // records it puts out stems for.
  const all = records(), cards = cardsOf(all);
  const sectionOf = (name) => SECTIONS.find((s) => s.name === name);
  const bySection = () => SECTIONS.map((section) => ({ name: section.label ?? section.name, section, recs: cards.filter((r) => r.section === section.name) }));
  function groups() {
    if (layout === "trunk") {                              // tone: one fork per step, in order, among every card and link that carries one
      const tagged = groupBy(all.filter((r) => r.tone), "tone");
      return TONES.map((name) => ({ name, section: null, recs: tagged.find(([g]) => g === name)?.[1] ?? [] }));
    }
    if (layout === "arcs") return rings(orderBy(all.filter((r) => levelOf(r) === "root"), "date"), "date").map(([name, recs]) => ({ name, section: null, recs }));   // the roots: all the saved links
    return bySection();
  }
  let lines = [], branches = [], lights = [], lightById = new Map();

  const colorOf = (l) => sectionColor(l.section ?? SECTIONS[l.k % SECTIONS.length], SECTIONS);

  // the readout, bottom-right: the line you're pointing at (or the open one)
  const readout = document.createElement("p");
  readout.className = "env-readout";
  document.body.append(readout);
  let shown = "", rolling = 0;

  // ---- shapes. Each fills l.pts with N points, start to end.
  // a smooth curve through control points (Catmull-Rom), sampled N times
  function through(l, ctrl) {
    const m = ctrl.length - 1;
    for (let s = 0; s < N; s++) {
      const u = (s / (N - 1)) * m, i = Math.min(m - 1, Math.floor(u)), f = u - i;
      const p0 = ctrl[Math.max(0, i - 1)], p1 = ctrl[i], p2 = ctrl[i + 1], p3 = ctrl[Math.min(m, i + 2)];
      for (let c = 0; c < 2; c++) {
        const a = p0[c], b = p1[c], d = p2[c], e = p3[c];
        l.pts[s * 2 + c] = 0.5 * (2 * b + (-a + d) * f + (2 * a - 5 * b + 4 * d - e) * f * f + (-a + 3 * b - 3 * d + e) * f * f * f);
      }
    }
  }
  function field(l, t, W, H) {
      if (layout !== "field") return through(l, LAYOUTS[layout](l.k, t, W, H, lines.length));
      // two poles, slowly circling their own spots; each line bows out by
      // its own amount (some one way, some the other) and curls past the poles
      const a = [W * (0.2 + 0.03 * Math.sin(t * 0.11)), H * (0.66 + 0.05 * Math.cos(t * 0.09))];
      const b = [W * (0.8 + 0.03 * Math.cos(t * 0.1)), H * (0.36 + 0.05 * Math.sin(t * 0.12))];
      const dx = b[0] - a[0], dy = b[1] - a[1], D = Math.hypot(dx, dy), nx = -dy / D, ny = dx / D;
      // (scaled to the page's height so the widest stays on the page)
      const bows = [-0.45, -0.27, -0.1, 0.1, 0.27, 0.45];
      const bow = Math.min(D, H * 0.85) * (bows[l.k % 6] ?? 0) * (1 + 0.08 * Math.sin(t * 0.3 + l.k));
      const lean = 0.15 * Math.sin(t * 0.17 + l.k * 1.3);            // each bulge leans toward one pole or the other
      const tail = 70 + 18 * l.k;
      through(l, [
        [a[0] - nx * bow * 0.25 - dx / D * tail, a[1] - ny * bow * 0.25 - dy / D * tail],
        a,
        [a[0] + dx * (0.25 + lean) + nx * bow * 0.85, a[1] + dy * (0.25 + lean) + ny * bow * 0.85],
        [a[0] + dx * (0.5 + lean) + nx * bow, a[1] + dy * (0.5 + lean) + ny * bow],
        [a[0] + dx * (0.75 + lean) + nx * bow * 0.85, a[1] + dy * (0.75 + lean) + ny * bow * 0.85],
        b,
        [b[0] - nx * bow * 0.25 + dx / D * tail, b[1] - ny * bow * 0.25 + dy / D * tail],
      ]);
  }

  const reshape = (t) => { for (const l of lines) field(l, t, env.W, env.H); };

  // a point along a line (s from 0 to 1), and the way the line runs there
  const pointAt = (l, s) => {
    const u = Math.max(0, Math.min(1, s)) * (N - 1), i = Math.min(N - 2, Math.floor(u)), f = u - i, p = l.pts;
    const x = p[i * 2] + (p[i * 2 + 2] - p[i * 2]) * f, y = p[i * 2 + 1] + (p[i * 2 + 3] - p[i * 2 + 1]) * f;
    const tx = p[i * 2 + 2] - p[i * 2], ty = p[i * 2 + 3] - p[i * 2 + 1], tl = Math.hypot(tx, ty) || 1;
    return [x, y, tx / tl, ty / tl];
  };

  // a stem leaves its line going forward and curls off to one side
  const stemOf = (b) => {
    const [x, y, tx, ty] = pointAt(b.line, b.s), nx = -ty * b.dir, ny = tx * b.dir;
    return { x, y, cx: x + tx * b.len * 0.5, cy: y + ty * b.len * 0.5, ex: x + tx * b.len * 0.55 + nx * b.len * 0.75, ey: y + ty * b.len * 0.55 + ny * b.len * 0.75 };
  };

  // ---- lights: one for every thing on the site. They come out of the
  // middle, each flies to the tip of its own stem and stays there, steady.
  // World lines opens in wonder, without its dust: the spheres fold away and
  // the lines have the page (pressing "wonder" brings the spheres back).
  const { top, scene } = env;
  scene?.holdDust?.(true);                                 // js/scene.js; the look picker (js/looks.js) opens wonder
  // (re)make the lines, stems and lights: at the start,
  function build() {
    const gs = groups();
    lines = gs.map((g, i) => ({ ...g, k: i, pts: new Float32Array(N * 2), lit: 0 }));
    branches = lines.flatMap((l) => l.recs.map((rec, k) => ({
      line: l, rec, id: rec.id, sec: sectionOf(rec.section) ?? null,
      s: 0.1 + 0.85 * ((k + 0.5 + l.k * 0.37) % l.recs.length) / l.recs.length,
      dir: k % 2 ? 1 : -1,
      len: (l.recs.length > 20 ? 16 : 24) + ((k * 13 + l.k * 7) % 14),
    })));
    reshape(0);
    lights = branches.map((b) => {
      const a = Math.random() * Math.PI * 2, r = Math.random() * Math.min(env.W, env.H) * 0.2;
      return { branch: b, id: b.id, x: env.W / 2 + Math.cos(a) * r, y: env.H / 2 + Math.sin(a) * r, vx: 0, vy: 0, wait: Math.random() * 1.2, glow: 0 };
    });
    overBranch = overLine = null;
    lightById = new Map(lights.map((f) => [f.id, f]));
  }
  addEventListener("view-changed", build);
  addEventListener("trail-changed", () => { shown = ""; });
  // a soft glow, drawn once per color
  const sprites = new Map();
  const sprite = (hex) => {
    if (sprites.has(hex)) return sprites.get(hex);
    const c = document.createElement("canvas"), R = 32;
    c.width = c.height = R * 2;
    const g = c.getContext("2d"), grad = g.createRadialGradient(R, R, 0, R, R, R);
    grad.addColorStop(0, env.rgba(hex, 1)); grad.addColorStop(0.2, env.rgba(hex, 0.5)); grad.addColorStop(1, env.rgba(hex, 0));
    g.fillStyle = grad; g.fillRect(0, 0, R * 2, R * 2);
    sprites.set(hex, c);
    return c;
  };

  // what the pointer is on
  let overLine = null, overBranch = null;
  const near = (x, y) => {
    // where a sphere is under the pointer, it answers (a press opens it)
    if (env.scene?.sectionAt?.(x, y)) return [null, null];
    let bb = null, bd = 12;
    for (const b of branches) {
      const st = stemOf(b), d = Math.hypot(st.ex - x, st.ey - y);
      if (d < bd) { bd = d; bb = b; }
    }
    let bl = null, ld = 12;
    for (const l of lines) {
      const p = l.pts;
      for (let s = 0; s < N - 1; s++) {
        // distance to the segment from point s to s+1
        const ax = p[s * 2], ay = p[s * 2 + 1], vx = p[s * 2 + 2] - ax, vy = p[s * 2 + 3] - ay;
        const q = Math.max(0, Math.min(1, ((x - ax) * vx + (y - ay) * vy) / (vx * vx + vy * vy || 1)));
        const d = Math.hypot(ax + vx * q - x, ay + vy * q - y);
        if (d < ld) { ld = d; bl = l; }
      }
    }
    return [bb, bb ? bb.line : bl];
  };
  const onMove = (e) => {
    const onUI = e.target.closest?.("header, nav, main, dialog, button, a, .palette-menu");
    [overBranch, overLine] = onUI ? [null, null] : near(e.clientX, e.clientY);
    document.documentElement.classList.toggle("over-island", !!overLine && !state.hovered);
  };
  addEventListener("pointermove", onMove);
  const hit = (x, y) => {
    if (dragged) return () => {};                          // a drag that ended on the page is not a press
    const [b, l] = near(x, y);
    if (b) return () => openRecord(b.rec);
    if (l?.section) return () => openSection(l.section);
    return null;
  };
  // a card opens in its section; a link opens its page
  const openRecord = (rec) => {
    if (rec.item) { openSection(sectionOf(rec.section)); openItem(rec.item); }
    else if (screens) screens.show(rec);                   // the arcs: a link fills a screen (js/screens.js)
    else window.open(rec.url, "_blank", "noopener");
  };

  // the arcs' screens hang from the links' lights; press a light to fill one, drag a light onto one to set it
  const lightOf = (id) => {
    const f = lightById.get(id);
    return f ? { x: f.x, y: f.y, color: colorOf(f.branch.line) } : null;
  };
  const screens = layout === "arcs" ? createScreens({ env, recs: all, lightOf, sectionOpen: env.sectionOpen }) : null;
  let drag = null, dragged = false;
  const onDown = (e) => {
    dragged = false; drag = null;
    if (!screens || !e.isPrimary || e.target.closest?.("header, nav, main, dialog, button, a, .looks, .yui-screen")) return;
    const [b] = near(e.clientX, e.clientY);
    if (b?.rec.url) drag = { rec: b.rec, x: e.clientX, y: e.clientY, over: -1 };
  };
  const onDrag = (e) => {
    if (!drag) return;
    if (!dragged && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 5) { dragged = true; screens.dragging(true); }
    if (dragged) { drag.over = screens.at(e.clientX, e.clientY); screens.aim(drag.over); drag.px = e.clientX; drag.py = e.clientY; }
  };
  const onUp = () => {
    if (drag && dragged && drag.over >= 0) screens.set(drag.over, drag.rec);
    screens?.aim(-1); screens?.dragging(false);
    drag = null;                                           // `dragged` stays set until the next press: input.js asks hit() right after this
  };
  addEventListener("pointerdown", onDown);
  addEventListener("pointermove", onDrag);
  addEventListener("pointerup", onUp, true);
  addEventListener("pointercancel", onUp, true);

  build();
  return {
    hit,
    lineAt: (x, y) => near(x, y)[1]?.section?.name ?? null,   // for checking from the console
    usesTop: true,
    resize() {},
    end() {
      scene?.holdDust?.(false);
      readout.remove();
      removeEventListener("view-changed", build);
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerdown", onDown);
      removeEventListener("pointermove", onDrag);
      removeEventListener("pointerup", onUp, true);
      removeEventListener("pointercancel", onUp, true);
      screens?.destroy();
      document.documentElement.classList.remove("over-island");
    },
    step(dt, t) {
      reshape(t);
      screens?.step(dt);
      // each light settles on its tip (a spring with no bounce)
      for (const f of lights) {
        if (f.wait > 0) { f.wait -= dt; continue; }
        const st = stemOf(f.branch);
        f.vx += ((st.ex - f.x) * 9 - f.vx * 6) * dt;
        f.vy += ((st.ey - f.y) * 9 - f.vy * 6) * dt;
        f.x += f.vx * dt; f.y += f.vy * dt;
        f.glow += ((f.branch.line.lit > 0.5 || f.branch === overBranch ? 1 : 0) - f.glow) * (1 - Math.exp(-6 * dt));
      }
      const focus = overLine ?? lines.find((l) => l.section && l.section === state.current) ?? null;
      for (const l of lines) l.lit += ((l === focus ? 1 : 0) - l.lit) * (1 - Math.exp(-6 * dt));
      // the readout: that line's name, and how much of it you've opened
      const pad = (n) => String(n).padStart(2, "0");
      const got = focus ? branches.filter((b) => b.line === focus && opened.has(b.id)).length : 0;
      // nothing opened yet reads "_", not "00"
      const text = focus ? `${String(focus.name).toLowerCase()}  ${got ? pad(got) : "_"} / ${pad(focus.recs.length)}` : "";
      if (text !== shown) { shown = text; rolling = 0.4; }
      if (rolling > 0) {
        rolling -= dt;
        readout.textContent = rolling > 0 ? shown.replace(/\d/g, () => Math.floor(Math.random() * 10)) : shown;
      }
    },
    draw() {
      const open = state.current;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      for (const l of lines) {
        const quiet = open && l.section && open !== l.section ? 0.35 : 1;
        ctx.strokeStyle = env.rgba(colorOf(l), Math.min(1, 0.6 + 0.4 * l.lit) * quiet);
        ctx.lineWidth = 1.4 + 0.8 * l.lit;
        ctx.beginPath();
        for (let s = 0; s < N; s++) s ? ctx.lineTo(l.pts[s * 2], l.pts[s * 2 + 1]) : ctx.moveTo(l.pts[0], l.pts[1]);
        ctx.stroke();
      }
      // stems: a short curve off the line; opened ones brighter
      for (const b of branches) {
          const quiet = (open && open !== b.sec ? 0.35 : 1);
        const seen = opened.has(b.id), on = b === overBranch, st = stemOf(b);
        ctx.strokeStyle = env.rgba(colorOf(b.line), Math.min(1, 0.45 + 0.3 * b.line.lit + (seen ? 0.2 : 0) + (on ? 0.4 : 0)) * quiet);
        ctx.lineWidth = on ? 1.6 : 1.2;
        ctx.beginPath(); ctx.moveTo(st.x, st.y); ctx.quadraticCurveTo(st.cx, st.cy, st.ex, st.ey); ctx.stroke();
      }
      // the lights, in front of the spheres: dim until opened, then full
      screens?.draw(top);
      const hung = screens?.hung();
      top.globalCompositeOperation = "lighter";
      for (const f of lights) {
        if (f.wait > 0) continue;
        const l = f.branch.line, seen = opened.has(f.id);
        const quiet = (open && open !== f.branch.sec ? 0.3 : 1);
        const a = Math.min(1, (seen ? 1 : 0.6) + 0.3 * f.glow) * quiet;
        const r = (seen ? 10 : 7) + 2.5 * f.glow;
        top.globalAlpha = a;
        top.drawImage(sprite(colorOf(l)), f.x - r, f.y - r, r * 2, r * 2);
        if (hung?.has(f.id)) { top.globalAlpha = 0.9; top.strokeStyle = env.rgba(colorOf(l), 1); top.lineWidth = 1; top.beginPath(); top.arc(f.x, f.y, 8, 0, Math.PI * 2); top.stroke(); }
        top.globalAlpha = Math.min(1, a * 1.3);
        top.fillStyle = env.ink(1);
        top.beginPath(); top.arc(f.x, f.y, seen ? 1.8 : 1.1, 0, Math.PI * 2); top.fill();
      }
      top.globalAlpha = 1;
      top.globalCompositeOperation = "source-over";

      // what a pointed-at tip is
      if (overBranch) {
        const st = stemOf(overBranch);
        ctx.font = "italic 13px Spectral, Times, serif";
        ctx.textAlign = st.ex > env.W - 180 ? "right" : "left";
        ctx.fillStyle = env.ink(0.85);
        ctx.fillText(overBranch.rec.title.toLowerCase(), st.ex + (ctx.textAlign === "left" ? 8 : -8), st.ey + 4);
        ctx.textAlign = "center";
      }
    },
  };
}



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
