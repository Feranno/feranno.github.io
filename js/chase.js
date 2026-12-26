// ================================================================
// CHASE: two figures on the sections view's trunk and forks.
//   the extinguisher  eats the brightest lights into his furnace belly,
//                     crossing forks with a winch hook either way
//   the keeper        relights each eaten light one level lower, and lifts a
//                     lit one to study it, putting it back one level higher
//                     (3 is its best); she ropes down and ladders either way
//                     but never flies, and plans around his greater reach
// One light per card, kept by the card's id. The world is plain JSON, so it
// can be saved in the browser and replayed after an absence. Pure: no page,
// no clock; the page (js/characters.js) steps it and draws it, and
// tests/chase.test.mjs runs it on the real content.
// ================================================================

import { trunkControls, through, pointAt, stemFor, N } from "./forks.js";

// The logical field the rules are measured in: 750 by 340 px, whatever the
// window. The page projects it onto the drawn lines by fork and position.
export const W = 750, H = 340;
export const SETTINGS = {
  keepSpeed: 90, mawSpeed: 130,                // px/s
  hook: 150, ladder: 100, rope: 170,           // reach in px; the rope only goes down
  ladders: 1, ropes: 1,                        // carried
  examine: 3,                                  // s she studies a light
  chase: 25,                                   // % of his decisions that hunt her (more while she studies)
  dark: 10,                                    // % of lights dark at once, at most
  stomach: 5, nap: 6,                          // meals before he rests, and for how long (s)
};
export const ACTS = { lift: 0.5, put: 0.5, relight: 0.9, eat: 0.9 };   // s each timed act lasts
export const LIVE_STEP = 0.05, AWAY_STEP = 0.25;   // s per step: on screen, and replaying an absence
export const MOST_AWAY = 6 * 3600;                 // s of absence replayed at most
export const VERSION = 1;

const DU = 0.01, U_END = 0.92, J = Math.round(U_END / DU);   // a node every 0.01 along each fork, to 0.92 (on screen)
const COLUMN = 4;                                  // a crossing between forks every 4 nodes
const BUNDLE = 14;                                 // forks closer than this (px) are one trunk: a figure steps across
const CATCH = 18;                                  // px between them that counts as a catch
const WALK = 0, STEP = 1, ROPE = 2, LADDER = 3, HOOK = 4;
export const KINDS = ["walk", "step", "rope", "ladder", "hook"];

// ---------------------------------------------------------------- geometry
// forks: [{ ids: [card id, …] }, …], one per section in order, each card in
// the order the drawing puts out its stems. Node k * (J + 1) + j is fork k at
// u = j * DU. Lights sit at the node nearest their stem.
export function geometry(forks, S = SETTINGS) {
  const K = forks.length, nodes = [], walk = [], gaps = [], lights = [];
  const at = (k, j) => k * (J + 1) + j;
  for (let k = 0; k < K; k++) {
    const pts = through(new Float32Array(N * 2), trunkControls(k, 0, W, H, K));
    for (let j = 0; j <= J; j++) {
      const [x, y] = pointAt(pts, j * DU);
      nodes.push({ k, j, u: j * DU, x, y });
      if (j) walk.push([at(k, j - 1), at(k, j), WALK]);
    }
  }
  const d = (a, b) => Math.hypot(nodes[a].x - nodes[b].x, nodes[a].y - nodes[b].y);
  for (let j = 0; j <= J; j++) for (let k = 0; k < K; k++) for (let k2 = k + 1; k2 < K; k2++) {
    const a = at(k, j), b = at(k2, j), dist = d(a, b);
    if (dist < BUNDLE) { if (k2 === k + 1) walk.push([a, b, STEP]); }
    else if (j % COLUMN === 0) gaps.push(nodes[a].y <= nodes[b].y ? { a, b, d: dist } : { a: b, b: a, d: dist });   // a is the upper one
  }
  forks.forEach((f, k) => f.ids.forEach((id, i) => {
    const { s, dir } = stemFor(i, f.ids.length, k);
    lights.push({ id, k, i, dir, node: at(k, Math.min(J, Math.round(s / DU))) });
  }));
  const mid = Math.floor((K - 1) / 2);
  const G = { S, K, J, nodes, walk, gaps, lights, home: at(mid, 0), mawHome: at(K - 1, J), adj: {} };
  G.sig = hash([VERSION, K, J, ...forks.map((f) => f.ids.join("\u0001"))].join("\u0002"));
  return G;
}
function hash(text) {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 0x01000193);
  return (h >>> 0).toString(36);
}

// Each figure's ways out of every node, packed: the ways out of node a are
// at first[a] … first[a + 1] - 1 of to (node), cost (s), type and gap (px).
function adjacency(G, who) {
  if (G.adj[who]) return G.adj[who];
  const { S, nodes } = G, sp = who === "maw" ? S.mawSpeed : S.keepSpeed, out = nodes.map(() => []);
  const add = (a, b, c, type, d) => out[a].push([b, c, type, d]);
  for (const [a, b, type] of G.walk) {
    const d = Math.hypot(nodes[a].x - nodes[b].x, nodes[a].y - nodes[b].y);
    add(a, b, d / sp, type, d); add(b, a, d / sp, type, d);
  }
  for (const g of G.gaps) {
    if (who === "maw") {
      if (g.d <= S.hook) { const c = 0.35 + g.d / (sp * 3); add(g.a, g.b, c, HOOK, g.d); add(g.b, g.a, c, HOOK, g.d); }
    } else {
      if (g.d <= S.rope) add(g.a, g.b, 0.7 + g.d / (sp * 1.2), ROPE, g.d);   // down only
      if (g.d <= S.ladder) { const c = 1.3 + g.d / (sp * 0.6); add(g.a, g.b, c, LADDER, g.d); add(g.b, g.a, c, LADDER, g.d); }
    }
  }
  const E = out.reduce((n, o) => n + o.length, 0), first = new Int32Array(nodes.length + 1);
  const to = new Int32Array(E), cost = new Float64Array(E), type = new Uint8Array(E), gap = new Float64Array(E);
  let e = 0;
  out.forEach((o, a) => { first[a] = e; for (const [b, c, t, d] of o) { to[e] = b; cost[e] = c; type[e] = t; gap[e] = d; e++; } });
  first[nodes.length] = e;
  const from = new Int32Array(E);
  for (let a = 0; a < nodes.length; a++) for (let i = first[a]; i < first[a + 1]; i++) from[i] = a;
  return (G.adj[who] = { first, to, cost, type, gap, from, heapKey: new Float64Array(E + 1), heapNode: new Int32Array(E + 1) });
}

// Every way a figure may take from one node to another: { a, b, type, d (px) }
export function ways(G, who) {
  const A = adjacency(G, who), out = [];
  for (let e = 0; e < A.to.length; e++) out.push({ a: A.from[e], b: A.to[e], type: A.type[e], d: A.gap[e] });
  return out;
}

// ---------------------------------------------------------------- world
const actor = (G, node) => ({ node, x: G.nodes[node].x, y: G.nodes[node].y, q: 0, lift: 0, face: 1, st: "think", t: 0, path: [], pi: 0, et: 0, rp: 0, rk: 0, belly: 0, hold: -1, tgt: "", began: false, wait: false });

export function make(G, seed) {
  return {
    v: VERSION, rs: (seed >>> 0) || 1, time: 0, uid: 0,
    lights: G.lights.map(() => ({ level: 0, state: "lit", held: false, at: -99 })),
    tools: [], keeper: actor(G, G.home), maw: actor(G, G.mawHome),
    stats: { eaten: 0, relit: 0, grown: 0, caught: 0 },
  };
}
const rand = (w) => { let a = (w.rs = (w.rs + 0x6D2B79F5) | 0); let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const toolsOut = (w, type) => w.tools.filter((t) => t.type === type).length;
const toolName = (type) => type === ROPE ? "ropes" : "ladders";

// Shortest times from src over the figure's ways, skipping tools all in use;
// prev[n] is the way that reaches node n first (-1 for none)
function dijkstra(G, w, who, src) {
  const A = adjacency(G, who), n = G.nodes.length, d = new Float64Array(n).fill(Infinity), prev = new Int32Array(n).fill(-1);
  const ropeFree = toolsOut(w, ROPE) < G.S.ropes, ladderFree = toolsOut(w, LADDER) < G.S.ladders;
  const { first, to, cost, type, heapKey: hk, heapNode: hn } = A;
  let size = 0;
  const push = (key, node) => {
    let i = size++;
    while (i > 0) { const p = (i - 1) >> 1; if (hk[p] <= key) break; hk[i] = hk[p]; hn[i] = hn[p]; i = p; }
    hk[i] = key; hn[i] = node;
  };
  d[src] = 0; push(0, src);
  while (size) {
    const du = hk[0], u = hn[0], key = hk[--size], node = hn[size];
    for (let i = 0; ;) {                                   // sift the last item down from the top
      const l = 2 * i + 1;
      if (l >= size) { hk[i] = key; hn[i] = node; break; }
      const m = l + 1 < size && hk[l + 1] < hk[l] ? l + 1 : l;
      if (hk[m] >= key) { hk[i] = key; hn[i] = node; break; }
      hk[i] = hk[m]; hn[i] = hn[m]; i = m;
    }
    if (du > d[u]) continue;
    for (let e = first[u]; e < first[u + 1]; e++) {
      const t = type[e];
      if ((t === ROPE && !ropeFree) || (t === LADDER && !ladderFree)) continue;
      const nd = du + cost[e], b = to[e];
      if (nd < d[b]) { d[b] = nd; prev[b] = e; push(nd, b); }
    }
  }
  return { d, prev, A };
}
const pathTo = (D, dst) => { const p = [], A = D.A; for (let e = D.prev[dst]; e >= 0; e = D.prev[A.from[e]]) p.unshift({ a: A.from[e], b: A.to[e], c: A.cost[e], type: A.type[e] }); return p; };
const go = (a, path) => { a.path = path; a.pi = 0; a.et = 0; a.began = false; a.st = path.length ? "walk" : "think"; };

// Where a figure is in the field: x, y, the progress q along its edge after
// any setup, and the hook's lift. The page projects the same q onto the drawn lines.
export const SETUP = { [ROPE]: 0.7, [LADDER]: 1.3, [HOOK]: 0.3 };
function place(G, a) {
  const n = G.nodes, e = a.st === "walk" ? a.path[a.pi] : null;
  if (!e) { a.x = n[a.node].x; a.y = n[a.node].y; a.q = 0; a.lift = 0; return; }
  const A = n[e.a], B = n[e.b], p = Math.min(1, a.et / e.c);
  let q = p, lift = 0;
  if (SETUP[e.type]) { const s = SETUP[e.type] / e.c; q = p < s ? 0 : (p - s) / (1 - s); }
  if (e.type === ROPE) q = q * q * (3 - 2 * q);
  if (e.type === HOOK) lift = Math.sin(Math.PI * q) * 28;
  a.x = A.x + (B.x - A.x) * q; a.y = A.y + (B.y - A.y) * q - lift; a.q = q; a.lift = lift;
  if (Math.abs(B.x - A.x) > 0.5) a.face = B.x > A.x ? 1 : -1;
}
// true once the path has been walked. A tool is taken when its crossing
// begins and handed back on arrival (the ladder a second later).
function walkStep(G, w, a, dt) {
  let left = dt;
  while (left > 0) {
    const e = a.path[a.pi];
    if (!e) return true;
    if (!a.began) {
      if (e.type === ROPE || e.type === LADDER) {
        if (toolsOut(w, e.type) >= G.S[toolName(e.type)]) { a.st = "think"; a.t = 0.4; a.wait = true; return false; }
        w.tools.push({ type: e.type, a: e.a, b: e.b, born: w.time, until: 1e9, id: ++w.uid });
      }
      a.began = true;
    }
    a.et += left;
    if (a.et < e.c) { left = 0; break; }
    left = a.et - e.c; a.et = 0; a.began = false; a.node = e.b; a.pi++;
    for (const t of w.tools) if (t.until === 1e9 && t.a === e.a && t.b === e.b && t.type === e.type) t.until = e.type === LADDER ? w.time + 1.0 : w.time;
    if ((a.tgt === "keeper" || (a === w.keeper && w.maw.tgt === "keeper")) && a.pi < a.path.length) break;
  }
  return a.pi >= a.path.length;
}

function thinkMaw(G, w) {
  const m = w.maw, k = w.keeper, S = G.S;
  const eatenN = w.lights.filter((l) => l.state === "eaten").length, cap = Math.max(1, Math.floor(w.lights.length * S.dark / 100));
  if (m.belly >= S.stomach) { m.st = "sleep"; m.t = S.nap; m.belly = 0; return; }
  if (eatenN >= cap) { m.st = "sleep"; m.t = 4; return; }
  const D = dijkstra(G, w, "maw", m.node);
  const chase = k.st !== "stun" && rand(w) < (S.chase / 100) * (k.st === "look" ? 2.5 : 1);
  if (chase && isFinite(D.d[k.node])) { m.tgt = "keeper"; m.rp = 0.8; go(m, pathTo(D, k.node)); return; }
  let best = -1, bs = -1e9;
  w.lights.forEach((l, i) => {
    const node = G.lights[i].node;
    if (l.state !== "lit" || l.held || !isFinite(D.d[node])) return;
    const s = (l.level + 1) - D.d[node] * 0.12 + rand(w) * 0.5;      // the brightest first, near ones sooner
    if (s > bs) { bs = s; best = i; }
  });
  if (best < 0) { m.st = "sleep"; m.t = 2; return; }
  m.tgt = "light:" + best; go(m, pathTo(D, G.lights[best].node));
  if (m.st !== "walk") arriveMaw(G, w);
}
function arriveMaw(G, w) {
  const m = w.maw;
  if (m.tgt.startsWith("light:")) {
    const i = +m.tgt.slice(6), l = w.lights[i];
    if (l.state === "lit" && !l.held && G.lights[i].node === m.node) { m.st = "eat"; m.t = ACTS.eat; return; }
  }
  m.st = "think"; m.t = 0.2;
}
function thinkKeeper(G, w) {
  const k = w.keeper, m = w.maw, S = G.S;
  const KD = dijkstra(G, w, "keeper", k.node), MD = dijkstra(G, w, "maw", m.node);
  let best = -1, bs = -1e9;
  w.lights.forEach((l, i) => {
    if (l.held || (l.state === "lit" && l.level >= 3)) return;
    const node = G.lights[i].node, tk = KD.d[node];
    if (!isFinite(tk)) return;
    const work = l.state === "eaten" ? ACTS.relight : ACTS.lift + S.examine + ACTS.put;
    let s = (l.state === "eaten" ? 5 : 3 + (3 - l.level) * 0.4) - tk * 0.3;   // dark sockets first, then unfinished growth, then nearness
    const lead = (m.st === "sleep" ? m.t + 3 : MD.d[node]) - (tk + work);      // would he get there before she is done?
    if (lead < 0) s -= 3 + -lead * 0.5;
    if (s > bs) { bs = s; best = i; }
  });
  const danger = m.tgt === "keeper" && MD.d[k.node] < 2.5;
  if (best < 0 || danger) {
    // slip away: to the node where she is furthest ahead of him
    let bn = -1, bl = -1e9;
    for (let n = 0; n < G.nodes.length; n++) {
      if (!isFinite(KD.d[n])) continue;
      const lead = Math.min(MD.d[n], 30) - KD.d[n];
      if (lead > bl) { bl = lead; bn = n; }
    }
    k.tgt = "hide";
    if (bn >= 0 && bn !== k.node) go(k, pathTo(KD, bn)); else { k.st = "think"; k.t = 0.6; }
    return;
  }
  k.tgt = "light:" + best; go(k, pathTo(KD, G.lights[best].node));
  if (k.st !== "walk") arriveKeeper(G, w);
}
function arriveKeeper(G, w) {
  const k = w.keeper;
  if (k.tgt.startsWith("light:")) {
    const i = +k.tgt.slice(6), l = w.lights[i];
    if (G.lights[i].node === k.node && !l.held) {
      if (l.state === "eaten") { k.st = "relight"; k.t = ACTS.relight; k.hold = i; return; }
      if (l.state === "lit" && l.level < 3) { k.st = "lift"; k.t = ACTS.lift; k.hold = i; l.held = true; return; }
    }
  }
  k.st = "think"; k.t = 0.3;
}
// He catches her: a light she held goes back unchanged, any tool she had
// reserved is released, and she starts again at the trunk after 3 s.
function caught(G, w) {
  const k = w.keeper, m = w.maw;
  if (k.hold >= 0) { w.lights[k.hold].held = false; k.hold = -1; }
  w.tools = w.tools.filter((t) => t.until !== 1e9);
  Object.assign(k, { st: "stun", t: 3, node: G.home, path: [], pi: 0, et: 0, began: false });
  Object.assign(m, { st: "gloat", t: 0.8, path: [], pi: 0, et: 0, began: false });
  w.stats.caught++;
}

function stepActor(G, w, a, dt, who) {
  if (a.st === "walk") {
    // replan only between crossings, never halfway across one
    a.rp -= dt;
    if (!a.began && who === "maw" && a.tgt === "keeper" && a.rp <= 0) { a.t = 0; thinkMaw(G, w); }
    else if (!a.began && who === "keeper" && w.maw.tgt === "keeper") { a.rk -= dt; if (a.rk <= 0) { a.rk = 0.8; thinkKeeper(G, w); } }
    if (a.st === "walk" && walkStep(G, w, a, dt)) { who === "maw" ? arriveMaw(G, w) : arriveKeeper(G, w); }
  } else {
    a.t -= dt;
    if (a.t <= 0) finishTimed(G, w, a, who);
  }
  place(G, a);
}
function finishTimed(G, w, a, who) {
  const S = G.S;
  a.wait = false;
  if (who === "maw") {
    if (a.st === "eat") {
      const l = w.lights[+a.tgt.slice(6)];
      if (l.state === "lit" && !l.held) { l.state = "eaten"; l.at = w.time; a.belly++; w.stats.eaten++; }
      a.st = "think"; a.t = 0.3;
    } else { a.st = "think"; a.t = 0; thinkMaw(G, w); }
    return;
  }
  if (a.st === "relight") {
    const l = w.lights[a.hold];
    l.state = "lit"; l.level = Math.max(0, l.level - 1); l.at = w.time; a.hold = -1; w.stats.relit++;
    a.st = "think"; a.t = 0.3;
  } else if (a.st === "lift") { a.st = "look"; a.t = S.examine; }
  else if (a.st === "look") { a.st = "put"; a.t = ACTS.put; }
  else if (a.st === "put") {
    const l = w.lights[a.hold];
    l.held = false; l.level = Math.min(3, l.level + 1); l.at = w.time; a.hold = -1; w.stats.grown++;
    a.st = "think"; a.t = 0.3;
  } else { a.st = "think"; a.t = 0; thinkKeeper(G, w); }
}

export function step(G, w, dt) {
  w.time += dt;
  w.tools = w.tools.filter((t) => t.until > w.time);
  stepActor(G, w, w.maw, dt, "maw");
  stepActor(G, w, w.keeper, dt, "keeper");
  const m = w.maw, k = w.keeper;
  if (k.st !== "stun" && m.st !== "sleep" && m.st !== "eat" && Math.hypot(m.x - k.x, m.y - k.y) < CATCH && (m.tgt === "keeper" || k.st === "look")) caught(G, w);
}
// Run seconds of world time in steps of dt; returns the steps taken
export function run(G, w, seconds, dt) {
  const n = Math.floor(seconds / dt + 1e-9);
  for (let i = 0; i < n; i++) step(G, w, dt);
  return n;
}

// ---------------------------------------------------------------- saving
// One checkpoint per browser: wall is the clock time (ms) the world's time
// stands for. Lights are kept by card id, so a card's growth stays with that
// card when the sections or their cards change; the figures and tools are
// kept only while every fork and card is as it was.
export function save(G, w, wall) {
  const lights = {};
  G.lights.forEach((l, i) => { lights[l.id] = [w.lights[i].level, w.lights[i].state, w.lights[i].at]; });
  return { v: VERSION, sig: G.sig, wall, rs: w.rs, time: w.time, uid: w.uid, lights, tools: w.tools, keeper: w.keeper, maw: w.maw, stats: w.stats };
}
const num = (x) => typeof x === "number" && isFinite(x);
const fits = (G, a) => a && typeof a === "object" && Number.isInteger(a.node) && a.node >= 0 && a.node < G.nodes.length && Array.isArray(a.path) && typeof a.st === "string" && typeof a.tgt === "string"
  && a.path.every((e) => e && Number.isInteger(e.a) && Number.isInteger(e.b) && e.a >= 0 && e.b >= 0 && e.a < G.nodes.length && e.b < G.nodes.length && num(e.c) && KINDS[e.type])
  && (!a.tgt.startsWith("light:") || +a.tgt.slice(6) < G.lights.length) && Number.isInteger(a.hold) && a.hold < G.lights.length;
// The world a checkpoint holds, or null if it is not one of ours
export function restore(G, saved) {
  if (!saved || typeof saved !== "object" || saved.v !== VERSION || !num(saved.time) || saved.time < 0 || !num(saved.wall)) return null;
  const w = make(G, saved.rs);
  w.time = saved.time;
  G.lights.forEach((l, i) => {
    const kept = saved.lights?.[l.id];
    if (!Array.isArray(kept)) return;
    const [level, state, at] = kept;
    if ([0, 1, 2, 3].includes(level) && (state === "lit" || state === "eaten")) Object.assign(w.lights[i], { level, state, at: num(at) ? at : -99 });
  });
  if (saved.stats && typeof saved.stats === "object") for (const key of Object.keys(w.stats)) if (num(saved.stats[key])) w.stats[key] = saved.stats[key];
  if (saved.sig === G.sig && fits(G, saved.keeper) && fits(G, saved.maw) && Array.isArray(saved.tools)) {
    w.keeper = { ...actor(G, saved.keeper.node), ...saved.keeper };
    w.maw = { ...actor(G, saved.maw.node), ...saved.maw };
    w.tools = saved.tools.filter((t) => t && (t.type === ROPE || t.type === LADDER) && num(t.until));
    w.uid = num(saved.uid) ? saved.uid : 0;
    const k = w.keeper;
    if (k.hold >= 0 && ["lift", "look", "put"].includes(k.st)) w.lights[k.hold].held = true;
  }
  return w;
}
