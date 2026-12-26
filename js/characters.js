// ================================================================
// CHARACTERS: the chase (js/chase.js) on the sections view's trunk and
// forks, drawn with the two cutout figures (js/rig.js) on a canvas of their
// own, laid over js/environment.js's.
//   The world runs on the wall clock, one per browser, saved here every 5 s
//   and when the page is hidden; a return replays the time away, 6 h at most,
//   a few milliseconds per frame so the page stays responsive.
//   Lights change while the visitor is here; the figures only come out once
//   js/stillness.js says the page has been still (20 s), and any input sends
//   them away within half a second. While the keeper studies a light, a small
//   window beside her shows that card's own picture.
//   With reduced motion the figures are stills, redrawn every 2.4 s.
// Styles: css/style.css, ".chase-window" and ".chase-figures".
// ================================================================

import * as C from "./chase.js";
import { pointAt } from "./forks.js";
import { rig, ease } from "./rig.js";
import { thumbOf } from "./panel.js";

const KEY = "fork-chase";
const SAVE_EVERY = 5;                             // s
const STILL_EVERY = 2.4;                          // s between stills with reduced motion
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const WALK = C.KINDS.indexOf("walk"), ROPE = C.KINDS.indexOf("rope"), HOOK = C.KINDS.indexOf("hook");

const read = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };
const write = (saved) => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch {} };

// The card's picture for the window: its image, poster or first gallery picture
const pictureOf = (item) => item?.image ?? item?.poster ?? item?.gallery?.[0]?.src ?? null;

// One window for the page: a frame that never takes the pointer
let frame = null;
function windowEl() {
  if (frame) return frame;
  frame = document.createElement("div");
  frame.className = "chase-window";
  frame.setAttribute("aria-hidden", "true");
  frame.hidden = true;
  const img = document.createElement("img");
  img.alt = "";
  img.decoding = "async";
  frame.append(img);
  document.body.append(frame);
  return frame;
}

// One canvas for the figures, above the stillness line: they only come out
// while it shows, and it sits on the trunk's split, where they walk most
let layer = null;
function layerEl() {
  if (layer) return layer;
  layer = document.createElement("canvas");
  layer.className = "chase-figures";
  layer.setAttribute("aria-hidden", "true");
  layer.hidden = true;
  document.body.append(layer);
  return layer;
}

// view: { lines: [{ k, pts, recs }], lightAt(id) → [x, y] | null, colorOf(line) }
export function initCharacters(env, view) {
  const canvas = layerEl(), front = canvas.getContext("2d");
  let fitted = "";
  function fit() {                                // to the size js/environment.js gives its canvases
    const size = env.W + "x" + env.H + "@" + env.dpr;
    if (size !== fitted) {
      fitted = size;
      canvas.width = env.W * env.dpr; canvas.height = env.H * env.dpr;
      canvas.style.width = env.W + "px"; canvas.style.height = env.H + "px";
    }
    front.setTransform(env.dpr, 0, 0, env.dpr, 0, 0);
    front.clearRect(0, 0, env.W, env.H);
  }
  const G = C.geometry(view.lines.map((l) => ({ ids: l.recs.map((r) => r.id) })));
  const recOf = new Map(view.lines.flatMap((l) => l.recs.map((r) => [r.id, r])));
  const indexOf = new Map(G.lights.map((l, i) => [l.id, i]));
  const win = windowEl(), img = win.firstChild;

  // ---- the world, and the clock time its time stands for
  let w = null, wall = 0, savedWall = 0;
  function adopt(saved) {
    const kept = C.restore(G, saved);
    if (!kept) return false;
    w = kept; wall = saved.wall; savedWall = saved.wall;
    return true;
  }
  if (!adopt(read())) { w = C.make(G, Math.floor(Math.random() * 2 ** 31)); wall = Date.now(); }
  function save() {
    if (catching) return;                         // the replay's result is saved when it lands
    savedWall = wall;
    write(C.save(G, w, wall));
  }

  // ---- catching up: on a copy, so the page shows the world as it was until it lands
  let catching = null;
  function owed() {
    const now = Date.now();
    if (now < wall) wall = now;                   // the clock went back: no time owed
    if (now - wall > C.MOST_AWAY * 1000) wall = now - C.MOST_AWAY * 1000;
    return (now - wall) / 1000;
  }
  function startCatchUp(seconds) {
    catching = { w: structuredClone(w), left: Math.floor(seconds / C.AWAY_STEP + 1e-9), wall };
  }
  function catchUp() {
    const until = performance.now() + 6;
    while (catching.left > 0 && performance.now() < until) {
      const n = Math.min(catching.left, 40);
      C.run(G, catching.w, n * C.AWAY_STEP, C.AWAY_STEP);
      catching.left -= n; catching.wall += n * C.AWAY_STEP * 1000;
    }
    if (catching.left > 0) return;
    w = catching.w; wall = catching.wall; catching = null;
    save();
  }

  // ---- shown or not: the page has been still (js/stillness.js), and fades
  let still = false, alpha = 0, stillTimer = 0, picture = -1, sinceSave = 0, lastFrame = 0;
  let frozen = null;                              // reduced motion: the still being shown
  const onStill = () => { still = true; };
  const onWake = () => { still = false; closeWindow(); if (REDUCED) alpha = 0; };
  const onVisible = () => {
    if (document.hidden) { save(); return; }
    const saved = read();                         // another tab may have run the world on since
    if (saved && saved.wall > savedWall && saved.wall > wall) { catching = null; adopt(saved); }
  };
  addEventListener("stillness-on", onStill);
  addEventListener("stillness-off", onWake);
  document.addEventListener("visibilitychange", onVisible);
  addEventListener("pagehide", save);

  function closeWindow() {
    win.hidden = true;
    if (picture >= 0) { img.removeAttribute("src"); img.onerror = null; picture = -1; }
  }
  // From her lift (so the picture has loaded by the time she studies it) to
  // her putting the light back, only the picture of the light in her hands is loaded.
  function openWindow(i, x, y, color, shown) {
    if (picture !== i) {
      picture = i;
      const src = pictureOf(recOf.get(G.lights[i].id)?.item);
      img.onerror = null;
      if (src) {
        const small = thumbOf(src);
        img.onerror = () => { img.onerror = null; if (small !== src) img.src = src; };   // no small copy: the original
        img.src = small;
      } else img.removeAttribute("src");          // no picture: the frame alone, tinted
    }
    win.hidden = !shown;
    if (!shown) return;
    win.style.setProperty("--light", color);
    const r = win.getBoundingClientRect(), wide = r.width || 100, tall = r.height || 76;
    win.style.left = Math.max(4, Math.min(innerWidth - wide - 4, x + 14)) + "px";
    win.style.top = Math.max(4, Math.min(innerHeight - tall - 4, y - tall - 18)) + "px";
  }

  // ---- projecting the field onto the drawn lines
  const lineOf = (k) => view.lines[k].pts;
  const nodeAt = (n) => { const node = G.nodes[n]; return pointAt(lineOf(node.k), node.u); };
  function placeOf(a, snap) {
    const e = a.st === "walk" ? a.path[a.pi] : null;
    if (!e || snap) { const [x, y] = nodeAt(a.node); return [x, y]; }
    const A = G.nodes[e.a], B = G.nodes[e.b];
    if (e.type === WALK) { const [x, y] = pointAt(lineOf(A.k), A.u + (B.u - A.u) * a.q); return [x, y]; }
    const [ax, ay] = nodeAt(e.a), [bx, by] = nodeAt(e.b);
    return [ax + (bx - ax) * a.q, ay + (by - ay) * a.q - a.lift * env.H / C.H];
  }
  const scale = () => Math.max(0.3, Math.min(0.6, 0.5 * env.H / Math.max(1, G.K - 1) / 170));

  // the figure: its act and progress, as the chase has it
  function actOf(a) {
    const e = a.st === "walk" ? a.path[a.pi] : null;
    if (e) {
      const act = e.type === HOOK ? "hook" : e.type === ROPE ? "rope" : e.type === WALK || C.KINDS[e.type] === "step" ? "walk" : "ladder";
      const setup = C.SETUP[e.type];
      return { act: setup && act !== "hook" && a.et < setup ? "brace" : act, p: Math.max(0, Math.min(1, a.et / e.c)), e };
    }
    const d = a.st === "look" ? C.SETTINGS.examine : C.ACTS[a.st];
    return { act: a.st, p: d ? Math.max(0, Math.min(1, 1 - a.t / d)) : 0, e: null };
  }

  // a light carried between its stem and a figure
  function carried(i, from, to, q, rad) {
    const x = from[0] + (to[0] - from[0]) * q, y = from[1] + (to[1] - from[1]) * q - Math.sin(q * Math.PI) * 4;
    const color = view.colorOf(view.lines[G.lights[i].k]);
    front.save();
    front.shadowColor = color; front.shadowBlur = 9;
    front.fillStyle = color;
    front.beginPath(); front.arc(x, y, rad + 1, 0, Math.PI * 2); front.fill();
    front.shadowBlur = 0;
    front.fillStyle = "#fff6d3";
    front.beginPath(); front.arc(x, y, rad * 0.58, 0, Math.PI * 2); front.fill();
    front.restore();
  }

  function figure(snap, who, tm) {
    const a = snap[who], [x, y] = placeOf(a, REDUCED), sc = scale(), { act, p, e } = actOf(a);
    const speed = who === "maw" ? C.SETTINGS.mawSpeed : C.SETTINGS.keepSpeed, stride = who === "maw" ? 72 : 60;
    const freq = act === "walk" ? speed * (env.W / C.W) / (sc * stride) : 0;
    const pins = rig(front, who, x, y, sc, a.face, act, tm, p, a.belly, freq);
    const k = sc / 0.48;                          // the gear was drawn for figures at 0.48
    if (e && a.began && e.type === ROPE && !REDUCED) {
      const [ax, ay] = nodeAt(e.a);
      front.strokeStyle = "#9e794a"; front.lineWidth = 1.2;
      front.beginPath(); front.moveTo(ax, ay); front.lineTo(...pins.grip); front.lineTo(x - 3 * k * a.face, y - 19 * k); front.stroke();
    }
    if (e && e.type === HOOK && !REDUCED) {
      const [bx, by] = nodeAt(e.b), q = Math.max(0, Math.min(1, a.et / 0.24));
      front.strokeStyle = "#756b64"; front.lineWidth = 1.25;
      front.beginPath(); front.moveTo(...pins.barrel); front.lineTo(pins.barrel[0] + (bx - pins.barrel[0]) * q, pins.barrel[1] + (by - pins.barrel[1]) * q); front.stroke();
    }
    if (who === "maw" && act === "eat") {
      const i = +a.tgt.slice(6), from = view.lightAt(G.lights[i]?.id);
      if (from && !snap.lights[i].held) carried(i, from, pins.port, ease(p), 3.4);
    } else if (who === "keeper" && a.hold >= 0) {
      const from = view.lightAt(G.lights[a.hold].id);
      const q = act === "put" ? 1 - ease(p) : act === "look" ? 1 : ease(p);
      if (from) carried(a.hold, from, pins.lens, q, 3);
    }
    return { x, y, pins };
  }
  function tool(t) {
    const [ax, ay] = nodeAt(t.a), [bx, by] = nodeAt(t.b), k = scale() / 0.48;
    front.strokeStyle = "#8a5a2b";
    if (t.type === ROPE) {
      front.lineWidth = 1.8;
      front.beginPath(); front.moveTo(ax, ay); front.quadraticCurveTo(ax + 10 * k, (ay + by) / 2, bx, by); front.stroke();
      return;
    }
    front.lineWidth = 2;
    const len = Math.hypot(bx - ax, by - ay), nx = len ? -(by - ay) / len * 3 * k : 3 * k, ny = len ? (bx - ax) / len * 3 * k : 0;
    for (const o of [-1, 1]) { front.beginPath(); front.moveTo(ax + nx * o, ay + ny * o); front.lineTo(bx + nx * o, by + ny * o); front.stroke(); }
    front.lineWidth = 1.4;
    for (let s = 8 * k; s < len; s += 9 * k) {
      const f = s / len, cx = ax + (bx - ax) * f, cy = ay + (by - ay) * f;
      front.beginPath(); front.moveTo(cx - nx, cy - ny); front.lineTo(cx + nx, cy + ny); front.stroke();
    }
  }

  // ---- what each light is now, for js/environment.js to draw it
  // { level, eaten, pulse (0…1 just after it changed), away (with a figure, drawn there) }
  function light(id) {
    const i = indexOf.get(id);
    if (i === undefined) return null;
    const l = w.lights[i], snap = frozen ?? w, out = alpha > 0.45;
    const m = snap.maw, eating = out && m.st === "eat" && m.tgt === "light:" + i && m.t < 0.82;
    return {
      level: l.level, eaten: l.state === "eaten",
      pulse: REDUCED ? 0 : Math.max(0, 1 - (w.time - l.at) / 1.6),
      away: out && (snap.lights[i].held || eating),
    };
  }

  return {
    light,
    debug: () => ({ w, wall, alpha, still, catching: !!catching, picture, frozen, G }),   // for checking from the console
    // Timers here run on real time: the page's own dt is capped per frame and
    // slowed under reduced motion, which would stretch the 2.4 s stills.
    step() {
      const now = performance.now(), dt = lastFrame ? Math.min(0.25, (now - lastFrame) / 1000) : 0;
      lastFrame = now;
      if (document.hidden) return;
      if (catching) catchUp();
      else {
        const due = owed();
        if (due > 2) startCatchUp(due);
        else for (let n = 0; n < 10 && owed() >= C.LIVE_STEP; n++) { C.step(G, w, C.LIVE_STEP); wall += C.LIVE_STEP * 1000; }
      }
      sinceSave += dt;
      if (sinceSave >= SAVE_EVERY) { sinceSave = 0; save(); }
      const want = still && !catching ? 1 : 0;
      if (REDUCED) alpha = want;
      else alpha = want ? Math.min(1, alpha + dt / 0.8) : Math.max(0, alpha - dt / 0.3);   // out within half a second
      if (REDUCED && alpha) {
        stillTimer -= dt;
        if (!frozen || stillTimer <= 0) { stillTimer = STILL_EVERY; frozen = structuredClone({ keeper: w.keeper, maw: w.maw, tools: w.tools, lights: w.lights, tm: 0 }); }
      } else frozen = null;
    },
    // the figures and their gear, over the lights
    draw(t) {
      if (alpha <= 0.015) { canvas.hidden = true; if (!win.hidden) closeWindow(); return; }
      const snap = frozen ?? w, tm = frozen ? frozen.tm : t;
      fit();
      canvas.hidden = false;
      front.save();
      front.globalCompositeOperation = "source-over";
      front.globalAlpha = alpha;
      front.lineCap = "round"; front.lineJoin = "round";
      for (const tl of snap.tools) tool(tl);
      figure(snap, "maw", tm);
      const keeper = figure(snap, "keeper", tm);
      front.restore();
      const k = snap.keeper;
      if (still && alpha > 0.45 && k.hold >= 0 && (k.st === "lift" || k.st === "look")) {
        openWindow(k.hold, keeper.pins.lens[0], keeper.pins.lens[1], view.colorOf(view.lines[G.lights[k.hold].k]), k.st === "look");
      } else if (!win.hidden || picture >= 0) closeWindow();
    },
    end() {
      save();
      closeWindow();
      canvas.hidden = true;
      removeEventListener("stillness-on", onStill);
      removeEventListener("stillness-off", onWake);
      document.removeEventListener("visibilitychange", onVisible);
      removeEventListener("pagehide", save);
    },
  };
}
