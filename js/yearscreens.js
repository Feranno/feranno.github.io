// ================================================================
// YEAR SCREENS: a year tab in Links pops up to six of that year's videos on the left of the
// reading page. They are the wall's screens (js/screens.js: same embeds, same look in css/style.css):
// drag a bar to move, the corner to resize, screens never overlap. Press a screen to enlarge
// it on the left; ⤢, Esc or another press on it sends it back. Not shown on a phone (no room left).
// ================================================================
import { isVideo } from "./lists.js";
import { REFUSED } from "./refused.js";
import { embedOf, send } from "./screens.js";

const MAX = 6, GAP = 8, MIN_W = 140, MIN_H = 90, TOP = 150, M = 24;
let root = null, shots = [], sound = -1, edge = () => 0, watch = null;

const room = () => Math.max(0, edge() - M * 2);
const fit = (r, w) => { const W = Math.min(r.w, w), H = Math.min(r.h, innerHeight - TOP - 20); return { x: Math.max(M, Math.min(M + w - W, r.x)), y: Math.max(8, Math.min(innerHeight - 8 - H, r.y)), w: W, h: H }; };
const hits = (a, b) => a.x < b.x + b.w + GAP && b.x < a.x + a.w + GAP && a.y < b.y + b.h + GAP && b.y < a.y + a.h + GAP;

export function closeYearScreens() {
  watch?.disconnect(); watch = null;
  root?.remove(); root = null; shots = []; sound = -1;
}

// recs: the year's records, newest first; block: the Links block (the screens hide while it is off screen); leftEdge: () → x where the text column starts
export function openYearScreens(recs, { block, leftEdge, color }) {
  closeYearScreens();
  edge = leftEdge;
  if (innerWidth < 760 || matchMedia("(hover: none)").matches || room() < 240) return;
  const picks = recs.filter((r) => isVideo(r) && !REFUSED.has(r.url) && embedOf(r.url)).slice(0, MAX);
  if (!picks.length) return;
  root = document.createElement("div");
  root.className = "yui-screens ys-year";
  root.style.setProperty("--c", color);
  document.body.append(root);
  const w = room(), cols = w >= 480 ? 2 : 1, cw = (w - GAP * (cols - 1)) / cols, ch = Math.min(cw * 0.5625, (innerHeight - TOP - 20 - GAP * 2) / Math.ceil(picks.length / cols));
  const cwFit = ch / 0.5625;
  shots = picks.map((rec, i) => {
    const el = document.createElement("div");
    el.className = "yui-screen";
    el.dataset.shape = "video";
    el.innerHTML = `<div class="ys-bar"><span></span><button type="button" class="ys-snd" aria-label="screen: sound" aria-pressed="false">♪</button><button type="button" class="ys-big" aria-label="screen: enlarge on the left" aria-pressed="false">⤢</button><button type="button" class="ys-x" aria-label="screen: close">×</button></div><div class="ys-body"></div><div class="ys-cover" aria-hidden="true"></div><div class="ys-grip"></div>`;
    const f = document.createElement("iframe");
    f.src = embedOf(rec.url).src; f.title = rec.title; f.loading = "lazy"; f.allow = "autoplay; encrypted-media";
    el.querySelector(".ys-body").append(f);
    const s = { i, el, rec, frame: f, big: false, user: null, rect: { x: M + (i % cols) * (cwFit + GAP), y: TOP + Math.floor(i / cols) * (ch + GAP), w: cwFit, h: ch } };
    el.addEventListener("pointerdown", (e) => e.stopPropagation());
    el.querySelector(".ys-x").onclick = () => { s.el.remove(); shots = shots.filter((o) => o !== s); if (sound === i) sound = -1; if (!shots.length) closeYearScreens(); };
    el.querySelector(".ys-big").onclick = () => enlarge(s.big ? null : s);
    el.querySelector(".ys-cover").onclick = () => enlarge(s);
    el.querySelector(".ys-snd").onclick = () => { sound = sound === i ? -1 : i; for (const o of shots) { const on = o.i === sound; o.el.querySelector(".ys-snd").setAttribute("aria-pressed", String(on)); send(o.frame, "yt", [on ? "unMute" : "mute"], {}); if (on) send(o.frame, "yt", ["setVolume", [100]], {}); } };
    gesture(s, el.querySelector(".ys-bar"), "move");
    gesture(s, el.querySelector(".ys-grip"), "size");
    root.append(el); apply(s);
    return s;
  });
  watch = new IntersectionObserver(([e]) => { if (root) root.hidden = !e.isIntersecting; });
  watch.observe(block);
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
