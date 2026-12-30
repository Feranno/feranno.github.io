// ================================================================
// YEAR SCREENS: a year tab in Links pops up to six of that year's videos on the left of the
// reading page. They are the wall's screens (js/screens.js: same embeds, same look in css/style.css):
// drag a bar to move, the corner to resize, screens never overlap. A box cannot be enlarged: pressing
// a box turns its sound on (one box has sound at a time). Pressing a video row of Things I like fills a box
// too (loadYearScreen). Not shown on a phone or a narrow window (no room left): panel.js opens the video in a new tab there, or the docked screen takes it in the arcs view (js/environment.js) and in the year shapes (js/yearshapes.js).
// ================================================================
import { isVideo } from "./lists.js";
import { REFUSED } from "./refused.js";
import { embedOf, send, listen, openAt, playerSound } from "./screens.js";

const MAX = 6, GAP = 8, MIN_W = 140, MIN_H = 90, TOP = 150, M = 24;
let root = null, shots = [], sound = -1, lastSound = -1, queue = [], offset = 0, edge = () => 0, watch = null, stamp = 0, host = null;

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

export const yearScreensOpen = () => shots.length > 0;

export function closeYearScreens() {
  watch?.disconnect(); watch = null;
  root?.remove(); root = null; shots = []; sound = -1; lastSound = -1; queue = []; offset = 0;
}

// recs: the year's records, newest first; block: the Links block (the screens hide while it is off screen); leftEdge: () → x where the text column starts
export function openYearScreens(recs, opts) {
  closeYearScreens();
  host = opts;
  edge = opts.leftEdge;
  if (!canShow()) return;
  queue = recs.filter((r) => isVideo(r) && !REFUSED.has(r.url) && embedOf(r.url));
  const picks = queue.slice(0, MAX);
  if (!picks.length) return;
  ensureRoot();
  picks.forEach((rec, i) => make(i, rec));
  paintMore();
}

// the next six of the year's list replace the boxes; no button when none remain
function nextSix() {
  if (offset + MAX >= queue.length) return;
  offset += MAX;
  const picks = queue.slice(offset, offset + MAX);
  for (const o of shots) o.el.remove();
  shots = []; sound = -1; lastSound = -1;
  picks.forEach((rec, i) => make(i, rec));
  paintMore();
}
function paintMore() { const b = root?.querySelector(".ys-more"); if (b) b.hidden = offset + MAX >= queue.length; }

// A Things I like row was pressed: it fills a left box, opening the boxes if the year did not.
// The box with sound is never replaced; else the oldest box is, so a press always shows its link.
// A video already in a box only glows that box (the wall's rule for a light already on a screen).
// false when this page has no room for boxes (a phone, a narrow window): the caller opens the link elsewhere.
export function loadYearScreen(rec, opts) {
  host = opts ?? host;
  if (!host) return false;
  edge = host.leftEdge;
  if (!root && !canShow()) return false;
  ensureRoot();
  const on = shots.find((o) => o.rec.url === rec.url);
  if (on) { on.since = ++stamp; on.el.classList.add("aim"); setTimeout(() => on.el.classList.remove("aim"), 900); return true; }
  const used = new Set(shots.map((o) => o.i));
  const slots = Array.from({ length: MAX }, (_, i) => i).filter((i) => !used.has(i));
  const free = slots.find((i) => !shots.some((o) => hits(slotRect(i), o.rect)));
  if (free !== undefined) { make(free, rec); return true; }
  const loose = shots.filter((o) => o.i !== sound);
  // only the box with sound is left and moved boxes cover every empty slot: the first empty slot takes it anyway
  if (!loose.length) { make(slots[0], rec); return true; }
  fill(loose.reduce((a, b) => (b.since < a.since ? b : a)), rec);
  return true;
}

// one box at a time has sound
function setSound(i) {
  sound = i;
  if (i >= 0) { lastSound = -1; dispatchEvent(new CustomEvent("sound-claim", { detail: "links" })); }   // the music and the wall's box go quiet
  for (const o of shots) {
    const on = o.i === sound;
    o.el.querySelector(".ys-snd").setAttribute("aria-pressed", String(on));
    if (o.kind) { send(o.frame, o.kind, [on ? "unMute" : "mute"], { method: "setVolume", value: on ? 1 : 0 }); if (on) send(o.frame, o.kind, ["setVolume", [100]], { method: "setVolume", value: 1 }); }
  }
}

function ensureRoot() {
  if (root) return;
  root = document.createElement("div");
  root.className = "yui-screens ys-year";
  root.style.setProperty("--c", host.color);
  document.body.append(root);
  const bar = document.createElement("div");
  bar.className = "ys-all";
  bar.innerHTML = `<button type="button" class="ys-closeall" aria-label="close all" title="close all">✕</button><button type="button" class="ys-more" aria-label="next six" title="next six" hidden>»</button>`;
  bar.querySelector(".ys-closeall").onclick = closeYearScreens;
  bar.querySelector(".ys-more").onclick = nextSix;
  root.append(bar);
  watch = new IntersectionObserver(([e]) => { if (root) root.hidden = !e.isIntersecting; });
  watch.observe(host.block);
}

function make(i, rec) {
  const el = document.createElement("div");
  el.className = "yui-screen";
  el.innerHTML = `<div class="ys-bar"><span></span><button type="button" class="ys-snd" aria-label="screen: sound" title="Sound on / off" aria-pressed="false"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path class="ys-waves" d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/><path class="ys-muted" d="M15 9l6 6M21 9l-6 6"/></svg></button><button type="button" class="ys-out" aria-label="screen: open in a new tab" title="Open in a new tab"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 5h6v6M19 5l-8 8M17 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h4"/></svg></button><button type="button" class="ys-x" aria-label="screen: close" title="Close"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="ys-body"></div><div class="ys-cover" aria-hidden="true"></div><div class="ys-grip"></div>`;
  const s = { i, el, rec, frame: null, kind: null, since: 0, user: null, rect: slotRect(i) };
  el.addEventListener("pointerdown", (e) => e.stopPropagation());
  el.querySelector(".ys-x").onclick = () => { s.el.remove(); shots = shots.filter((o) => o !== s); if (sound === i) sound = -1; if (!shots.length) closeYearScreens(); };
  el.querySelector(".ys-out").onclick = () => openAt(s.rec, s.frame);
  el.querySelector(".ys-cover").onclick = () => setSound(s.i);
  el.querySelector(".ys-snd").onclick = () => setSound(sound === i ? -1 : i);
  gesture(s, el.querySelector(".ys-bar"), "move");
  gesture(s, el.querySelector(".ys-grip"), "size");
  shots.push(s);
  root.append(el);
  fill(s, rec);
  apply(s);
}

// what a box holds: a video plays muted; a video whose owner switched embedding off shows its title card with a way out
function fill(s, rec) {
  const body = s.el.querySelector(".ys-body"), snd = s.el.querySelector(".ys-snd"), cover = s.el.querySelector(".ys-cover"), out = s.el.querySelector(".ys-out");
  body.textContent = ""; s.frame = null; s.kind = null; s.rec = rec; s.since = ++stamp;
  snd.setAttribute("aria-pressed", "false");
  const embed = REFUSED.has(rec.url) ? null : embedOf(rec.url);
  if (embed) {
    const f = document.createElement("iframe");
    f.src = embed.src; f.title = rec.title; f.allow = "autoplay; encrypted-media"; f.setAttribute("allowfullscreen", "");
    body.append(f); s.frame = f; s.kind = embed.kind;
    s.el.dataset.shape = "video"; snd.hidden = false; cover.hidden = false;
    f.addEventListener("load", () => listen(f, embed.kind, s.i));
    out.hidden = false;
    return;
  }
  s.el.dataset.shape = "page"; snd.hidden = true; out.hidden = true; cover.hidden = true;
  const bits = [rec.by, String(rec.published ?? rec.date ?? "").slice(0, 4)].filter(Boolean);
  const c = document.createElement("div"); c.className = "ys-card";
  const t = document.createElement("p"); t.className = "t"; t.textContent = rec.title;
  const b = document.createElement("p"); b.className = "b"; b.textContent = bits.join(" · ");
  const go = document.createElement("button"); go.type = "button"; go.className = "go"; go.textContent = "↗"; go.setAttribute("aria-label", "screen: open in a new tab");
  go.onclick = () => window.open(rec.url, "_blank", "noopener");
  c.append(t, b, go); body.append(c);
}

function apply(s) { const r = s.rect, st = s.el.style; st.left = r.x + "px"; st.top = r.y + "px"; st.width = r.w + "px"; st.height = r.h + "px"; }
addEventListener("resize", () => { for (const s of shots) { s.rect = fit(s.rect, room()); apply(s); } });

function gesture(s, handle, mode) {
  handle.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || e.target.closest("button")) return;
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

// another source took the sound: every box goes quiet. M mutes the box with sound, and again brings it back.
addEventListener("sound-claim", (e) => { if (e.detail !== "links" && sound >= 0) setSound(-1); });
addEventListener("sound-mute", () => {
  if (sound >= 0) { const was = sound; setSound(-1); lastSound = was; }
  else if (lastSound >= 0 && shots.some((o) => o.i === lastSound)) setSound(lastSound);
});

addEventListener("message", (e) => {
  for (const s of shots) {
    const on = playerSound(e, s.frame, s.kind);
    if (on === null) continue;
    s.el.querySelector(".ys-snd").setAttribute("aria-pressed", String(on));
    if (on && sound !== s.i) setSound(s.i);
    else if (!on && sound === s.i) sound = -1;
  }
});
