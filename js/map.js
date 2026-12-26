// ================================================================
// MAP: "map" in the look picker (js/looks.js) shows the site as a living map.
// Every section is a hub, its cards are nodes around it, and threads join
// them. Drag to pan, scroll or +/− to zoom, hover to light a node's threads,
// press a node to open its card. Zoomed out you see the sections, closer the
// cards, closest the card faces.
//
// Threads, chosen in the map's own bar: mycelium (default), world lines, cell wire.
// Colors: the page's palette (js/theme.js), so the look picker's colors apply.
// Words: all of them come from js/content.js (titles, captions, lines of the
// about page); nothing is written here.
//
// A list of the same sections and cards sits beside the canvas for keyboards
// and screen readers: it is always in the page, hidden until it takes focus
// or the "list" button shows it.
//   arrows pan · + − zoom · Esc closes the card · Tab reaches the list
// Like the plain index, the map pauses the 3D scene and takes over the page
// (body.mapmode). Styles: css/style.css, "Map".
// ================================================================

import { SECTIONS } from "./content.js";
import { openItem, openSection, goHome } from "./panel.js";
import { REDUCED_MOTION, REMEMBERED, remember } from "./config.js";
import { onThemeChange, sectionColor } from "./theme.js";
import { openingLook } from "./looks.js";
import { state } from "./state.js";

const el = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) if (v != null) e.setAttribute(k, v);
  e.append(...kids.filter((k) => k != null && k !== false));
  return e;
};

const THREADS = [["myc", "mycelium"], ["wl", "world lines"], ["wire", "cell wire"]];
// Where each section's hub sits on the map (world units), by section name. A
// section not listed goes on a ring around them.
const HUBS = { about: [0, 0], projects: [-560, -250], books: [560, -280], photos: [-520, 330], anime: [-20, -720], thoughts: [430, 300] };
const DENSE = 12;       // a section with more cards than this spreads them in a spiral and shows faces only when zoomed in

// content.js text: a string, or a list of strings, { text, href } links and { mark } words
const plain = (t) => t == null ? "" : !Array.isArray(t) ? String(t) : t.map((p) => typeof p === "string" ? (p === "\n" ? " " : p) : (p.text ?? p.mark ?? "")).join("");

// ---- the graph, from content.js ----
function buildGraph() {
  const nodes = [], edges = [], hubs = [];
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  SECTIONS.forEach((section, i) => {
    const at = HUBS[section.name] ?? [Math.cos(i * 1.3) * 760, Math.sin(i * 1.3) * 760];
    const hub = { id: section.name, section, kind: "section", title: section.label ?? section.name, x: at[0], y: at[1], r: 26, hub: true, links: [], color: () => sectionColor(section, SECTIONS) };
    nodes.push(hub); hubs.push(hub);
    // cards: items, and for pages of written text (about, thoughts) each block of text
    const cards = [];
    for (const item of section.items ?? []) {
      cards.push({ title: item.title ?? item.caption ?? "untitled", meta: [item.subtitle, section.tabs ? item.tab : null].filter(Boolean).join(" · "), item, href: item.noteHref, openable: !!(item.image || item.note || item.video) });
    }
    for (const b of section.body ?? []) {
      if (!b.text && !b.lead) continue;
      const text = [b.lead, plain(b.text)].filter(Boolean).join(" ");
      cards.push({ title: text, text, meta: "", openable: true, section });
    }
    const n = cards.length, dense = n > DENSE;
    const out = Math.atan2(hub.y, hub.x || 0.01);
    cards.forEach((c, k) => {
      let ang, rad;
      if (dense) { ang = k * 2.39996; rad = 80 + 30 * Math.sqrt(k); }
      else if (section.name === "about") { ang = -Math.PI / 2 + k * 0.62; rad = 120; }
      else { ang = out + (k - (n - 1) / 2) * 0.62 + (rnd() - 0.5) * 0.12; rad = 105 + (k % 3) * 38 + Math.sqrt(n) * 12; }
      const node = { id: `${section.name}:${k}`, section, kind: "card", ...c, x: hub.x + Math.cos(ang) * rad, y: hub.y + Math.sin(ang) * rad, r: 7, ph: rnd() * 6.28, dense, links: [], color: hub.color };
      nodes.push(node);
      edges.push([hub, node, 1]);
    });
  });
  // the spine: About to every other section
  const about = hubs.find((h) => h.id === "about") ?? hubs[0];
  for (const h of hubs) if (h !== about) edges.push([about, h, 2]);
  for (const [a, b] of edges) { a.links.push(b); b.links.push(a); }
  for (const n of nodes) { n.bx = n.x; n.by = n.y; }
  return { nodes, edges, hubs };
}

export function initMap(scene) {
  const { nodes, edges, hubs } = buildGraph();
  const root = el("section", { id: "map", "aria-label": "Map of the site", hidden: "" });
  const cv = el("canvas", { "aria-hidden": "true" });
  const bar = el("div", { class: "m-bar" });
  const threadGroup = el("div", { class: "m-grp", role: "group", "aria-label": "threads" });
  const zoomGroup = el("div", { class: "m-grp", role: "group", "aria-label": "zoom" });
  const listBtn = el("button", { type: "button", "aria-pressed": "false", "aria-controls": "map-list" }, "list");
  const read = el("p", { class: "m-read", "aria-hidden": "true" });
  const tip = el("div", { class: "m-tip", "aria-hidden": "true" });
  const card = el("div", { class: "m-card", role: "dialog", "aria-label": "Card", "aria-hidden": "true", inert: "" });   // closed: out of the tab order and out of the reading order
  // (not a <nav>: css/style.css hides every nav, the side menu)
  const list = el("div", { class: "m-list", id: "map-list", role: "navigation", "aria-label": "The map as a list" });
  root.append(cv, bar, tip, read, card, list);
  document.body.append(root);

  let thread = THREADS.some(([k]) => k === REMEMBERED.mapThreads) ? REMEMBERED.mapThreads : "myc";
  const threadButtons = THREADS.map(([k, label]) => {
    const b = el("button", { type: "button", "aria-pressed": String(k === thread) }, label);
    b.addEventListener("click", () => { thread = k; grow = REDUCED_MOTION ? 1 : 0; remember({ mapThreads: k }); threadButtons.forEach((o) => o.setAttribute("aria-pressed", String(o === b))); });
    threadGroup.append(b);
    return b;
  });
  const zoomBtn = (label, name, fn) => { const b = el("button", { type: "button", "aria-label": name }, label); b.addEventListener("click", fn); zoomGroup.append(b); };
  zoomBtn("−", "zoom out", () => zoomBy(1 / 1.5));
  zoomBtn("fit", "fit the whole map", () => fit());
  zoomBtn("+", "zoom in", () => zoomBy(1.5));
  bar.append(threadGroup, zoomGroup, el("div", { class: "m-grp" }, listBtn));
  listBtn.addEventListener("click", () => { const on = !list.classList.contains("on"); list.classList.toggle("on", on); listBtn.setAttribute("aria-pressed", String(on)); });

  // ---- the list mirror: sections, each with its cards ----
  const listButtons = new Map();
  const ul = el("ul");
  for (const hub of hubs) {
    const li = el("li");
    const hb = el("button", { type: "button", class: "m-list-hub" }, hub.title);
    hb.addEventListener("click", () => select(hub, hb));
    listButtons.set(hub, hb);
    const sub = el("ul");
    for (const n of hub.links.filter((m) => m.kind === "card")) {
      const b = el("button", { type: "button" }, n.title);
      b.addEventListener("click", () => select(n, b));
      listButtons.set(n, b);
      sub.append(el("li", {}, b));
    }
    li.append(hb, sub);
    ul.append(li);
  }
  list.append(ul);

  // ---- colors, read from the page so every palette works ----
  const ctx = cv.getContext("2d");
  let C = {}, fonts = {};
  const norm = (c) => { ctx.fillStyle = "#000"; ctx.fillStyle = c; return ctx.fillStyle; };
  const rgba = (h, a) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
  function readColors() {
    const css = getComputedStyle(document.documentElement);
    const v = (name) => norm(css.getPropertyValue(name).trim() || "#888");
    C = { bg: v("--bg"), ink: v("--text"), mut: v("--muted"), line: v("--line") };
    const f = (name) => css.getPropertyValue(name).trim();
    fonts = { body: f("--font-body") || "sans-serif", display: f("--font-display") || "serif" };
  }
  const dark = () => { const n = parseInt(C.bg.slice(1), 16); return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 < 128; };
  const hubColor = (n) => norm(n.color());
  onThemeChange(readColors);

  // ---- view ----
  let W = 0, H = 0, dpr = 1, s = 0.5, vx = 0, vy = 0, grow = 1, hover = null, sel = null, fly = null, raf = 0, t0 = 0, on = false;
  const bounds = () => { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const n of nodes) { x0 = Math.min(x0, n.bx); x1 = Math.max(x1, n.bx); y0 = Math.min(y0, n.by); y1 = Math.max(y1, n.by); } return { x0, x1, y0, y1 }; };
  const B = bounds();
  const fitScale = () => Math.min(W / (B.x1 - B.x0 + 340), (H - 110) / (B.y1 - B.y0 + 380));
  const home = () => ({ s: fitScale(), x: (B.x0 + B.x1) / 2, y: (B.y0 + B.y1) / 2 + 20 });
  function fit() { const h = home(); fly = { ...h, t: 0, s0: s, x0: vx, y0: vy }; }
  function size() {
    const r = cv.getBoundingClientRect();
    if (!r.width) return;
    const first = !W;
    W = r.width; H = r.height; dpr = devicePixelRatio || 1;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (first) { const h = home(); s = h.s; vx = h.x; vy = h.y; }
  }
  new ResizeObserver(size).observe(cv);
  const sx = (x) => (x - vx) * s + W / 2, sy = (y) => (y - vy) * s + H / 2, wx = (x) => (x - W / 2) / s + vx, wy = (y) => (y - H / 2) / s + vy;
  const MAXZ = 3.2;
  const clampZ = (z) => Math.max(fitScale() * 0.8, Math.min(MAXZ, z));
  function zoomBy(k) { fly = { s: clampZ(s * k), x: vx, y: vy, t: 0, s0: s, x0: vx, y0: vy }; }

  // ---- threads: one path per edge, shaped by the chosen style ----
  const hsh = (a, b) => { let h = 0; for (const c of a + b) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); };
  const noise = (a, b) => Math.sin(a * 1.7 + b) * 0.6 + Math.sin(a * 3.3 + b * 1.9) * 0.4;
  function paths(e, T) {
    const [a, b] = e, sd = hsh(a.id, b.id) % 97, dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, out = [];
    if (thread === "myc") {
      const main = [];
      for (let i = 0; i <= 22; i++) { const u = i / 22, w = Math.sin(u * Math.PI) * L * 0.09 * (noise(u * 4 + sd, T * 0.25) + 0.2); main.push([a.x + dx * u + nx * w, a.y + dy * u + ny * w]); }
      out.push(main);
      if (!b.dense) for (const k of [1, 2]) {   // (a crowded section keeps one thread per card)
        const [bx, by] = main[k === 1 ? 7 : 14], dir = k === 1 ? 1 : -1, q = [];
        for (let i = 0; i <= 8; i++) { const u = i / 8; q.push([bx + nx * dir * u * L * 0.12 + (dx / L) * u * L * 0.05 + noise(u * 5, sd + k + T * 0.3) * 8, by + ny * dir * u * L * 0.12 + (dy / L) * u * L * 0.05 + noise(u * 5, k + T * 0.3) * 8]); }
        out.push(q);
      }
    } else if (thread === "wl") {
      const n = 3;
      for (let k = 0; k < n; k++) {
        const off = (k - (n - 1) / 2) * L * 0.07 + Math.sin(T * 0.4 + sd) * L * 0.02, p = [];
        for (let i = 0; i <= 24; i++) { const u = i / 24, w = Math.sin(u * Math.PI) * (L * 0.2 + off * 1.6); p.push([a.x + dx * u + nx * w, a.y + dy * u + ny * w]); }
        out.push(p);
      }
    } else {
      // cell wire: right-angled routes that snap to the page's 40-unit cells, with rounded corners
      const g = 40, sn = (v) => Math.round(v / g) * g, ax = sn(a.x), ay = sn(a.y), bx = sn(b.x), by = sn(b.y);
      const c = Math.min(30, Math.abs(bx - ax), Math.abs(by - ay)) * 0.7, hf = sd % 2, sgx = Math.sign(bx - ax), sgy = Math.sign(by - ay);
      const p = [[a.x, a.y], [ax, ay]];
      if (hf) { const mx = sn((ax + bx) / 2); p.push([mx - sgx * c, ay], [mx, ay + sgy * c], [mx, by - sgy * c], [mx + sgx * c, by]); }
      else { const my = sn((ay + by) / 2); p.push([ax, my - sgy * c], [ax + sgx * c, my], [bx - sgx * c, my], [bx, my + sgy * c]); }
      p.push([bx, by], [b.x, b.y]);
      out.push(p);
    }
    return out;
  }
  const at = (p, u) => { const f = u * (p.length - 1), i = Math.min(p.length - 2, Math.floor(f)), r = f - i; return [p[i][0] + (p[i + 1][0] - p[i][0]) * r, p[i][1] + (p[i + 1][1] - p[i][1]) * r]; };

  const lit = (n) => (!hover && !sel) || [hover, sel].some((m) => m && (m === n || m.links.includes(n)));
  // zoom thresholds: sections only, then cards, then card faces (a dense section's faces wait until there is room)
  const showCards = () => s >= 0.5;
  const faceZoom = (n) => (n.dense ? 2.2 : 1.05);

  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (!W) { size(); return; }
    const T = REDUCED_MOTION ? 0 : (now - t0) / 1000;
    if (fly) {
      fly.t = Math.min(1, fly.t + (REDUCED_MOTION ? 1 : 0.035));
      const k = fly.t < 0.5 ? 2 * fly.t * fly.t : 1 - Math.pow(-2 * fly.t + 2, 2) / 2;
      s = fly.s0 + (fly.s - fly.s0) * k; vx = fly.x0 + (fly.x - fly.x0) * k; vy = fly.y0 + (fly.y - fly.y0) * k;
      if (fly.t >= 1) fly = null;
    }
    if (grow < 1) grow = Math.min(1, grow + (REDUCED_MOTION ? 1 : 0.018));
    const d = REDUCED_MOTION ? 0 : 1;
    for (const n of nodes) {
      n.x = n.bx + (n.hub ? Math.sin(T * 0.3 + n.bx) * 7 : Math.sin(T * 0.5 + n.ph) * 5) * d;
      n.y = n.by + (n.hub ? Math.cos(T * 0.27 + n.by) * 7 : Math.cos(T * 0.45 + n.ph) * 5) * d;
    }
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
    const light = !dark();
    // the page's cell grid, 40-unit tiles
    const g = 40 * s;
    if (g > 7) {
      ctx.strokeStyle = light ? "rgba(0,0,0,.045)" : "rgba(255,255,255,.045)"; ctx.lineWidth = 1; ctx.beginPath();
      for (let x = ((sx(0) % g) + g) % g; x < W; x += g) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
      for (let y = ((sy(0) % g) + g) % g; y < H; y += g) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
      ctx.stroke();
    }
    // threads
    for (const e of edges) {
      const [a, b, kind] = e;
      const focus = [hover, sel].some((m) => m && (m === a || m === b));
      const dim = (hover || sel) && !focus;
      if (kind === 1 && !showCards() && !focus) continue;
      const col = hubColor(a);
      paths(e, T).forEach((p, k) => {
        const lim = Math.max(2, Math.floor(p.length * grow));
        ctx.beginPath(); ctx.moveTo(sx(p[0][0]), sy(p[0][1]));
        for (let i = 1; i < lim; i++) ctx.lineTo(sx(p[i][0]), sy(p[i][1]));
        ctx.globalAlpha = dim ? 0.1 : focus ? 0.9 : k ? 0.28 : 0.5;
        ctx.strokeStyle = col; ctx.lineWidth = (kind === 2 ? 1.8 : 1.1) * (focus ? 1.6 : 1) * Math.min(1.3, Math.max(0.7, s * 1.2));
        ctx.stroke();
        ctx.globalAlpha = 1;
        if (thread === "wire" && k === 0) { const m = p[Math.floor(p.length / 2)]; ctx.globalAlpha = dim ? 0.1 : 0.7; ctx.fillStyle = col; ctx.fillRect(sx(m[0]) - 2.5, sy(m[1]) - 2.5, 5, 5); ctx.globalAlpha = 1; }
        if (thread === "myc" && k > 0 && !dim) { const q = p[p.length - 1]; ctx.beginPath(); ctx.arc(sx(q[0]), sy(q[1]), Math.max(1.5, 2.4 * s), 0, 6.3); ctx.globalAlpha = 0.7; ctx.fillStyle = col; ctx.fill(); ctx.globalAlpha = 1; }
        // a light travelling along each main thread
        if (k === 0 && !dim && !REDUCED_MOTION) {
          const [px, py] = at(p, (T * 0.12 + (hsh(a.id, b.id) % 50) / 50) % 1);
          ctx.beginPath(); ctx.arc(sx(px), sy(py), Math.max(1.6, 2.6 * s) * (focus ? 1.5 : 1), 0, 6.3);
          ctx.globalAlpha = focus ? 0.95 : 0.45; ctx.fillStyle = C.ink; ctx.fill(); ctx.globalAlpha = 1;
        }
      });
    }
    // nodes
    ctx.textAlign = "center";
    for (const n of nodes) {
      const dim = (hover || sel) && !lit(n), X = sx(n.x), Y = sy(n.y);
      if (X < -120 || X > W + 120 || Y < -80 || Y > H + 80) continue;
      if (!n.hub && !showCards()) continue;
      ctx.globalAlpha = dim ? 0.22 : 1;
      const col = hubColor(n);
      if (n.hub) {
        const rr = n.r * Math.max(0.8, Math.min(2.2, s * 1.5)) * (n === hover || n === sel ? 1.12 : 1);
        for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(X, Y, rr * (1 - i * 0.22), 0, 6.3); ctx.fillStyle = i % 2 ? C.bg : col; ctx.fill(); }
        ctx.beginPath(); ctx.arc(X, Y, rr, 0, 6.3); ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.font = `400 ${Math.max(15, Math.min(30, 22 * s * 1.6))}px ${fonts.display}`; ctx.fillStyle = C.ink;
        ctx.fillText(n.title, X, Y + rr + Math.max(16, 22 * s * 1.2));
      } else if (s > faceZoom(n)) {
        ctx.font = `500 ${Math.min(13, 11 * s)}px ${fonts.body}`;
        const room = n.dense ? 46 * s * 0.95 : 210, tw = Math.min(room, ctx.measureText(n.title).width + 20), h = 30 * Math.min(1.1, s * 0.8);
        let label = n.title;
        while (label.length > 1 && ctx.measureText(label).width > tw - 12) label = label.slice(0, -2).trimEnd() + "…";   // read from the start, not centered and cut at both ends
        ctx.fillStyle = C.bg; ctx.strokeStyle = n === sel ? C.ink : col; ctx.lineWidth = n === sel ? 2 : 1.2;
        ctx.beginPath(); ctx.roundRect(X - tw / 2, Y - h / 2, tw, h, 6); ctx.fill(); ctx.stroke();
        ctx.fillStyle = C.ink; ctx.save(); ctx.beginPath(); ctx.rect(X - tw / 2 + 4, Y - h, tw - 8, 2 * h); ctx.clip(); ctx.fillText(label, X, Y + 4); ctx.restore();
      } else {
        const rr = n.r * Math.max(0.8, Math.min(1.6, s * 1.4)) * (n === hover || n === sel ? 1.4 : 1);
        ctx.beginPath(); ctx.arc(X, Y, rr, 0, 6.3); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.stroke();
        if (!n.dense && s > 0.5) { ctx.font = `500 10.5px ${fonts.body}`; ctx.fillStyle = C.mut; ctx.fillText(n.title.length > 20 ? n.title.slice(0, 19) + "…" : n.title, X, Y + rr + 13); }
      }
      ctx.globalAlpha = 1;
    }
    read.textContent = `${THREADS.find(([k]) => k === thread)[1]} · zoom ${(s / fitScale()).toFixed(1)}× · ${!showCards() ? "sections" : s <= 1.05 ? "cards" : "card faces"}`;
  }

  // ---- pointer: drag to pan, wheel to zoom, hover lights threads, press opens a card ----
  const pick = (mx, my) => {
    let best = null, bd = 1e9;
    for (const n of nodes) {
      if (!n.hub && !showCards()) continue;
      const reach = n.hub ? n.r * Math.max(0.8, Math.min(2.2, s * 1.5)) : s > faceZoom(n) ? (n.dense ? 22 * s : 60) : 12;
      const d = Math.hypot(sx(n.x) - mx, sy(n.y) - my);
      if (d < reach + 4 && d < bd) { best = n; bd = d; }
    }
    return best;
  };
  let drag = null;
  cv.addEventListener("pointerdown", (e) => { if (!e.isPrimary) return; cv.setPointerCapture(e.pointerId); drag = { x: e.clientX, y: e.clientY, vx, vy, moved: false }; fly = null; });
  cv.addEventListener("pointermove", (e) => {
    if (!e.isPrimary) return;
    const r = cv.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top;
    if (drag) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (Math.hypot(dx, dy) > 4) drag.moved = true;
      if (drag.moved) { vx = drag.vx - dx / s; vy = drag.vy - dy / s; cv.classList.add("drag"); tip.style.opacity = 0; return; }
    }
    hover = pick(mx, my);
    cv.classList.toggle("hot", !!hover);
    if (hover) { tip.textContent = hover.title; tip.style.left = mx + "px"; tip.style.top = my + "px"; tip.style.opacity = 1; } else tip.style.opacity = 0;
  });
  cv.addEventListener("pointerup", (e) => {
    if (!e.isPrimary) return;
    const was = drag; drag = null; cv.classList.remove("drag");
    if (was && !was.moved) { const r = cv.getBoundingClientRect(); select(pick(e.clientX - r.left, e.clientY - r.top)); }
  });
  cv.addEventListener("pointerleave", () => { hover = null; tip.style.opacity = 0; });
  cv.addEventListener("wheel", (e) => {
    e.preventDefault();
    const r = cv.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top, ox = wx(mx), oy = wy(my);
    fly = null; s = clampZ(s * Math.exp(-e.deltaY * 0.0015)); vx = ox - (mx - W / 2) / s; vy = oy - (my - H / 2) / s;
  }, { passive: false });

  // ---- the card of the selected node ----
  card.append(el("button", { type: "button", class: "m-x", "aria-label": "close the card" }, "×"), el("p", { class: "m-k" }), el("h3"), el("p", { class: "m-by" }), el("div", { class: "m-body" }), el("div", { class: "m-act" }), el("div", { class: "m-near" }));
  const q = (sel_) => card.querySelector(sel_);
  q(".m-x").addEventListener("click", () => select(null));
  // `from`: the list entry that chose it. Focus goes to the card's first action and comes back to that entry (or the map) when it closes.
  let opener = null;
  function select(n, from) {
    const inCard = card.contains(document.activeElement);
    if (from) opener = from;
    sel = n;
    for (const [m, b] of listButtons) b.toggleAttribute("aria-current", m === n);
    if (!n) {
      if (inCard || document.activeElement === document.body) (opener?.isConnected ? opener : cv).focus({ preventScroll: true });
      opener = null;
      card.classList.remove("on"); card.inert = true; card.setAttribute("aria-hidden", "true");
      return;
    }
    q(".m-k").textContent = n.hub ? "section" : n.section.label ?? n.section.name;
    q("h3").textContent = n.text ? (n.section.label ?? n.section.name) : n.title;
    q(".m-by").textContent = n.meta ?? "";
    q(".m-body").textContent = n.text ?? "";
    const act = q(".m-act"); act.textContent = "";
    // opens what the site already opens: a section's page, a card's detail view, or the page a card links to
    if (n.hub || n.text) { const b = el("button", { type: "button" }, "open " + (n.section.label ?? n.section.name)); b.addEventListener("click", () => openSection(n.section)); act.append(b); }
    else if (n.href) act.append(el("a", { href: n.href }, "open"));
    else if (n.openable) { const b = el("button", { type: "button" }, "open"); b.addEventListener("click", () => openItem(n.item)); act.append(b); }
    const near = q(".m-near"); near.textContent = "";
    n.links.slice(0, 8).forEach((m) => {
      const b = el("button", { type: "button" }, (m.hub ? "→ " : "") + (m.title.length > 22 ? m.title.slice(0, 21) + "…" : m.title));
      b.addEventListener("click", () => { select(m); });
      near.append(b);
    });
    card.classList.add("on"); card.inert = false; card.removeAttribute("aria-hidden");
    if (from || inCard) (card.querySelector(".m-act button, .m-act a") ?? q(".m-x")).focus({ preventScroll: true });
    const z = n.hub ? 0.75 : n.dense ? 2.4 : 1.3;
    fly = { s: clampZ(Math.max(s, z)), x: n.bx + (n.hub ? 0 : 60 / Math.max(s, z)), y: n.by, t: 0, s0: s, x0: vx, y0: vy };
  }

  // a section opened over the map takes the whole page: the map's controls leave the tab order and the reading order
  const mainEl = document.querySelector("main");
  if (mainEl) new MutationObserver(() => { root.inert = !mainEl.hidden; }).observe(mainEl, { attributes: true, attributeFilter: ["hidden"] });

  // keys on the map: arrows pan, + − zoom, Esc closes the card (the list and card buttons keep their own keys)
  root.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest("button, a, input")) { if (e.key === "Escape" && sel) { select(null); e.preventDefault(); } return; }
    const d = 60 / s;
    if (e.key === "ArrowLeft") vx -= d; else if (e.key === "ArrowRight") vx += d;
    else if (e.key === "ArrowUp") vy -= d; else if (e.key === "ArrowDown") vy += d;
    else if (e.key === "+" || e.key === "=") zoomBy(1.5); else if (e.key === "-") zoomBy(1 / 1.5);
    else if (e.key === "Escape") select(null);
    else return;
    e.preventDefault();
  });
  cv.tabIndex = 0;
  cv.setAttribute("role", "application");
  cv.setAttribute("aria-label", "Map of the site. Arrow keys pan, plus and minus zoom. The same cards are in the list after it.");
  cv.removeAttribute("aria-hidden");

  // ---- entering and leaving ----
  let before = "dust";
  function enter() {
    if (on) return;
    on = true;
    document.body.classList.add("mapmode");
    root.hidden = false;
    if (state.current) goHome();
    scene?.setPaused?.(true);
    readColors();
    size();
    t0 = performance.now();
    grow = REDUCED_MOTION ? 1 : 0;
    raf = requestAnimationFrame(frame);
  }
  function leave() {
    if (!on) return;
    on = false;
    cancelAnimationFrame(raf);
    select(null);
    document.body.classList.remove("mapmode");
    root.hidden = true;
    scene?.setShape?.(before === "boring" ? "wire" : before);
    scene?.setPaused?.(false);
  }
  addEventListener("map-on", (e) => { before = e.detail ?? before; enter(); });
  addEventListener("map-off", leave);
  if (openingLook().map) { before = scene?.shape?.() ?? before; enter(); }
  return { enter, leave, on: () => on };
}
