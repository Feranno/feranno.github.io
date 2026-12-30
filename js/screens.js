// ================================================================
// SCREENS: up to six floating screens over the concentric arcs (js/environment.js), and over wire and cloud (js/yearshapes.js).
// Each hangs from its link's light by a stem in the ring's color. Inner-ring links
// go to the left column, outer-ring links to the right (the right fills first, so an
// odd count puts the extra screen there); each column is ordered by its lights' height.
// A video plays muted (one screen at a time may have sound); every page, and a video
// that refuses frames (js/refused.js, written by tools/frame-check.sh), shows its
// title, byline, year and length with ↗. Drag a screen's bar to move it and its
// corner to resize it; screens keep clear of each other, stems follow. Press a light
// (or a row of the list panel) to fill the oldest unpicked screen on its side; a light
// already on a screen only glows that screen. Drag a light onto a screen to set that
// one. A screen is picked by its sound button, a drag or a resize, and then stops
// rotating. Unpicked screens change one at a time, every rotate_s seconds.
// Only glyphs here: the words are the links' own.
// Created when the arcs view or a year shape opens, destroyed (every iframe removed) when it ends. The year shapes
// (js/yearshapes.js) pass auto: false, so no screen starts or rotates by itself there.
// ================================================================

import { isVideo, formatMinutes } from "./lists.js";
import { REFUSED } from "./refused.js";
import { orderBy, rings, levelOf } from "./views.js";

// the settings approved on the plan's preview
const SETTINGS = {
  screens: 5,               // the starting count; at most MAX_SCREENS; there is no count control, screens open only on a press
  rotate_s: 60,
  glow: 0.3,                // soft
  start_gap_s: 2,           // screens start by themselves, one at a time
};

const MAX_SCREENS = 9;
const YT = /(?:youtube\.com\/watch\?(?:[^#]*&)?v=|youtu\.be\/)([\w-]{11})/;
const YTID = /(?:youtube\.com\/watch\?(?:[^#]*&)?v=|youtu\.be\/)([\w-]{11})/;
const PL = /youtube\.com\/playlist\?(?:[^#]*&)?list=([\w-]+)/;
const VM = /vimeo\.com\/(\d+)/;

// "https://…" → the iframe address that plays it muted and looping, or null for a page
export function embedOf(url) {
  let m;
  if ((m = YT.exec(url))) {
    const t = (/[?&]t=(\d+)/.exec(url) || [])[1] || 0;
    return { kind: "yt", src: `https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&mute=1&controls=0&start=${t}&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(location.origin)}` };
  }
  if ((m = PL.exec(url))) return { kind: "yt", src: `https://www.youtube-nocookie.com/embed/videoseries?list=${m[1]}&autoplay=1&mute=1&controls=0&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(location.origin)}` };
  if ((m = VM.exec(url))) return { kind: "vm", src: `https://player.vimeo.com/video/${m[1]}?background=1&autoplay=1&loop=1&muted=1` };
  return null;
}

// Where each player is, so a box's open-in-a-new-tab button can carry on from there: YouTube reports its time once it is
// listening, Vimeo once it is asked for timeupdate events. Keyed by the player's window.
const clock = new WeakMap();
addEventListener("message", (e) => {
  let d; try { d = typeof e.data === "string" ? JSON.parse(e.data) : e.data; } catch { return; }
  if (!e.source) return;   // a frame removed with its message still in flight (the opening montage drops its copy's year screens): a WeakMap key must be an object
  if (e.origin === "https://www.youtube-nocookie.com" && typeof d?.info?.currentTime === "number") clock.set(e.source, d.info.currentTime);
  else if (e.origin === "https://player.vimeo.com" && d?.event === "timeupdate" && typeof d.data?.seconds === "number") clock.set(e.source, d.data.seconds);
});
export function listen(frame, kind, id) {
  try {
    if (kind === "yt") frame.contentWindow.postMessage(JSON.stringify({ event: "listening", id }), "https://www.youtube-nocookie.com");
    else if (kind === "vm") {
      for (const value of ["timeupdate", "volumechange"]) frame.contentWindow.postMessage(JSON.stringify({ method: "addEventListener", value }), "https://player.vimeo.com");
    }
  } catch { /* not ready */ }
}
// the record's address at the player's current second (a playlist or a video not yet playing keeps its own address)
export function urlAt(rec, frame) {
  const t = Math.floor((frame && clock.get(frame.contentWindow)) || 0);
  if (t < 1 || !frame) return rec.url;
  if (YT.test(rec.url)) return rec.url.replace(/([?&])t=\d+s?&?/, "$1").replace(/[?&]$/, "") + (rec.url.includes("?") ? "&" : "?") + "t=" + t;
  if (VM.test(rec.url)) return rec.url.replace(/#.*$/, "") + "#t=" + t + "s";
  return rec.url;
}
export const openAt = (rec, frame) => window.open(urlAt(rec, frame), "_blank", "noopener");

const ORIGIN = { yt: "https://www.youtube-nocookie.com", vm: "https://player.vimeo.com" };
export const send = (frame, kind, yt, vm) => {
  try { frame.contentWindow.postMessage(kind === "yt" ? JSON.stringify({ event: "command", func: yt[0], args: yt[1] ?? [] }) : JSON.stringify(vm), ORIGIN[kind]); } catch { /* not ready */ }
};

// Accept state only from the embedded player that owns this screen.
const playerLevels = new WeakMap();
export function playerSound(e, frame, kind) {
  if (!frame || e.source !== frame.contentWindow || e.origin !== ORIGIN[kind]) return null;
  let d; try { d = typeof e.data === "string" ? JSON.parse(e.data) : e.data; } catch { return null; }
  if (kind === "yt" && d?.event === "infoDelivery") {
    const info = d.info ?? {}, level = playerLevels.get(e.source) ?? {};
    if (typeof info.muted !== "boolean" && typeof info.volume !== "number") return null;
    if (typeof info.muted === "boolean") level.muted = info.muted;
    if (typeof info.volume === "number") level.volume = info.volume;
    playerLevels.set(e.source, level);
    return typeof level.muted === "boolean" ? !level.muted && level.volume !== 0 : null;
  }
  if (kind === "vm" && d?.event === "volumechange" && typeof d.data?.volume === "number") return d.data.volume > 0;
  return null;
}

const isDocked = () => innerWidth < 760 || matchMedia("(hover: none)").matches || navigator.connection?.saveData === true;
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;

// host: { env, recs, lightOf(id) → { x, y, color } | null, sectionOpen(), auto: false for no screens starting or changing by themselves }
export function createScreens(host) {
  const { recs } = host;
  const root = document.createElement("div");
  root.className = "yui-screens";
  document.body.append(root);
  const ringList = rings(orderBy(recs.filter((r) => levelOf(r) === "root"), "date"), "date");
  const ringRecs = ringList.flatMap(([, rs]) => rs);
  const ringLabel = (n) => (n === "earlier" ? "≤2014" : n);

  const count = Math.max(1, Math.min(MAX_SCREENS, SETTINGS.screens));
  const screens = Array.from({ length: MAX_SCREENS }, (_, i) => make(i));
  // even indexes sit in the right column, odd in the left: the right fills first
  const sideOf = () => "all";   // no sides: any link may fill any screen
  // outer rings (the earliest years) are the right side, inner rings the left; split where half the links are passed
  const outer = new Set();
  { let n = 0; for (const [, rs] of ringList) { if (n < ringRecs.length / 2) rs.forEach((r) => outer.add(r)); n += rs.length; } }
  const recSide = () => "all";
  let sound = -1, paused = false, stamp = 0, rotateAt = 0, startAt = 1.5, clock = 0;

  function make(i) {
    const el = document.createElement("div");
    el.className = "yui-screen";
    el.hidden = true;
    el.innerHTML = `<div class="ys-bar"><span></span><button type="button" class="ys-snd" aria-label="screen: sound" title="Sound on / off" aria-pressed="false"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path class="ys-waves" d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/><path class="ys-muted" d="M15 9l6 6M21 9l-6 6"/></svg></button><button type="button" class="ys-big" aria-label="screen: enlarge to the center" title="Enlarge" aria-pressed="false"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M10 20H4v-6M20 4l-6.5 6.5M4 20l6.5-6.5"/></svg></button><button type="button" class="ys-out" aria-label="screen: open in a new tab" title="Open in a new tab"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 5h6v6M19 5l-8 8M17 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h4"/></svg></button><button type="button" class="ys-x" aria-label="screen: close" title="Close"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="ys-body"></div><div class="ys-grip"></div>`;
    el.addEventListener("pointerdown", (e) => e.stopPropagation());   // a press on a screen is not a press on the page
    root.append(el);
    const s = { i, el, body: el.querySelector(".ys-body"), rec: null, picked: false, closed: false, since: 0, frame: null, kind: null, user: null, live: false, shape: "video", rect: { x: 0, y: 0, w: 0, h: 0 } };
    el.querySelector(".ys-x").onclick = () => { clear(s); s.closed = true; if (sound === i) sound = -1; };
    el.querySelector(".ys-big").onclick = () => enlarge(s.big ? null : s);
    el.querySelector(".ys-out").onclick = () => s.rec && openAt(s.rec, s.frame);
    gesture(s, el.querySelector(".ys-bar"), "move");
    gesture(s, el.querySelector(".ys-grip"), "size");
    el.querySelector(".ys-snd").onclick = () => { s.picked = true; setSound(sound === i ? -1 : i); };
    return s;
  }

  // ---- moving and sizing: drag the bar, drag the corner; screens never overlap
  const MIN_W = 140, MIN_H = 90, GAP = 8;
  const hits = (a, b) => a.x < b.x + b.w + GAP && b.x < a.x + a.w + GAP && a.y < b.y + b.h + GAP && b.y < a.y + a.h + GAP;
  const clash = (r, self) => screens.some((o) => o !== self && o.rec && !o.el.hidden && hits(r, o.rect));
  const fit = (r) => {
    const w = Math.min(r.w, innerWidth - 8), h = Math.min(r.h, innerHeight - 8);
    const x0 = 4;
    return { x: Math.max(x0, Math.min(innerWidth - 4 - w, r.x)), y: Math.max(4, Math.min(innerHeight - 4 - h, r.y)), w, h };
  };
  // Video panels reserve a compact control bar above a 16:9 player, including the frame border.
  const videoRect = (r) => {
    const w = Math.min(r.w, innerWidth - 8, (innerHeight - 8 - 46) / 0.5625 + 2);
    return fit({ ...r, w, h: 46 + (w - 2) * 0.5625 });
  };
  function gesture(s, handle, mode) {
    handle.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || e.target.closest("button")) return;
      e.preventDefault(); e.stopPropagation();
      handle.setPointerCapture(e.pointerId);
      const start = { ...s.rect }, px = e.clientX, py = e.clientY;
      s.el.classList.add("moving"); root.classList.add("dragging");
      const move = (ev) => {
        const dx = ev.clientX - px, dy = ev.clientY - py;
        const want = mode === "move"
          ? fit({ ...start, x: start.x + dx, y: start.y + dy })
          : s.shape === "video"
            ? videoRect({ ...start, w: Math.max(190, start.w + dx) })
            : fit({ ...start, w: Math.max(MIN_W, start.w + dx), h: Math.max(MIN_H, start.h + dy) });
        // a blocked move slides along one axis, else stays where it was
        const tries = mode === "move"
          ? [want, { ...want, x: s.rect.x }, { ...want, y: s.rect.y }]
          : s.shape === "video" ? [want] : [want, { ...want, w: s.rect.w }, { ...want, h: s.rect.h }];
        const ok = tries.find((r) => !clash(r, s));
        if (ok) { s.user = ok; s.rect = ok; s.picked = true; apply(s); }
      };
      const end = () => {
        handle.removeEventListener("pointermove", move); handle.removeEventListener("pointerup", end); handle.removeEventListener("pointercancel", end);
        s.el.classList.remove("moving"); root.classList.remove("dragging");
      };
      handle.addEventListener("pointermove", move); handle.addEventListener("pointerup", end); handle.addEventListener("pointercancel", end);
    });
  }
  // one screen at a time grows to the middle of the page; its stem follows s.rect. Click ⤢ again, press Esc or close it to send it back.
  function enlarge(s) {
    for (const o of screens) { o.big = o === s; o.el.classList.toggle("big", o.big); o.el.querySelector(".ys-big").setAttribute("aria-pressed", String(o.big)); }
    place();
    const w = s ?? screens.find((o) => o.i === sound); if (w && sound === w.i && w.frame) soundOn(w);   // enlarging or returning keeps the sound on
  }
  addEventListener("keydown", (e) => { if (e.key === "Escape" && screens.some((o) => o.big)) enlarge(null); });
  function apply(s) { const st = s.el.style, r = s.rect; st.left = r.x + "px"; st.top = r.y + "px"; st.width = r.w + "px"; st.height = r.h + "px"; }

  // ---- what a screen holds
  function unload(s) { s.frame?.remove(); s.frame = null; s.body.textContent = ""; s.kind = null; s.live = false; }
  function clear(s) { if (s.el.classList.contains("chosen")) { s.el.classList.remove("chosen"); window.dispatchEvent(new CustomEvent("arc-chosen", { detail: null })); } if (s.big) { s.big = false; s.el.classList.remove("big"); } unload(s); s.rec = null; s.picked = false; s.user = null; s.el.hidden = true; }

  // now: the visitor asked for this link (a light, a list row, a drag), so a docked screen plays it at once
  function fill(s, rec, picked, now = false) {
    const docked = isDocked();
    unload(s);
    if (sound === s.i) setSound(-1);
    s.rec = rec; s.closed = false; s.picked = picked; s.since = ++stamp;
    s.el.hidden = false;
    s.el.style.setProperty("--c", host.lightOf(rec.id)?.color ?? "#8a8fa8");
    s.el.querySelector(".ys-out").hidden = false;
    const embed = embedOf(rec.url);
    s.shape = embed ? "video" : "page";
    s.el.dataset.shape = s.shape;
    s.el.querySelector(".ys-snd").hidden = true;      // shown once a frame exists
    if (!embed || REFUSED.has(rec.url)) { card(s); s.shape = "page"; s.el.dataset.shape = "page"; return; }
    if (docked ? !now : REDUCED) { poster(s, embed); return; }
    play(s, embed);
  }
  function card(s) {
    const r = s.rec, bits = [r.by, r.year, r.minutes ? formatMinutes(Math.round(r.minutes * 60)) : ""].filter(Boolean);
    const c = document.createElement("div"); c.className = "ys-card";
    const t = document.createElement("p"); t.className = "t"; t.textContent = r.title;
    const b = document.createElement("p"); b.className = "b"; b.textContent = bits.join(" · ");
    const go = document.createElement("button"); go.type = "button"; go.className = "go"; go.textContent = "↗"; go.setAttribute("aria-label", "screen: open in a new tab");
    go.onclick = () => window.open(r.url, "_blank", "noopener");
    c.append(t, b, go); s.body.append(c);
    s.el.querySelector(".ys-out").hidden = true;
  }
  function poster(s, embed) {
    const b = document.createElement("button"); b.type = "button"; b.className = "ys-poster";
    b.setAttribute("aria-label", "screen: play");
    b.innerHTML = "<span></span><i>▶</i>"; b.firstChild.textContent = s.rec.title;
    const id = (YTID.exec(s.rec.url) || [])[1];
    if (id) { const im = document.createElement("img"); im.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`; im.alt = ""; im.loading = "lazy"; b.prepend(im); }
    b.onclick = () => { s.body.textContent = ""; play(s, embed); s.picked = true; setSound(s.i); };   // the press is the gesture that lets the video sound
    s.body.append(b);
  }
  function play(s, embed) {
    const f = document.createElement("iframe");
    f.src = embed ? embed.src : s.rec.url;
    f.title = s.rec.title;
    f.loading = "lazy";
    if (embed) { f.allow = "autoplay; encrypted-media"; f.setAttribute("allowfullscreen", ""); }
    else { f.referrerPolicy = "no-referrer"; f.setAttribute("sandbox", "allow-scripts allow-same-origin allow-popups allow-forms"); }
    s.body.append(f); s.frame = f; s.kind = embed?.kind ?? "page"; s.live = true;
    s.el.querySelector(".ys-snd").hidden = !embed;
    if (embed) f.addEventListener("load", () => listen(f, embed.kind, s.i));
    if (embed) f.addEventListener("load", () => { if (paused && sound !== s.i) hold(s, true); if (sound === s.i) soundOn(s); });
  }

  const onPlayerSound = (e) => {
    for (const s of screens) {
      const on = playerSound(e, s.frame, s.kind);
      if (on === null) continue;
      s.el.querySelector(".ys-snd").setAttribute("aria-pressed", String(on));
      if (on && sound !== s.i) setSound(s.i);
      else if (!on && sound === s.i) { sound = -1; keepSound(); place(); }
    }
  };
  addEventListener("message", onPlayerSound);

  // ---- a video that ends: another from the Things I like links, never one on a screen or the one that ended
  addEventListener("message", (e) => {
    if (e.origin !== ORIGIN.yt) return;
    let d; try { d = typeof e.data === "string" ? JSON.parse(e.data) : e.data; } catch { return; }
    const state = d?.event === "onStateChange" ? d.info : d?.event === "infoDelivery" ? d.info?.playerState : undefined;
    if (state !== 0) return;
    const s = screens.find((o) => o.frame && o.frame.contentWindow === e.source);
    if (s) next(s);
  });
  function next(s) {
    const done = s.rec, had = sound === s.i;
    const rec = random(recs.filter((r) => levelOf(r) === "root" && isVideo(r) && YT.test(r.url) && r !== done && !REFUSED.has(r.url) && !shown(r)));
    if (!rec) { unload(s); card(s); s.shape = "page"; s.el.dataset.shape = "page"; return; }   // the list ran out: the ended video's card, no replay
    const had_picked = s.picked;
    fill(s, rec, had_picked, true);
    if (had && s.frame) s.frame.addEventListener("load", () => setSound(s.i), { once: true });   // a screen with sound keeps its sound
    place();
  }

  // ---- sound: one screen at a time
  let lastSound = -1;
  function setSound(i) {
    sound = i;
    if (i >= 0) { lastSound = -1; dispatchEvent(new CustomEvent("sound-claim", { detail: "cloud" })); }   // the music and the Links boxes go quiet
    queueMicrotask(() => { keepSound(); place(); });
    for (const s of screens) {
      const on = s.i === i, b = s.el.querySelector(".ys-snd");
      b.setAttribute("aria-pressed", on);
      if (s.frame && s.kind !== "page") {
        if (on) soundOn(s);
        else { send(s.frame, s.kind, ["mute"], { method: "setVolume", value: 0 }); if (paused) hold(s, true); }               // the screen that had sound was the only one kept playing
      }
    }
  }
  // a player ignores commands until it is ready, so a press right after the frame appears is sent again a few times
  function soundOn(s) {
    const go = () => { if (sound !== s.i || !s.frame) return; send(s.frame, s.kind, ["unMute"], { method: "setVolume", value: 1 }); send(s.frame, s.kind, ["setVolume", [100]], { method: "setVolume", value: 1 }); send(s.frame, s.kind, ["playVideo"], { method: "play" }); };
    go(); [400, 1200, 2500].forEach((ms) => setTimeout(go, ms));
  }
  function hold(s, stop) {
    if (s.frame && s.kind !== "page") send(s.frame, s.kind, [stop ? "pauseVideo" : "playVideo"], { method: stop ? "pause" : "play" });
  }

  // ---- choosing
  const live = () => 1;                     // one box only: a new click replaces its video
  const oldest = (list) => list.reduce((a, b) => (b.since < a.since ? b : a));
  // the screen a link would fill: on its side (the one docked screen when docked), a free one, else the oldest unpicked
  function target(rec) {
    const open = screens.slice(0, live());
    const side = isDocked() ? open : open.filter((s) => sideOf(s) === recSide(rec));
    const mine = side.length ? side : open;
    const free = mine.find((s) => !s.rec);
    if (free) return free;
    const unpicked = mine.filter((s) => !s.picked);
    return oldest(unpicked.length ? unpicked : mine);
  }
  // held: a frame the visitor took by sound, drag, resize or an earlier pick keeps its link
  const held = (s) => s.picked || s.user || sound === s.i || s.big;
  // the frame a pressed link refills: the one whose slot it sorts into by light height, so the column
  // order holds; if that frame is held, the nearest free frame on the side takes it and the column re-sorts
  function slotFor(rec) {
    if (isDocked()) return target(rec);
    const want = count === 1 ? "right" : recSide(rec);
    const side = screens.slice(0, live()).filter((s) => colOf(s) === want);
    const col = side.slice().sort((a, b) => yOf(a) - yOf(b) || a.i - b.i);
    if (!col.length) return target(rec);
    const y = host.lightOf(rec.id)?.y ?? 0;
    const fits = (k) => {
      const lo = col.slice(0, k).reverse().find((s) => s.rec)?.rec, hi = col.slice(k + 1).find((s) => s.rec)?.rec;
      const ylo = lo ? yOf({ rec: lo }) : -Infinity, yhi = hi ? yOf({ rec: hi }) : Infinity;
      return y >= ylo && y <= yhi;
    };
    const dist = (k) => (col[k].rec ? Math.abs(yOf(col[k]) - y) : 0);
    const ok = col.map((s, k) => k).filter((k) => !held(col[k]) && fits(k));
    if (ok.length) return col[ok.reduce((a, b) => (dist(b) < dist(a) ? b : a))];
    const at = col.findIndex((s) => !s.rec || yOf(s) > y), ins = at < 0 ? col.length : at;
    const free = col.map((s, k) => k).filter((k) => !held(col[k]));
    if (free.length) return col[free.reduce((a, b) => (Math.abs(b - ins) < Math.abs(a - ins) ? b : a))];
    return target(rec);
  }
  const yOf = (s) => (s.rec ? host.lightOf(s.rec.id)?.y ?? 0 : Infinity);
  const shown = (rec) => screens.some((s) => s.rec === rec);
  // videos that no screen shows, from the rings on the screen's side
  function pool(s, anySide = false) {
    return recs.filter((r) => levelOf(r) === "root" && isVideo(r) && !REFUSED.has(r.url) && embedOf(r.url) && !shown(r) && (anySide || isDocked() || recSide(r) === sideOf(s)));
  }
  const random = (a) => a[Math.floor(Math.random() * a.length)];

  // ---- layout: two columns down the edges, the arcs between
  const colOf = () => "all";
  function slots() {
    const W = innerWidth, H = innerHeight;
    // the one docked screen sits at the bottom left
    if (isDocked()) {
      const x = 16, w = Math.min(240, W - x - 16);
      return { docked: { x, y: H - 16 - w * 0.5625, w, h: w * 0.5625 } };
    }
    {   // the one box: the left column under the logo, ending where the text column begins
      const edge = Math.min(Math.max(280, W * 0.45), W * 0.5), x = 16, w = Math.min(520, Math.max(200, edge - x - 24));
      return { docked: { x, y: 170, w, h: w * 0.5625 } };
    }
    // columns of up to three from the right edge, screens ordered by their lights' height; a box is about a quarter of the width,
    // narrower when more columns share the page (at most 70% of the width in all), rows spaced evenly
    const m = 24, left = m, top = 124, avail = H - 56 - top;
    const live_ = screens.slice(0, count).sort((a, b) => yOf(a) - yOf(b) || a.i - b.i);
    const cols = Math.ceil(live_.length / 3), gapX = 16;
    const bw = Math.min(W * 0.26, (Math.max(W * 0.7, 256) - gapX * (cols - 1)) / cols);
    const out = new Map();
    live_.forEach((s, r) => {
      const c = Math.floor(r / 3), row = r % 3, n = Math.min(3, live_.length - c * 3), cell = avail / n;
      const h = Math.min(bw * 0.5625, cell - GAP * 2), w = h / 0.5625;
      out.set(s, { x: Math.max(left, W - m - (c + 1) * bw - c * gapX + (bw - w)), y: top + row * cell + (cell - h) / 2, w, h });
    });
    return out;
  }
  function place() {
    const sl = slots();
    const placed = screens.filter((o) => o.user && o.rec && !o.el.hidden).map((o) => o.user);
    for (const s of screens) {
      if (s.i >= live()) { if (s.rec) clear(s); continue; }
      if (!s.rec || s.el.hidden) continue;
      const slot = sl.docked ?? sl.get(s);
      if (s.user) s.user = fit(s.user);
      let r = s.user;
      if (s.big) {
        // the whole left column: under the logo, down to the window's bottom edge, ending where the text column begins (main's margin-left)
        const edge = Math.min(Math.max(280, innerWidth * 0.45), innerWidth * 0.5), x = 10, y = 170;
        r = { x, y, w: Math.max(200, edge - x - 12), h: Math.max(120, innerHeight - y - 8) };
      } else if (s.el.classList.contains("keep")) {
        const w = Math.min(240, innerWidth - 32), h = w * 0.5625;
        r = { x: 16, y: innerHeight - 16 - h, w, h };
      } else if (!r) {
        r = fit(slot);
        // keep clear of the screens already placed: slide down or up, else shrink
        const blocked = (q) => placed.some((o) => hits(q, o));
        if (blocked(r)) {
          const found = [-1, 1].flatMap((d) => Array.from({ length: 40 }, (_, k) => fit({ ...r, y: r.y + d * (k + 1) * 12 }))).find((q) => !blocked(q));
          if (found) r = found;
          else { let q = r; while (blocked(q) && q.h > MIN_H) q = { ...q, w: q.w * 0.9, h: q.h * 0.9 }; r = q; }
        }
      }
      if (s.shape === "video") r = videoRect(r);
      s.rect = r;
      if (!s.user && !s.big) placed.push(r);
      if (!s.el.classList.contains("moving")) apply(s);
    }
  }
  addEventListener("resize", place);

  // ---- pausing: a hidden tab, or a card open (the screen with sound is never paused; muted ones are, to save CPU)
  const stopped = () => document.hidden;   // the section never closes, so the box plays beside it
  function applyPause() {
    const now = stopped();
    if (now === paused) return;
    paused = now;
    root.classList.toggle("paused", paused);
    keepSound(); place();
    for (const s of screens) hold(s, paused && sound !== s.i);   // the screen with sound keeps playing, unseen, behind a reading page or a hidden tab
  }
  document.addEventListener("visibilitychange", applyPause);
  // another source took the sound (the music, the Links boxes): this one goes quiet. M mutes the box with sound, and again brings it back.
  const onClaim = (e) => { if (e.detail !== "cloud" && sound >= 0) setSound(-1); };
  const onMute = () => { if (sound >= 0) { const was = sound; setSound(-1); lastSound = was; } else if (lastSound >= 0 && screens[lastSound]?.frame) setSound(lastSound); };
  addEventListener("sound-claim", onClaim); addEventListener("sound-mute", onMute);
  // behind a reading page the screen with sound stays on, small at the bottom left where the page leaves room; the muted ones are hidden and paused
  function keepSound() { for (const o of screens) o.el.classList.toggle("keep", paused && sound === o.i && !!o.rec && o.kind !== "page"); }

  // the pick: its frame is outlined and its list row is marked until the next pick
  function mark(s) {
    for (const o of screens) o.el.classList.toggle("chosen", o === s);
    window.dispatchEvent(new CustomEvent("arc-chosen", { detail: s.rec?.id ?? null }));
  }
  const glowAt = new Map();
  function glow(s) {
    s.el.classList.add("aim"); clearTimeout(glowAt.get(s));
    glowAt.set(s, setTimeout(() => s.el.classList.remove("aim"), 900));
  }
  const api = {
    docked: isDocked,
    // a light or list row: a link already on a screen only glows it
    show(rec) {
      const on = screens.find((s) => s.rec === rec && !s.el.hidden);
      if (on) { glow(on); mark(on); return; }
      const s = slotFor(rec);
      fill(s, rec, true, true); mark(s); if (paused) setSound(s.i); place();   // read beside an open section, the pick keeps playing
    },
    set(i, rec) { const s = screens[i]; if (!s || i >= live()) return; fill(s, rec, true, true); mark(s); place(); },
    // the screen under a point, or -1
    at(x, y) { return screens.findIndex((s) => s.rec && !s.el.hidden && x >= s.rect.x && x <= s.rect.x + s.rect.w && y >= s.rect.y && y <= s.rect.y + s.rect.h); },
    aim(i) { screens.forEach((s) => s.el.classList.toggle("aim", s.i === i)); },
    dragging(on) { root.classList.toggle("dragging", on); },
    hung: () => new Set(screens.filter((s) => s.rec).map((s) => s.rec.id)),
    step(dt) {
      applyPause();
      if (paused) return;
      clock += dt;
      if (host.auto === false) return;                       // the year shapes (js/yearshapes.js) fill a screen only on a press
      const n = live();
      // starting by themselves, one at a time
      const empty = screens.slice(0, n).find((s) => !s.rec && !s.closed);
      if (empty && clock > startAt) {
        startAt = clock + SETTINGS.start_gap_s;
        const rec = random(pool(empty));
        if (rec) { fill(empty, rec, false); place(); }
      }
      // then one unpicked screen changes every rotate_s
      if (REDUCED || isDocked()) return;
      const swappable = screens.slice(0, n).filter((s) => s.rec && !s.picked);
      if (!swappable.length || screens.slice(0, n).some((s) => !s.rec && !s.closed)) return;
      rotateAt += dt;
      if (rotateAt >= SETTINGS.rotate_s) {
        rotateAt = 0;
        const s = oldest(swappable), rec = random(pool(s));
        if (rec) { fill(s, rec, false); place(); }
      }
    },
    // each stem: from its light to the nearest edge of its screen, in the ring's color
    draw(g) {
      if (paused) return;
      g.lineCap = "round";
      for (const s of screens) {
        if (!s.rec || s.el.hidden) continue;
        const f = host.lightOf(s.rec.id);
        if (!f) continue;
        const { x, y, w, h } = s.rect, cx = x + w / 2, cy = y + h / 2;
        const dx = f.x - cx, dy = f.y - cy, horiz = Math.abs(dx) / w > Math.abs(dy) / h;
        const ax = horiz ? (dx < 0 ? x : x + w) : cx, ay = horiz ? cy : dy < 0 ? y : y + h;
        g.strokeStyle = host.env.rgba(f.color, 0.75);
        g.fillStyle = host.env.rgba(f.color, 0.9);
        g.lineWidth = 1.1;
        g.beginPath(); g.moveTo(f.x, f.y);
        if (horiz) g.bezierCurveTo(f.x + (ax - f.x) * 0.5, f.y, f.x + (ax - f.x) * 0.5, ay, ax, ay);
        else g.bezierCurveTo(f.x, f.y + (ay - f.y) * 0.5, ax, f.y + (ay - f.y) * 0.5, ax, ay);
        g.stroke();
        g.beginPath(); g.arc(ax, ay, 2.2, 0, Math.PI * 2); g.fill();
      }
    },
    destroy() {
      removeEventListener("resize", place);
      document.removeEventListener("visibilitychange", applyPause);
      removeEventListener("sound-claim", onClaim); removeEventListener("sound-mute", onMute); removeEventListener("message", onPlayerSound);
      for (const t of glowAt.values()) clearTimeout(t);
      for (const s of screens) unload(s);
      root.remove();
    },
  };
  root.style.setProperty("--glow", SETTINGS.glow);
  return api;
}
