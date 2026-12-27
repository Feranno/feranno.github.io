// ================================================================
// YEAR SCREENS: a year tab in Links pops up to six of that year's videos on the left of the
// reading page. They are the wall's screens (js/screens.js: same embeds, same look in css/style.css):
// drag a bar to move, the corner to resize, screens never overlap. Press a screen to enlarge
// it on the left; ⤢, Esc or another press on it sends it back. Pressing a video row of Things I like fills a box
// too (loadYearScreen). Not shown on a phone (no room left): the wall's screens take the row there.
// ================================================================
import { isVideo } from "./lists.js";
import { REFUSED } from "./refused.js";
import { embedOf, send } from "./screens.js";

const MAX = 6, GAP = 8, MIN_W = 140, MIN_H = 90, TOP = 150, M = 24;
let root = null, shots = [], sound = -1, edge = () => 0, watch = null, stamp = 0, host = null;

const room = () => Math.max(0, edge() - M * 2);
const fit = (r, w) => { const W = Math.min(r.w, w), H = Math.min(r.h, innerHeight - TOP - 20); return { x: Math.max(M, Math.min(M + w - W, r.x)), y: Math.max(8, Math.min(innerHeight - 8 - H, r.y)), w: W, h: H }; };
const hits = (a, b) => a.x < b.x + b.w + GAP && b.x < a.x + a.w + GAP && a.y < b.y + b.h + GAP && b.y < a.y + a.h + GAP;
// the six slots are laid out for six whatever the year holds, so a link opened later has its place
function slotRect(i) {
  const w = room(), cols = w >= 480 ? 2 : 1, cw = (w - GAP * (cols - 1)) / cols;
  const ch = Math.min(cw * 0.5625, (innerHeight - TOP - 20 - GAP * 2) / Math.ceil(MAX / cols)), fw = ch / 0.5625;
  return { x: M + (i % cols) * (fw + GAP), y: TOP + Math.floor(i / cols) * (ch + GAP), w: fw, h: ch };
}
const canShow = () => innerWidth >= 760 && !matchMedia("(hover: none)").matches && room() >= 240;

export function closeYearScreens() {
  watch?.disconnect(); watch = null;
  root?.remove(); root = null; shots = []; sound = -1;
}

// recs: the year's records, newest first; block: the Links block (the screens hide while it is off screen); leftEdge: () → x where the text column starts
export function openYearScreens(recs, opts) {
  closeYearScreens();
  host = opts;
  edge = opts.leftEdge;
  if (!canShow()) return;
  const picks = recs.filter((r) => isVideo(r) && !REFUSED.has(r.url) && embedOf(r.url)).slice(0, MAX);
  if (!picks.length) return;
  ensureRoot();
  picks.forEach((rec, i) => make(i, rec));
}

// A Things I like row was pressed: it fills a left box, opening the boxes if the year did not.
// A box with sound or an enlarged one is never replaced; else the oldest box is, so a press always shows its link.
// false when this page has no room for boxes (a phone): the wall's screens take the link then.
export function loadYearScreen(rec, opts) {
  host = opts ?? host;
  if (!host) return false;
  edge = host.leftEdge;
  if (!root && !canShow()) return false;
  ensureRoot();
  const on = shots.find((o) => o.rec.url === rec.url);
  if (on) { on.since = ++stamp; return true; }
  const used = new Set(shots.map((o) => o.i));
  const free = Array.from({ length: MAX }, (_, i) => i).find((i) => !used.has(i) && !shots.some((o) => hits(slotRect(i), o.rect)));
  if (free !== undefined) { make(free, rec); return true; }
  const loose = shots.filter((o) => o.i !== sound && !o.big);
  const s = loose.reduce((a, b) => (b.since < a.since ? b : a));
  fill(s, rec);
  return true;
}

function ensureRoot() {
  if (root) return;
  root = document.createElement("div");
  root.className = "yui-screens ys-year";
  root.style.setProperty("--c", host.color);
  document.body.append(root);
  watch = new IntersectionObserver(([e]) => { if (root) root.hidden = !e.isIntersecting; });
  watch.observe(host.block);
}

function make(i, rec) {
  const el = document.createElement("div");
  el.className = "yui-screen";
  el.innerHTML = `<div class="ys-bar"><span></span><button type="button" class="ys-snd" aria-label="screen: sound" aria-pressed="false">♪</button><button type="button" class="ys-big" aria-label="screen: enlarge on the left" aria-pressed="false">⤢</button><button type="button" class="ys-x" aria-label="screen: close">×</button></div><div class="ys-body"></div><div class="ys-cover" aria-hidden="true"></div><div class="ys-grip"></div>`;
  const s = { i, el, rec, frame: null, kind: null, since: 0, big: false, user: null, rect: slotRect(i) };
  el.addEventListener("pointerdown", (e) => e.stopPropagation());
  el.querySelector(".ys-x").onclick = () => { s.el.remove(); shots = shots.filter((o) => o !== s); if (sound === i) sound = -1; if (!shots.length) closeYearScreens(); };
  el.querySelector(".ys-big").onclick = () => enlarge(s.big ? null : s);
  el.querySelector(".ys-cover").onclick = () => enlarge(s);
  el.querySelector(".ys-snd").onclick = () => {
    sound = sound === i ? -1 : i;
    for (const o of shots) {
      const on = o.i === sound;
      o.el.querySelector(".ys-snd").setAttribute("aria-pressed", String(on));
      if (o.kind) { send(o.frame, o.kind, [on ? "unMute" : "mute"], { method: "setVolume", value: on ? 1 : 0 }); if (on) send(o.frame, o.kind, ["setVolume", [100]], { method: "setVolume", value: 1 }); }
    }
  };
  gesture(s, el.querySelector(".ys-bar"), "move");
  gesture(s, el.querySelector(".ys-grip"), "size");
  shots.push(s);
  root.append(el);
  fill(s, rec);
  apply(s);
}

// what a box holds: a video plays muted; a video whose owner switched embedding off shows its title card with a way out
function fill(s, rec) {
  const body = s.el.querySelector(".ys-body"), snd = s.el.querySelector(".ys-snd"), cover = s.el.querySelector(".ys-cover");
  body.textContent = ""; s.frame = null; s.kind = null; s.rec = rec; s.since = ++stamp;
  snd.setAttribute("aria-pressed", "false");
  const embed = REFUSED.has(rec.url) ? null : embedOf(rec.url);
  if (embed) {
    const f = document.createElement("iframe");
    f.src = embed.src; f.title = rec.title; f.allow = "autoplay; encrypted-media"; f.setAttribute("allowfullscreen", "");
    body.append(f); s.frame = f; s.kind = embed.kind;
    s.el.dataset.shape = "video"; snd.hidden = false; cover.hidden = false;
    if (embed.kind === "yt") f.addEventListener("load", () => { try { f.contentWindow.postMessage(JSON.stringify({ event: "listening", id: s.i }), "https://www.youtube-nocookie.com"); } catch { /* not ready */ } });
    return;
  }
  s.el.dataset.shape = "page"; snd.hidden = true; cover.hidden = true;
  const bits = [rec.by, String(rec.published ?? rec.date ?? "").slice(0, 4)].filter(Boolean);
  const c = document.createElement("div"); c.className = "ys-card";
  const t = document.createElement("p"); t.className = "t"; t.textContent = rec.title;
  const b = document.createElement("p"); b.className = "b"; b.textContent = bits.join(" · ");
  const go = document.createElement("button"); go.type = "button"; go.className = "go"; go.textContent = "↗"; go.setAttribute("aria-label", "screen: open in a new tab");
  go.onclick = () => window.open(rec.url, "_blank", "noopener");
  c.append(t, b, go); body.append(c);
}

function apply(s) { const r = s.big ? bigRect() : s.rect, st = s.el.style; st.left = r.x + "px"; st.top = r.y + "px"; st.width = r.w + "px"; st.height = r.h + "px"; }
// the enlarged screen fills the left space, 16:9
function bigRect() { const w = Math.min(room(), (innerHeight - TOP - 20) / 0.5625); return { x: M, y: TOP, w, h: w * 0.5625 }; }
function enlarge(s) {
  for (const o of shots) { o.big = o === s; o.el.classList.toggle("big", o.big); o.el.querySelector(".ys-big").setAttribute("aria-pressed", String(o.big)); apply(o); }
}
addEventListener("keydown", (e) => { if (e.key === "Escape" && shots.some((o) => o.big)) enlarge(null); });
addEventListener("resize", () => { for (const s of shots) { s.rect = fit(s.rect, room()); apply(s); } });

function gesture(s, handle, mode) {
  handle.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || e.target.closest("button") || s.big) return;
    e.preventDefault(); e.stopPropagation();
    handle.setPointerCapture(e.pointerId);
    const start = { ...s.rect }, px = e.clientX, py = e.clientY;
    s.el.classList.add("moving"); root.classList.add("dragging");
    const move = (ev) => {
      const dx = ev.clientX - px, dy = ev.clientY - py, w = room();
      const want = mode === "move" ? fit({ ...start, x: start.x + dx, y: start.y + dy }, w) : fit({ ...start, w: Math.max(MIN_W, start.w + dx), h: Math.max(MIN_H, start.h + dy) }, w);
      const tries = mode === "move" ? [want, { ...want, x: s.rect.x }, { ...want, y: s.rect.y }] : [want, { ...want, w: s.rect.w }, { ...want, h: s.rect.h }];
      const ok = tries.find((r) => !shots.some((o) => o !== s && hits(r, o.rect)));
      if (ok) { s.rect = ok; apply(s); }
    };
    const end = () => { handle.removeEventListener("pointermove", move); handle.removeEventListener("pointerup", end); handle.removeEventListener("pointercancel", end); s.el.classList.remove("moving"); root.classList.remove("dragging"); };
    handle.addEventListener("pointermove", move); handle.addEventListener("pointerup", end); handle.addEventListener("pointercancel", end);
  });
}
