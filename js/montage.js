// ================================================================
// MONTAGE: the opening. A pretend cursor drags out a panel in the left column; inside it an inert copy of this
// site (an iframe of index.html) is driven through the forward-only beats of js/montage-plan.js; under it the requested YouTube
// video plays muted. The copy and the video are two panels in the look of the cloud's screens (js/screens.js,
// css ".yui-screen"): each drags by its bar, resizes by its corner and closes on its own; the montage has no sound
// button of its own (the video's player has one; the copy's screen has its own, which the cursor presses).
//
// The copy is its own page: the pretend cursor clicks inside it and never touches the visitor's page, and the copy
// writes nothing to storage (js/montage-frame.js). Any real pointer press, wheel or key outside the montage's
// own panels stops it (the panels are removed, so the video's sound ends with them); replay
// brings it back. It starts only from a press on its entry, on every device, so the copy's sound button is allowed to turn sound on. Words: js/montage-text.js. Styles: css/style.css, "Opening montage".
// Sound: if the visitor turns it on in the player, the video claims the site's one sound slot ("sound-claim", as js/music.js and js/screens.js do) only
// when it is audible, goes quiet when another source claims, and M mutes it without reviving a displaced one.
// ================================================================

import { inMontage } from "./montage-frame.js";
import { TEXT, VIDEO } from "./montage-text.js";
import { SHOTS, shotAt, skipPast, clickAt, WAIT_S, DRAG_S, SETTLE_S, TOTAL_S, ease, isPhone, panelRect, dragAt, toViewport } from "./montage-plan.js";

const YT = "https://www.youtube.com";
const el = (tag, attrs = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  n.append(...kids);
  return n;
};
const svg = (d) => { const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); s.innerHTML = d; return s; };
const G = {
  play: '<path d="M8 5l11 7-11 7z"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  replay: '<path d="M5 12a7 7 0 1 0 2.200-5.100"/><path d="M5 4v4h4"/>',
};
const CURSOR = '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M5 3l14 8-6.200 1.800L9.500 19z" fill="#fff" stroke="#000" stroke-width="1.400" stroke-linejoin="round"/></svg>';

export function initMontage() {
  if (inMontage || window.top !== window) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const coarse = matchMedia("(pointer: coarse)");
  const phone = () => isPhone(innerWidth, coarse.matches);

  const entry = el("button", { type: "button", class: "montage-entry", "aria-label": TEXT.replayEntry });
  entry.append(svg(G.play));
  (document.querySelector(".looks-controls") ?? document.body).prepend(entry);   // on narrow screens it sits in the header beside the music button (css)
  let run = null;

  const stop = () => {
    if (!run) return;
    const r = run;
    run = null;
    cancelAnimationFrame(r.raf);
    removeEventListener("sound-claim", r.onClaim);
    removeEventListener("sound-mute", r.onMute);
    removeEventListener("sound-claim", r.pageClaim);
    removeEventListener("sound-mute", r.pageMute);
    removeEventListener("message", r.onMessage);
    removeEventListener("resize", r.onResize);
    r.headerWatch?.disconnect();
    for (const [type, fn] of r.stoppers) document.removeEventListener(type, fn, true);
    clearTimeout(r.linkTimer);
    r.root.remove();           // the frames go with it: the copy and the video end here
    entry.hidden = false;
  };

  function start({ drag }) {
    stop();
    entry.hidden = true;
    const r = { t: drag ? 0 : WAIT_S + DRAG_S + SETTLE_S, paused: false, last: performance.now(), began: performance.now(), done: false, rect: null, heard: false, displaced: false, mutedByM: false, failed: false, stoppers: [] };
    run = r;

    // ---- the pieces
    const marquee = el("div", { class: "montage-marquee" });
    // A panel is the cloud screens' markup (js/screens.js): a bar to drag by with its buttons, a body, a corner grip.
    const panel = (cls, ...buttons) => {
      const box = el("div", { class: `yui-screen montage-panel ${cls}` });
      const bar = el("div", { class: "ys-bar" }, el("span"));
      const body = el("div", { class: "ys-body" });
      const grip = el("div", { class: "ys-grip" });
      for (const [c, glyph, name, fn] of buttons) {
        const b = el("button", { type: "button", class: c, "aria-label": name, title: name }, glyph);
        b.addEventListener("click", fn);
        bar.append(b);
      }
      box.append(bar, body, grip);
      for (const type of ["pointerdown", "pointerup", "mousedown", "mouseup", "touchstart", "touchend", "click"]) box.addEventListener(type, (e) => e.stopPropagation());   // a press on a panel is not a press on the page
      return { box, bar, body, grip };
    };
    const P = {
      cp: panel("montage-copy-panel", ["m-pause", "⏸", TEXT.pause, () => setPaused(!r.paused)], ["m-replay", "↻", TEXT.replay, () => start({ drag: !reduced.matches && !phone() })], ["ys-x m-close", "×", TEXT.close, () => closePanel("cp")]),
      vp: panel("montage-video-panel", ["ys-x m-close", "×", TEXT.close, () => closePanel("vp")]),
    };
    P.cp.bar.querySelector(".m-pause").setAttribute("aria-pressed", "false");
    const bPause = P.cp.bar.querySelector(".m-pause");
    const frameWrap = P.cp.box;
    const copy = el("iframe", { class: "montage-copy", src: `${location.pathname}?montage=1`, tabindex: "-1", title: "" });
    copy.setAttribute("data-montage", "1");
    P.cp.body.inert = true;
    P.cp.body.append(copy);
    // swallows presses, wheel and swipes over the copy, so the pretend visitor's page is not the visitor's
    const shield = el("div", { class: "montage-shield" });
    shield.addEventListener("wheel", (e) => e.preventDefault(), { passive: false });
    P.cp.body.append(shield);
    const cap = el("p", { class: "montage-caption" });
    const yt = el("iframe", { class: "montage-video", title: TEXT.playerTitle, allow: "autoplay; encrypted-media; fullscreen", allowfullscreen: "" });
    const q = new URLSearchParams({ autoplay: "1", mute: "1", enablejsapi: "1", playsinline: "1", origin: location.origin });
    yt.src = `${YT}/embed/${VIDEO.id}?${q}`;
    P.vp.body.append(yt);
    const link = el("a", { class: "montage-link", href: VIDEO.url, target: "_blank", rel: "noopener" }, TEXT.playerTitle);
    link.hidden = true;
    const cursor = el("div", { class: "montage-cursor", "aria-hidden": "true" });
    cursor.innerHTML = CURSOR;
    cursor.hidden = true;
    // At 800 px and below the page's reading column is full width and would show around the panels, so there a
    // cover fills the viewport in the page's colour behind them (css "Opening montage"); a press on it only closes the montage.
    const cover = el("div", { class: "montage-cover", "aria-hidden": "true" });
    for (const type of ["pointerdown", "pointerup", "mousedown", "mouseup", "touchstart", "touchend"]) cover.addEventListener(type, (e) => e.stopPropagation());
    cover.addEventListener("click", (e) => { e.stopPropagation(); stop(); entry.focus(); });
    // a wheel, or a swipe the browser takes for scrolling (pointercancel), is the visitor scrolling the page: it stops the montage too. A touchmove alone does not, since a tap that slips a few pixels still has to reach the cover's click
    cover.addEventListener("wheel", (e) => { if (e.isTrusted) stop(); }, { passive: true });
    cover.addEventListener("pointercancel", (e) => { if (e.isTrusted) stop(); });
    const root = el("section", { class: "montage", "aria-label": TEXT.region }, cover, marquee, P.cp.box, cap, P.vp.box, link, cursor);
    r.root = root;
    document.body.prepend(root);   // first in the page's order, and the focus starting point (the page's own scripts focus a heading), so the first Tab reaches the controls
    root.tabIndex = -1;
    root.focus({ preventScroll: true });
    root.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.preventDefault(); stop(); entry.focus(); } });

    // ---- layout, moving and sizing (the cloud screens' way: drag the bar, drag the corner)
    const MIN = { cp: 320, vp: 356 };   // the video's embed needs at least 200 tall
    const fit = (k, p) => {
      const ratio = k === "vp" ? 9 / 16 : r.rect.virtual.h / r.rect.virtual.w;
      let w = Math.max(Math.min(p.w, MIN[k]), Math.min(p.w, innerWidth - 8));
      w = Math.min(w, (innerHeight - 8) / ratio);
      const h = w * ratio;
      return { x: Math.max(4, Math.min(innerWidth - 4 - w, p.x)), y: Math.max(4, Math.min(innerHeight - 4 - h, p.y)), w, h };
    };
    const apply = () => {
      const { cp, vp } = r;
      Object.assign(frameWrap.style, { left: `${cp.x}px`, top: `${cp.y}px`, width: `${cp.w}px`, height: `${cp.h}px` });
      Object.assign(copy.style, { width: `${r.rect.virtual.w}px`, height: `${r.rect.virtual.h}px`, transform: `scale(${cp.w / r.rect.virtual.w})` });
      Object.assign(P.vp.box.style, { left: `${vp.x}px`, top: `${vp.y}px`, width: `${vp.w}px`, height: `${vp.h}px` });
      Object.assign(link.style, { left: `${vp.x}px`, top: `${vp.y + vp.h + 2}px` });
      Object.assign(cap.style, { left: `${cp.x}px`, top: `${cp.y + cp.h - 40}px`, width: `${cp.w}px` });
      r.rect = { ...r.rect, x: cp.x, y: cp.y, w: cp.w, h: cp.h };   // the pretend cursor follows the copy wherever it is
    };
    const layout = () => {
      // the fixed header (logo and the section nav column under it) stays visible, so the panels start clear of it
      const hb = document.querySelector("header")?.getBoundingClientRect();
      const rect = panelRect(innerWidth, innerHeight, phone(), innerWidth > 800 && hb ? { bottom: Math.ceil(hb.bottom), right: hb.right } : null);
      r.rect = { ...r.rect, virtual: rect.virtual };
      r.home = { x: rect.x, y: rect.y, w: rect.w, h: rect.h };   // where the drag draws the panel
      r.cp = r.cpUser ? fit("cp", r.cp) : { ...r.home };
      r.vp = r.vpUser ? fit("vp", r.vp) : { x: rect.x, y: rect.y + rect.h + 12, w: rect.player.w, h: rect.player.h };
      apply();
    };
    const gesture = (k, handle, mode) => handle.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || e.target.closest("button")) return;
      e.preventDefault(); e.stopPropagation();
      handle.setPointerCapture(e.pointerId);
      const start = { ...r[k] }, px = e.clientX, py = e.clientY;
      root.classList.add("dragging"); P[k].box.classList.add("moving");
      const move = (ev) => {
        const dx = ev.clientX - px, dy = ev.clientY - py;
        r[k] = mode === "move" ? fit(k, { ...start, x: start.x + dx, y: start.y + dy }) : fit(k, { ...start, w: Math.max(MIN[k], start.w + dx) });
        r[k + "User"] = true;
        apply();
      };
      const end = () => {
        handle.removeEventListener("pointermove", move); handle.removeEventListener("pointerup", end); handle.removeEventListener("pointercancel", end);
        root.classList.remove("dragging"); P[k].box.classList.remove("moving");
      };
      handle.addEventListener("pointermove", move); handle.addEventListener("pointerup", end); handle.addEventListener("pointercancel", end);
    });
    for (const k of ["cp", "vp"]) { gesture(k, P[k].bar, "move"); gesture(k, P[k].grip, "size"); }
    // closing a panel ends only what it holds; the last one closed ends the montage
    const closePanel = (k) => {
      P[k].box.hidden = true;
      if (k === "vp") { yt.remove(); link.hidden = true; clearTimeout(r.linkTimer); r.vpGone = true; }
      else { r.cpGone = true; cursor.hidden = true; cap.hidden = true; marquee.style.display = "none"; copy.remove(); }
      if (r.cpGone && r.vpGone) { stop(); entry.focus(); }
    };
    r.onResize = layout;
    // the header's breadcrumb and section nav can still be settling at the first layout, and its width decides where a short window's panel starts
    const headerEl = document.querySelector("header");
    if (headerEl && typeof ResizeObserver === "function") { r.headerWatch = new ResizeObserver(layout); r.headerWatch.observe(headerEl); }
    addEventListener("resize", layout);
    layout();

    // ---- the copy: no tabs, ready when its first button exists
    const win = () => copy.contentWindow;
    const doc = () => { try { return copy.contentDocument; } catch { return null; } };
    // The shots click the copy's section list, which the copy builds right after load
    const ready = () => Boolean(doc()?.querySelector(".site-nav button"));
    copy.addEventListener("load", () => {
      const w = win();
      if (!w) return;
      w.open = () => null;
      w.addEventListener("click", (e) => { if (e.target.closest?.("a[target=_blank]")) e.preventDefault(); }, true);
      // The copy is a page of its own, so the sound slot is per window: its screen's claim goes out to the visitor's page as "montage-copy" ("montage" is the lower player's own label, which its handler skips, so that player would stay audible),
      // and the page's claims and M go into the copy. r.bridging marks an event this code is passing on, so it never comes back round.
      const pass = (win, event) => { r.bridging = true; try { win.dispatchEvent(event); } finally { r.bridging = false; } };
      r.copyClaim = (e) => { if (!r.bridging) pass(window, new CustomEvent("sound-claim", { detail: "montage-copy" })); };
      r.pageClaim = (e) => { if (!r.bridging) pass(w, new w.CustomEvent("sound-claim", { detail: e.detail })); };
      r.pageMute = () => { if (!r.bridging) pass(w, new w.CustomEvent("sound-mute")); };
      w.addEventListener("sound-claim", r.copyClaim);
      addEventListener("sound-claim", r.pageClaim);
      addEventListener("sound-mute", r.pageMute);
    });
    const visible = (n) => { const b = n.getBoundingClientRect(); return b.width > 0 && b.height > 0; };
    const find = ({ find: sel, text, has }) => {
      const d = doc();
      if (!d) return null;
      return [...d.querySelectorAll(sel)].find((n) => visible(n) && (text == null || n.textContent.trim() === text) && (has == null || n.textContent.toLowerCase().includes(has))) ?? null;
    };

    // ---- the video
    const post = (msg) => yt.contentWindow?.postMessage(JSON.stringify(msg), YT);
    const command = (func) => post({ event: "command", func, args: "" });
    const listen = () => { told(); r.displaced = false; r.mutedByM = false; r.heard = true; claim(); command("unMute"); command("playVideo"); };
    const claim = () => { dispatchEvent(new CustomEvent("sound-claim", { detail: "montage" })); };
    // The player reports its state a little behind a command; a report right after ours would undo it, so reports are ignored for a moment.
    const told = () => { r.quietUntil = performance.now() + 1500; };
    yt.addEventListener("load", () => post({ event: "listening", id: 1 }));
    r.onMessage = (e) => {
      if (e.origin !== YT || e.source !== yt.contentWindow) return;
      let d;
      try { d = JSON.parse(e.data); } catch { return; }
      if (d.event === "onError") showLink();
      if (d.event === "onReady" || d.event === "initialDelivery" || d.event === "infoDelivery") clearTimeout(r.linkTimer);
      // the player's own sound button counts too: audible means the site's sound slot is ours
      if (d.event === "infoDelivery" && typeof d.info?.muted === "boolean" && performance.now() > (r.quietUntil ?? 0)) {
        const audible = !d.info.muted;
        if (audible && !r.heard) { r.displaced = false; r.heard = true; claim(); }
        else if (!audible && r.heard) { r.heard = false; }
      }
    };
    addEventListener("message", r.onMessage);
    const showLink = () => { link.hidden = false; };
    r.linkTimer = setTimeout(showLink, 8000);          // no word from the player: blocked or offline, so the link stands in
    r.onClaim = (e) => { if (e.detail !== "montage" && r.heard) { told(); r.displaced = true; r.mutedByM = false; r.heard = false; command("mute"); } };
    r.onMute = () => {
      if (r.heard) { told(); r.mutedByM = true; r.heard = false; command("mute"); }
      else if (r.mutedByM && !r.displaced) listen();   // M again; a source that took the sound since is not revived
    };
    addEventListener("sound-claim", r.onClaim);
    addEventListener("sound-mute", r.onMute);

    // ---- stopping: a real press, wheel or key outside the montage's own controls
    const inside = (e) => e.target instanceof Node && e.target !== root && root.contains(e.target);   // the root holds focus after it opens: a key there still counts as the visitor's
    const onReal = (e) => { if (e.isTrusted && !inside(e)) stop(); };
    const onKey = (e) => {
      if (!e.isTrusted || inside(e)) return;
      if (["Tab", "Shift", "Control", "Alt", "Meta", "m", "M"].includes(e.key)) return;   // Tab to reach the controls; M is the sound key
      stop();
    };
    for (const [type, fn] of [["pointerdown", onReal], ["wheel", onReal], ["keydown", onKey]]) {
      document.addEventListener(type, fn, true);
      r.stoppers.push([type, fn]);
    }

    // ---- the clock, the cursor and the steps
    // a phone's replay skips the shots marked desktopOnly: no steps, and the clock jumps over them
    const skipped = (id) => phone() && SHOTS.find((s) => s.id === id)?.desktopOnly;
    const steps = SHOTS.filter((s) => !skipped(s.id)).flatMap((s) => s.steps.map((st) => ({ ...st, shot: s.id }))).sort((a, b) => a.at - b.at);
    const later = [];                                      // [time, fn]
    let next = 0, tween = null, pos = { x: 0, y: 0 }, shown = "";
    const setPaused = (on) => {
      r.paused = on;
      const b = bPause;
      b.textContent = on ? "▶" : "⏸";
      const name = on ? TEXT.resume : TEXT.pause;
      b.setAttribute("aria-label", name); b.title = name;
      b.setAttribute("aria-pressed", String(on));
      command(on ? "pauseVideo" : "playVideo");
    };
    bPause.setAttribute("aria-pressed", "false");
    const place = (p) => { pos = p; cursor.style.transform = `translate(${p.x}px, ${p.y}px)`; };
    const moveTo = (target, dur) => {
      const d = reduced.matches ? 0 : dur;
      tween = { from: { ...pos }, to: target, t0: r.t, dur: d };
      if (d === 0) { place(target); tween = null; }
    };
    // A short copy (a phone's) shows only part of the page: scroll the copy's own window, never the visitor's (no scrollIntoView),
    // so the target sits above the copy's bottom section row (about 60 px) and the cursor never points at nothing.
    const bringIntoView = (n) => {
      if (n.closest(".site-nav, .keys-palette, .yui-screens, #looks")) return;   // fixed to the copy's window (or in its top layer), so scrolling would only move the page behind it
      const w = win(), b = n.getBoundingClientRect(), top = 8, bottom = r.rect.virtual.h - 64;
      const by = b.bottom > bottom ? b.bottom - bottom : b.top < top ? b.top - top : 0;
      if (by) w.scrollBy({ top: by, behavior: "instant" });
    };
    const rectOf = (n) => { const b = n.getBoundingClientRect(); return toViewport(r.rect, b.left + b.width / 2, b.top + b.height / 2); };
    const pulse = () => { cursor.classList.add("press"); setTimeout(() => cursor.classList.remove("press"), 220); };
    const fire = (s) => {
      const d = s.dur ?? 0.8;
      if (s.leave) {
        moveTo({ x: r.rect.x + r.rect.w + 40, y: r.rect.y + r.rect.h * 0.5 }, d);
        later.push([r.t + d, () => { cursor.hidden = true; }]);
        return;
      }
      if (s.key === "enter") {
        const i = doc()?.querySelector(".keys-palette[open] input");
        i?.dispatchEvent(new (win().KeyboardEvent)("keydown", { key: "Enter", bubbles: true, cancelable: true }));
        return;
      }
      if (s.type) {
        [...s.type].forEach((_, i) => later.push([r.t + i * s.per, () => {
          const input = doc()?.querySelector(".keys-palette input");
          if (!input) return;
          input.value = s.type.slice(0, i + 1);
          input.dispatchEvent(new (win().Event)("input", { bubbles: true }));
        }]));
        return;
      }
      const target = find(s.click ?? s.move);
      if (!target) return;
      bringIntoView(target);
      moveTo(rectOf(target), d);
      if (s.click) later.push([clickAt(s), () => {
        pulse();
        (find(s.click) ?? target).click();
      }]);
    };
    const setShot = (id) => {
      if (shown === id) return;
      shown = id;
      const words = TEXT.captions[id] ?? "";
      cap.textContent = words;
      cap.hidden = !words;
    };

    const frame = (now) => {
      if (run !== r) return;
      const dt = Math.min(0.1, (now - r.last) / 1000);
      r.last = now;
      // the shots wait for the copy to finish loading (at most 9 s after the start), so a slow load never plays them to nobody
      const gate = r.t < 2.3 || ready() || now - r.began > 9000;
      if (!r.paused && !r.done && gate) r.t += dt;
      r.t = skipPast(r.t, phone());
      const t = r.t, rect = r.home;
      if (r.cpGone) { cursor.hidden = true; r.raf = requestAnimationFrame(frame); return; }   // the copy is closed: nothing left to show
      const opening = WAIT_S + DRAG_S + SETTLE_S;
      if (t < opening) {
        const m = dragAt(t, rect);
        cursor.hidden = false;
        place(m.cursor);
        marquee.style.cssText = m.marquee ? `left:${m.marquee.x}px;top:${m.marquee.y}px;width:${m.marquee.w}px;height:${m.marquee.h}px` : "display:none";
        const shows = m.phase === "settle";
        P.cp.box.classList.toggle("in", shows);
        P.vp.box.classList.toggle("in", shows);
      } else {
        marquee.style.display = "none";
        P.cp.box.classList.add("in"); P.vp.box.classList.add("in");
        if (!r.begun) { r.begun = true; cursor.hidden = false; place(drag ? { x: rect.x + rect.w, y: rect.y + rect.h } : { x: rect.x + rect.w * 0.5, y: rect.y + rect.h * 0.5 }); }
        setShot(shotAt(t)?.id ?? "");
        while (!r.cpGone && next < steps.length && steps[next].at <= t) fire(steps[next++]);
        for (let i = later.length - 1; i >= 0; i--) if (later[i][0] <= t) { const [, fn] = later.splice(i, 1)[0]; fn(); }
        if (tween) {
          const p = tween.dur === 0 ? 1 : (t - tween.t0) / tween.dur;
          const e = ease(p);
          place({ x: tween.from.x + (tween.to.x - tween.from.x) * e, y: tween.from.y + (tween.to.y - tween.from.y) * e });
          if (p >= 1) tween = null;
        }
        if (t >= TOTAL_S && !later.length && !r.done) {
          r.done = true; cursor.hidden = true; setShot("");
          // the copy's year screens are looping videos; the finished panel stays up, so they stop here
          for (const f of doc()?.querySelectorAll(".yui-screens iframe") ?? []) f.remove();
        }
      }
      r.raf = requestAnimationFrame(frame);
    };
    r.raf = requestAnimationFrame(frame);
  }

  // The montage starts only from a press on this entry, which is also what lets the copy's sound button turn sound on: browsers allow
  // sound only on a page the visitor has pressed. Nothing opens by itself, on any device.
  entry.addEventListener("click", () => start({ drag: !reduced.matches && !phone() }));
}
