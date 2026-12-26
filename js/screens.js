// ================================================================
// SCREENS: up to five floating screens over the concentric arcs (js/environment.js).
// Each hangs from its link's light by a stem in the ring's color. A video plays
// muted (one screen at a time may have sound); a page scrolls inside; a page
// that refuses frames (js/refused.js, written by tools/frame-check.sh) shows its
// title, byline, year and length with ↗. Drag a screen's bar to move it and its
// corner to resize it; screens keep clear of each other, stems follow. Press a light to fill the oldest
// screen nobody picked; drag a light onto a screen to set that one. Unpicked
// screens change one at a time. Only glyphs here: the words are the links' own.
// Created when the arcs view opens, destroyed (every iframe removed) when it ends.
// ================================================================

import { isVideo, formatMinutes } from "./lists.js";
import { REFUSED } from "./refused.js";
import { orderBy, rings, levelOf } from "./views.js";

// the settings approved on the plan's preview
const SETTINGS = {
  screens: 5,               // the starting count; the visitor sets 1–6 (MAX_SCREENS)
  rotate_s: 60,
  rotate_kinds: ["essays", "craft", "scenes", "music", "voices", "learning", "life"],
  glow: 0.3,                // soft
  keep_picks: true,
  start_gap_s: 2,           // screens start by themselves, one at a time
};

const MAX_SCREENS = 6, KEY = "yui-screens-count";
const YT = /(?:youtube\.com\/watch\?(?:[^#]*&)?v=|youtu\.be\/)([\w-]{11})/;
const PL = /youtube\.com\/playlist\?(?:[^#]*&)?list=([\w-]+)/;
const VM = /vimeo\.com\/(\d+)/;

// "https://…" → the iframe address that plays it muted and looping, or null for a page
export function embedOf(url) {
  let m;
  if ((m = YT.exec(url))) {
    const t = (/[?&]t=(\d+)/.exec(url) || [])[1] || 0;
    return { kind: "yt", src: `https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&mute=1&controls=0&start=${t}&playsinline=1&loop=1&playlist=${m[1]}&enablejsapi=1&origin=${encodeURIComponent(location.origin)}` };
  }
  if ((m = PL.exec(url))) return { kind: "yt", src: `https://www.youtube-nocookie.com/embed/videoseries?list=${m[1]}&autoplay=1&mute=1&controls=0&playsinline=1&loop=1&enablejsapi=1&origin=${encodeURIComponent(location.origin)}` };
  if ((m = VM.exec(url))) return { kind: "vm", src: `https://player.vimeo.com/video/${m[1]}?background=1&autoplay=1&loop=1&muted=1` };
  return null;
}

const ORIGIN = { yt: "https://www.youtube-nocookie.com", vm: "https://player.vimeo.com" };
const send = (frame, kind, yt, vm) => {
  try { frame.contentWindow.postMessage(kind === "yt" ? JSON.stringify({ event: "command", func: yt[0], args: yt[1] ?? [] }) : JSON.stringify(vm), ORIGIN[kind]); } catch { /* not ready */ }
};

const isDocked = () => innerWidth < 760 || matchMedia("(hover: none)").matches || navigator.connection?.saveData === true;
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;

// host: { env, recs, lightOf(id) → { x, y, color } | null, sectionOpen() }
export function createScreens(host) {
  const { recs } = host;
  const root = document.createElement("div");
  root.className = "yui-screens";
  document.body.append(root);
  const ringList = rings(orderBy(recs.filter((r) => levelOf(r) === "root"), "date"), "date");
  const ringRecs = ringList.flatMap(([, rs]) => rs);
  const ringLabel = (n) => (n === "earlier" ? "≤2014" : n);

  const single = !!host.single;                    // the sections view: one box, opened by a node, closed by × or moved by another node
  let count = single ? 1 : SETTINGS.screens;
  try { if (single) throw 0; const v = parseInt(localStorage.getItem(KEY), 10); if (v >= 1 && v <= MAX_SCREENS) count = v; } catch { /* private mode */ }
  const screens = Array.from({ length: MAX_SCREENS }, (_, i) => make(i));
  // the count control: one square per screen, press the nth to show n
  const pick = document.createElement("div");
  pick.className = "ys-count"; pick.setAttribute("role", "group"); pick.setAttribute("aria-label", "screens: how many");
  for (let n = 1; n <= MAX_SCREENS; n++) {
    const b = document.createElement("button"); b.type = "button"; b.textContent = "▢"; b.dataset.n = n; b.setAttribute("aria-label", `screens: ${n}`);
    b.onclick = () => setCount(n); pick.append(b);
  }
  pick.addEventListener("pointerdown", (e) => e.stopPropagation());
  if (!single) root.append(pick);
  function setCount(n) {
    count = n;
    try { localStorage.setItem(KEY, String(n)); } catch { /* private mode */ }
    syncCount();
    for (const s of screens) if (s.i >= n && s.rec) { clear(s); if (sound === s.i) sound = -1; }
    for (const s of screens) if (s.i < n) s.closed = false;
    place();
  }
  function syncCount() { for (const b of pick.children) { const on = +b.dataset.n <= count; b.classList.toggle("on", on); b.setAttribute("aria-pressed", +b.dataset.n === count); } }
  syncCount();
  let sound = -1, paused = false, stamp = 0, rotateAt = 0, rotateNext = 0, startAt = 1.5, clock = 0;

  function make(i) {
    const el = document.createElement("div");
    el.className = "yui-screen";
    el.hidden = true;
    el.innerHTML = `<div class="ys-bar"><button type="button" class="ys-pick" aria-label="screen: choose">⌄</button><span></span><button type="button" class="ys-snd" aria-label="screen: sound" aria-pressed="false">♪</button><button type="button" class="ys-out" aria-label="screen: open in a new tab">↗</button><button type="button" class="ys-x" aria-label="screen: close">×</button></div><div class="ys-body"></div><div class="ys-list" hidden></div><div class="ys-grip"></div>`;
    el.addEventListener("pointerdown", (e) => e.stopPropagation());   // a press on a screen is not a press on the page
    root.append(el);
    const s = { i, el, body: el.querySelector(".ys-body"), list: el.querySelector(".ys-list"), rec: null, picked: false, closed: false, since: 0, frame: null, kind: null, user: null, live: false, shape: "video", rect: { x: 0, y: 0, w: 0, h: 0 } };
    el.querySelector(".ys-pick").onclick = () => toggleList(s);
    el.querySelector(".ys-x").onclick = () => { clear(s); s.closed = true; if (sound === i) sound = -1; };
    el.querySelector(".ys-out").onclick = () => s.rec && window.open(s.rec.url, "_blank", "noopener");
    gesture(s, el.querySelector(".ys-bar"), "move");
    gesture(s, el.querySelector(".ys-grip"), "size");
    el.querySelector(".ys-snd").onclick = () => setSound(sound === i ? -1 : i);
    el.addEventListener("keydown", (e) => { if (e.key === "Escape" && !s.list.hidden) { s.list.hidden = true; e.stopPropagation(); } });
    return s;
  }

  // ---- moving and sizing: drag the bar, drag the corner; screens never overlap
  const MIN_W = 140, MIN_H = 90, GAP = 8;
  const hits = (a, b) => a.x < b.x + b.w + GAP && b.x < a.x + a.w + GAP && a.y < b.y + b.h + GAP && b.y < a.y + a.h + GAP;
  const clash = (r, self) => screens.some((o) => o !== self && o.rec && !o.el.hidden && hits(r, o.rect));
  const fit = (r) => {
    const w = Math.min(r.w, innerWidth - 8), h = Math.min(r.h, innerHeight - 8);
    return { x: Math.max(4, Math.min(innerWidth - 4 - w, r.x)), y: Math.max(4, Math.min(innerHeight - 4 - h, r.y)), w, h };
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
          : fit({ ...start, w: Math.max(MIN_W, start.w + dx), h: Math.max(MIN_H, start.h + dy) });
        // a blocked move slides along one axis, else stays where it was
        const tries = mode === "move"
          ? [want, { ...want, x: s.rect.x }, { ...want, y: s.rect.y }]
          : [want, { ...want, w: s.rect.w }, { ...want, h: s.rect.h }];
        const ok = tries.find((r) => !clash(r, s));
        if (ok) { s.user = ok; s.rect = ok; apply(s); }
      };
      const end = () => {
        handle.removeEventListener("pointermove", move); handle.removeEventListener("pointerup", end); handle.removeEventListener("pointercancel", end);
        s.el.classList.remove("moving"); root.classList.remove("dragging");
      };
      handle.addEventListener("pointermove", move); handle.addEventListener("pointerup", end); handle.addEventListener("pointercancel", end);
    });
  }
  function apply(s) { const st = s.el.style, r = s.rect; st.left = r.x + "px"; st.top = r.y + "px"; st.width = r.w + "px"; st.height = r.h + "px"; }

  // ---- what a screen holds
  function unload(s) { s.frame?.remove(); s.frame = null; s.body.textContent = ""; s.kind = null; s.live = false; }
  function clear(s) { unload(s); s.rec = null; s.picked = false; s.user = null; s.el.hidden = true; s.list.hidden = true; }

  function fill(s, rec, picked) {
    const docked = isDocked();
    unload(s);
    s.rec = rec; s.closed = false; s.picked = picked; s.since = ++stamp;
    s.el.hidden = false; s.list.hidden = true;
    s.el.style.setProperty("--c", host.lightOf(rec.id)?.color ?? "#8a8fa8");
    if (rec.item) { cardMedia(s, rec); return; }
    const embed = embedOf(rec.url);
    s.shape = embed ? "video" : "page";
    s.el.dataset.shape = s.shape;
    s.el.querySelector(".ys-snd").hidden = !embed;
    if (sound === s.i) sound = -1;
    if (REFUSED.has(rec.url)) { card(s); s.shape = "page"; s.el.dataset.shape = "page"; return; }
    if (docked) { poster(s, embed); return; }
    play(s, embed);
  }
  // a section's card: its video if it has one, else its picture
  function cardMedia(s, rec) {
    const it = rec.item;
    s.shape = "video"; s.el.dataset.shape = "video";
    s.el.querySelector(".ys-snd").hidden = true;
    s.el.querySelector(".ys-out").hidden = true;
    let m;
    if (it.video) { m = document.createElement("video"); m.src = it.video; if (it.poster) m.poster = it.poster; m.muted = true; m.loop = true; m.controls = true; m.autoplay = true; m.playsInline = true; }
    else { m = document.createElement("img"); m.src = it.image; m.alt = rec.title; m.style.objectFit = "contain"; }
    s.body.append(m);
  }
  function card(s) {
    const r = s.rec, bits = [r.by, r.year, r.minutes ? formatMinutes(Math.round(r.minutes * 60)) : ""].filter(Boolean);
    const c = document.createElement("div"); c.className = "ys-card";
    const t = document.createElement("p"); t.className = "t"; t.textContent = r.title;
    const b = document.createElement("p"); b.className = "b"; b.textContent = bits.join(" · ");
    const go = document.createElement("button"); go.type = "button"; go.className = "go"; go.textContent = "↗"; go.setAttribute("aria-label", "screen: open in a new tab");
    go.onclick = () => window.open(r.url, "_blank", "noopener");
    c.append(t, b, go); s.body.append(c);
  }
  function poster(s, embed) {
    const b = document.createElement("button"); b.type = "button"; b.className = "ys-poster";
    b.setAttribute("aria-label", "screen: play");
    b.innerHTML = "<span></span><i>▶</i>"; b.firstChild.textContent = s.rec.title;
    b.onclick = () => { s.body.textContent = ""; play(s, embed); };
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
    if (embed) f.addEventListener("load", () => { if (paused) hold(s, true); });
  }

  // ---- sound: one screen at a time
  function setSound(i) {
    sound = i;
    for (const s of screens) {
      const on = s.i === i, b = s.el.querySelector(".ys-snd");
      b.setAttribute("aria-pressed", on);
      if (s.frame && s.kind !== "page") {
        send(s.frame, s.kind, [on ? "unMute" : "mute"], { method: "setVolume", value: on ? 1 : 0 });
        if (on) send(s.frame, s.kind, ["setVolume", [100]], { method: "setVolume", value: 1 });
      }
    }
  }
  function hold(s, stop) {
    if (s.frame && s.kind !== "page") send(s.frame, s.kind, [stop ? "pauseVideo" : "playVideo"], { method: stop ? "pause" : "play" });
  }

  // ---- the list of every link, by ring year
  function toggleList(s) {
    if (!s.list.hidden) { s.list.hidden = true; return; }
    for (const o of screens) o.list.hidden = true;
    s.list.textContent = "";
    const chips = document.createElement("div"); chips.className = "ys-chips";
    const rows = document.createElement("div"); rows.className = "ys-rows";
    const ring0 = s.rec ? ringList.find(([, rs]) => rs.includes(s.rec))?.[0] : ringList[ringList.length - 1]?.[0];
    const show = (name) => {
      for (const c of chips.children) c.setAttribute("aria-pressed", c.dataset.ring === name);
      rows.textContent = "";
      for (const rec of ringList.find(([n]) => n === name)?.[1] ?? []) {
        const b = document.createElement("button"); b.type = "button"; b.textContent = rec.title;
        if (rec === s.rec) b.setAttribute("aria-current", "true");
        b.onclick = () => { fill(s, rec, true); };
        rows.append(b);
      }
      rows.scrollTop = 0;
    };
    for (const [name] of ringList) {
      const c = document.createElement("button"); c.type = "button"; c.dataset.ring = name; c.textContent = ringLabel(name);
      c.onclick = () => show(name); chips.append(c);
    }
    s.list.append(chips, rows); s.list.hidden = false; show(ring0);
    rows.querySelector("[aria-current]")?.scrollIntoView({ block: "center" });
  }

  // ---- choosing
  const live = () => (isDocked() ? 1 : count);
  const oldest = (list) => list.reduce((a, b) => (b.since < a.since ? b : a));
  function target() {
    const open = screens.slice(0, live());
    const free = open.filter((s) => !s.rec);
    if (free.length) return free[0];
    const unpicked = open.filter((s) => !s.picked);
    return oldest(unpicked.length ? unpicked : open);
  }
  const shown = (rec) => screens.some((s) => s.rec === rec);
  function pool() {
    return recs.filter((r) => levelOf(r) === "root" && isVideo(r) && !REFUSED.has(r.url) && !shown(r) && SETTINGS.rotate_kinds.includes(r.kind));
  }
  const random = (a) => a[Math.floor(Math.random() * a.length)];

  // ---- layout: five slots in the room the arcs leave (both left corners, the right side)
  function slots() {
    const W = innerWidth, H = innerHeight;
    if (isDocked()) { const w = Math.min(240, W - 32); return [{ x: 16, y: H - 16 - w * 0.5625, w, h: w * 0.5625, cx: 16 + w / 2, cy: H - 16 - w * 0.28 }]; }
    // columns down both edges, the arcs between: screens fill left and right in turn,
    // each column spaced evenly over the free height
    const n = count, m = 24, top = 92, avail = H - 56 - top;
    // the room the arcs leave on each side, from their lights (plus a margin for the lines)
    let lo = W / 2, hi = W / 2;
    for (const r of ringRecs) { const f = host.lightOf(r.id); if (f) { lo = Math.min(lo, f.x); hi = Math.max(hi, f.x); } }
    const room = [lo - 16 - m, W - m - (hi + 16)];
    const out = [];
    for (let i = 0; i < n; i++) {
      const side = i % 2, row = Math.floor(i / 2), k = n <= 2 ? 1 : side === 0 ? Math.ceil(n / 2) : Math.floor(n / 2);
      const cell = avail / k, cw = Math.max(MIN_W, Math.min(300, W * 0.17, room[n === 1 ? 1 : side]));
      const h = Math.min(cw * 1.25, cell - GAP * 2), w = Math.min(cw, h / 0.5625);
      const x = n === 1 || side === 1 ? W - m - w : m;
      out.push({ x, y: top + row * cell + (cell - h) / 2, w, h });
    }
    return out;
  }
  function place() {
    const sl = slots();
    const placed = screens.filter((o) => o.user && o.rec && !o.el.hidden).map((o) => o.user);
    screens.forEach((s, i) => {
      const slot = sl[i];
      if (!slot) { if (s.rec) clear(s); return; }
      if (!s.rec || s.el.hidden) return;
      if (s.user) s.user = fit(s.user);
      let r = s.user;
      if (!r) {
        const w = slot.w, h = s.shape === "page" || isDocked() ? slot.h : slot.w * 0.5625;
        r = fit({ x: slot.x, y: slot.y + (slot.h - h) / 2, w, h });
        // keep clear of the screens already placed: slide down or up, else shrink
        const blocked = (q) => placed.some((o) => hits(q, o));
        if (blocked(r)) {
          const found = [-1, 1].flatMap((d) => Array.from({ length: 40 }, (_, k) => fit({ ...r, y: r.y + d * (k + 1) * 12 }))).find((q) => !blocked(q));
          if (found) r = found;
          else { let q = r; while (blocked(q) && q.h > MIN_H) q = { ...q, w: q.w * 0.9, h: q.h * 0.9 }; r = q; }
        }
      }
      s.rect = r;
      if (!s.user) placed.push(r);
      if (!s.el.classList.contains("moving")) apply(s);
    });
  }
  addEventListener("resize", place);

  // ---- pausing: a hidden tab, or a card open
  const stopped = () => document.hidden || host.sectionOpen();
  function applyPause() {
    const now = stopped();
    if (now === paused) return;
    paused = now;
    root.classList.toggle("paused", paused);
    for (const s of screens) hold(s, paused);
  }
  document.addEventListener("visibilitychange", applyPause);

  const api = {
    show(rec) { const s = target(); fill(s, rec, true); place(); },
    set(i, rec) { const s = screens[i]; if (!s || i >= live()) return; fill(s, rec, true); place(); },
    // the screen under a point, or -1
    at(x, y) { return screens.findIndex((s) => s.rec && !s.el.hidden && x >= s.rect.x && x <= s.rect.x + s.rect.w && y >= s.rect.y && y <= s.rect.y + s.rect.h); },
    aim(i) { screens.forEach((s) => s.el.classList.toggle("aim", s.i === i)); },
    dragging(on) { root.classList.toggle("dragging", on); },
    hung: () => new Set(screens.filter((s) => s.rec).map((s) => s.rec.id)),
    step(dt) {
      applyPause();
      place();
      if (paused) return;
      clock += dt;
      const n = live();
      // starting by themselves, one at a time
      if (single) return;
      const empty = screens.slice(0, n).find((s) => !s.rec && !s.closed);
      if (empty && clock > startAt) {
        startAt = clock + SETTINGS.start_gap_s;
        const rec = random(pool());
        if (rec) { fill(empty, rec, false); place(); }
      }
      // then one unpicked screen changes every rotate_s / (screens on show)
      if (REDUCED || isDocked()) return;
      const swappable = screens.slice(0, n).filter((s) => s.rec && (!s.picked || !SETTINGS.keep_picks));
      if (!swappable.length || screens.slice(0, n).some((s) => !s.rec && !s.closed)) return;
      rotateAt += dt;
      if (rotateAt >= SETTINGS.rotate_s) {
        rotateAt = 0;
        const s = oldest(swappable), rec = random(pool());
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
      for (const s of screens) unload(s);
      root.remove();
    },
  };
  root.style.setProperty("--glow", SETTINGS.glow);
  return api;
}
