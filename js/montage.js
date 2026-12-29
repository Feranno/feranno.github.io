// ================================================================
// MONTAGE: the opening. A pretend cursor drags out a panel in the left column; inside it an inert copy of this
// site (an iframe of index.html) is driven through six shots (js/montage-plan.js); under it the requested YouTube
// video plays muted, with sound only when the visitor turns it on.
//
// The copy is its own page: the pretend cursor clicks inside it and never touches the visitor's page, and the copy
// writes nothing to storage (js/montage-frame.js). Any real pointer press, wheel or key outside the montage's
// own controls stops it (the panel and the player are removed, so the video's sound ends with them); replay
// brings it back. It never restarts by itself within a visit. Phones and reduced-motion visitors get only the
// replay entry. Words: js/montage-text.js. Styles: css/style.css, "Opening montage".
// Sound: the video claims the site's one sound slot ("sound-claim", as js/music.js and js/screens.js do) only
// when it is audible, goes quiet when another source claims, and M mutes it without reviving a displaced one.
// ================================================================

import { inMontage } from "./montage-frame.js";
import { TEXT, VIDEO } from "./montage-text.js";
import { SHOTS, shotAt, WAIT_S, DRAG_S, SETTLE_S, TOTAL_S, ease, isPhone, panelRect, dragAt, toViewport } from "./montage-plan.js";

const SEEN = "montage-seen";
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
  sound: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9c1.5 1.5 1.5 4.500 0 6M18.500 6.500c3 3 3 8 0 11"/>',
  mute: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9l5 6M21 9l-5 6"/>',
  replay: '<path d="M5 12a7 7 0 1 0 2.200-5.100"/><path d="M5 4v4h4"/>',
  skip: '<path d="M6 6l12 12M18 6L6 18"/>',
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
    try { sessionStorage.setItem(SEEN, "1"); } catch {}
    const r = { t: drag ? 0 : WAIT_S + DRAG_S + SETTLE_S, paused: false, last: performance.now(), began: performance.now(), done: false, rect: null, heard: false, displaced: false, mutedByM: false, failed: false, stoppers: [] };
    run = r;

    // ---- the pieces
    const marquee = el("div", { class: "montage-marquee" });
    const frameWrap = el("div", { class: "montage-frame", "aria-hidden": "true" });
    frameWrap.inert = true;
    const copy = el("iframe", { class: "montage-copy", src: `${location.pathname}?montage=1`, tabindex: "-1", title: "" });
    copy.setAttribute("data-montage", "1");
    frameWrap.append(copy);
    const cap = el("p", { class: "montage-caption" });
    const bar = el("div", { class: "montage-bar", role: "group", "aria-label": TEXT.region });
    const mk = (cls, glyph, name, fn) => {
      const b = el("button", { type: "button", class: `montage-btn ${cls}`, "aria-label": name, title: name });
      b.append(svg(glyph));
      b.addEventListener("click", fn);
      return b;
    };
    const bPause = mk("m-pause", G.pause, TEXT.pause, () => setPaused(!r.paused));
    const bSound = mk("m-sound", G.mute, TEXT.sound, () => (r.heard ? hush() : listen()));
    bSound.setAttribute("aria-pressed", "false");
    const bReplay = mk("m-replay", G.replay, TEXT.replay, () => start({ drag: !reduced.matches && !phone() }));
    const bSkip = mk("m-skip", G.skip, TEXT.skip, () => { stop(); entry.focus(); });
    bar.append(bPause, bSound, bReplay, bSkip);
    const yt = el("iframe", { class: "montage-video", title: TEXT.playerTitle, allow: "autoplay; encrypted-media; fullscreen", allowfullscreen: "" });
    const q = new URLSearchParams({ autoplay: "1", mute: "1", enablejsapi: "1", playsinline: "1", origin: location.origin });
    yt.src = `${YT}/embed/${VIDEO.id}?${q}`;
    const link = el("a", { class: "montage-link", href: VIDEO.url, target: "_blank", rel: "noopener" }, TEXT.playerTitle);
    link.hidden = true;
    const cursor = el("div", { class: "montage-cursor", "aria-hidden": "true" });
    cursor.innerHTML = CURSOR;
    cursor.hidden = true;
    // A press on the panel only closes the montage: the cover takes it and stops it before the page's own press
    // handlers on window (js/input.js opens whichever section's sphere is under the pointer). At 800 px and below
    // the page's reading column is full width and would show around the panel, so there the cover fills the
    // viewport in the page's colour (css "Opening montage").
    const cover = el("div", { class: "montage-cover", "aria-hidden": "true" });
    for (const type of ["pointerdown", "pointerup", "mousedown", "mouseup", "touchstart", "touchend"]) cover.addEventListener(type, (e) => e.stopPropagation());
    cover.addEventListener("click", (e) => { e.stopPropagation(); stop(); entry.focus(); });
    // a wheel, or a swipe the browser takes for scrolling (pointercancel), is the visitor scrolling the page: it stops the montage too. A touchmove alone does not, since a tap that slips a few pixels still has to reach the cover's click
    cover.addEventListener("wheel", (e) => { if (e.isTrusted) stop(); }, { passive: true });
    cover.addEventListener("pointercancel", (e) => { if (e.isTrusted) stop(); });
    const root = el("section", { class: "montage", "aria-label": TEXT.region }, cover, marquee, frameWrap, cap, bar, yt, link, cursor);
    r.root = root;
    document.body.prepend(root);   // first in the page's order, and the focus starting point (the page's own scripts focus a heading), so the first Tab reaches the controls
    root.tabIndex = -1;
    root.focus({ preventScroll: true });
    root.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.preventDefault(); stop(); entry.focus(); } });

    // ---- layout
    const layout = () => {
      // the fixed header (logo and the section nav column under it) stays visible, so the panel keeps clear of it
      const hb = document.querySelector("header")?.getBoundingClientRect();
      const rect = panelRect(innerWidth, innerHeight, phone(), innerWidth > 800 && hb ? { bottom: Math.ceil(hb.bottom), right: hb.right } : null);
      r.rect = rect;
      const k = rect.w / rect.virtual.w;
      Object.assign(cover.style, innerWidth <= 800 ? { left: "", top: "", width: "", height: "" } : { left: `${rect.x}px`, top: `${rect.y}px`, width: `${rect.w}px`, height: `${rect.h}px` });
      Object.assign(frameWrap.style, { left: `${rect.x}px`, top: `${rect.y}px`, width: `${rect.w}px`, height: `${rect.h}px` });
      Object.assign(copy.style, { width: `${rect.virtual.w}px`, height: `${rect.virtual.h}px`, transform: `scale(${k})` });
      Object.assign(bar.style, { left: `${rect.x}px`, top: `${rect.y - 44}px` });
      Object.assign(yt.style, { left: `${rect.x}px`, top: `${rect.y + rect.h + 12}px`, width: `${rect.player.w}px`, height: `${rect.player.h}px` });
      Object.assign(link.style, { left: `${rect.x}px`, top: `${rect.y + rect.h + 12 + rect.player.h + 2}px` });
      Object.assign(cap.style, { left: `${rect.x}px`, top: `${rect.y + rect.h - 40}px`, width: `${rect.w}px` });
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
    // The shots press the copy's sphere, which is built after the names row (js/main.js lazyScene), so wait for its canvas, or for
    // the layouts that never get one
    const ready = () => { const d = doc(); return Boolean(d?.querySelector(".names-tabs button") && (d.querySelector(".scene-canvas") || d.body.matches(".boring, .no-webgl"))); };
    copy.addEventListener("load", () => {
      const w = win();
      if (!w) return;
      w.open = () => null;
      w.addEventListener("click", (e) => { if (e.target.closest?.("a[target=_blank]")) e.preventDefault(); }, true);
    });
    const visible = (n) => { const b = n.getBoundingClientRect(); return b.width > 0 && b.height > 0; };
    const find = ({ find: sel, text }) => {
      const d = doc();
      if (!d) return null;
      return [...d.querySelectorAll(sel)].find((n) => visible(n) && (text == null || n.textContent.trim() === text)) ?? null;
    };

    // ---- the video
    const post = (msg) => yt.contentWindow?.postMessage(JSON.stringify(msg), YT);
    const command = (func) => post({ event: "command", func, args: "" });
    const paintSound = () => {
      bSound.setAttribute("aria-pressed", String(r.heard));
      bSound.replaceChildren(svg(r.heard ? G.sound : G.mute));
      const name = r.heard ? TEXT.soundOff : TEXT.sound;
      bSound.setAttribute("aria-label", name); bSound.title = name;
    };
    const claim = () => { dispatchEvent(new CustomEvent("sound-claim", { detail: "montage" })); };
    // The player reports its state a little behind a command; a report right after ours would undo it, so reports are ignored for a moment.
    const told = () => { r.quietUntil = performance.now() + 1500; };
    const listen = () => { told(); r.displaced = false; r.mutedByM = false; r.heard = true; claim(); command("unMute"); command("playVideo"); paintSound(); };
    const hush = () => { told(); r.heard = false; r.mutedByM = false; command("mute"); paintSound(); };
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
        if (audible && !r.heard) { r.displaced = false; r.heard = true; claim(); paintSound(); }
        else if (!audible && r.heard) { r.heard = false; paintSound(); }
      }
    };
    addEventListener("message", r.onMessage);
    const showLink = () => { link.hidden = false; };
    r.linkTimer = setTimeout(showLink, 8000);          // no word from the player: blocked or offline, so the link stands in
    r.onClaim = (e) => { if (e.detail !== "montage" && r.heard) { told(); r.displaced = true; r.mutedByM = false; r.heard = false; command("mute"); paintSound(); } };
    r.onMute = () => {
      if (r.heard) { told(); r.mutedByM = true; r.heard = false; command("mute"); paintSound(); }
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
    const steps = SHOTS.flatMap((s) => s.steps.map((st) => ({ ...st, shot: s.id }))).sort((a, b) => a.at - b.at);
    const later = [];                                      // [time, fn]
    let next = 0, tween = null, pos = { x: 0, y: 0 }, shown = "";
    const setPaused = (on) => {
      r.paused = on;
      const b = bPause;
      b.replaceChildren(svg(on ? G.play : G.pause));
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
      const w = win(), b = n.getBoundingClientRect(), top = 8, bottom = r.rect.virtual.h - 64;
      const by = b.bottom > bottom ? b.bottom - bottom : b.top < top ? b.top - top : 0;
      if (by) w.scrollBy({ top: by, behavior: "instant" });
    };
    const rectOf = (n) => { const b = n.getBoundingClientRect(); return toViewport(r.rect, b.left + b.width / 2, b.top + b.height / 2); };
    const pulse = () => { cursor.classList.add("press"); setTimeout(() => cursor.classList.remove("press"), 220); };
    // The scene reads window pointer events: a move lights the shell under the pointer, a press (down and up
    // in place) opens it. They go to the copy's canvas, in the copy's own pixels.
    const pointer = (x, y, press) => {
      const w = win(), c = doc()?.querySelector(".scene-canvas");
      if (!w || !c) return;
      const o = { clientX: x, clientY: y, bubbles: true, pointerId: 1, isPrimary: true, pointerType: "mouse", button: 0 };
      c.dispatchEvent(new w.PointerEvent("pointermove", o));
      if (press) { c.dispatchEvent(new w.PointerEvent("pointerdown", o)); c.dispatchEvent(new w.PointerEvent("pointerup", o)); }
    };
    const fire = (s) => {
      const d = s.dur ?? 0.8;
      if (s.leave) {
        moveTo({ x: r.rect.x + r.rect.w + 40, y: r.rect.y + r.rect.h * 0.5 }, d);
        later.push([r.t + d, () => { cursor.hidden = true; }]);
        return;
      }
      if (s.key === "palette") {
        const w = win();
        w?.dispatchEvent(new w.KeyboardEvent("keydown", { key: "k", metaKey: true, ctrlKey: true, bubbles: true, cancelable: true }));
        return;
      }
      if (s.key === "h") {
        const w = win();
        w?.dispatchEvent(new w.KeyboardEvent("keydown", { key: "h", bubbles: true, cancelable: true }));
        return;
      }
      if (s.key === "escape") { doc()?.querySelector(".keys-palette")?.close?.(); return; }
      if (s.type) {
        [...s.type].forEach((_, i) => later.push([r.t + i * s.per, () => {
          const input = doc()?.querySelector(".keys-palette input");
          if (!input) return;
          input.value = s.type.slice(0, i + 1);
          input.dispatchEvent(new (win().Event)("input", { bubbles: true }));
        }]));
        return;
      }
      if (s.move?.sphere || s.press) {
        const [fx, fy] = s.move?.sphere ?? s.press;
        moveTo(toViewport(r.rect, fx * r.rect.virtual.w, fy * r.rect.virtual.h), d);
        if (s.hover && tween) tween.hover = true;
        if (s.press) later.push([r.t + d + 0.1, () => { pulse(); pointer(fx * r.rect.virtual.w, fy * r.rect.virtual.h, true); }]);
        return;
      }
      const target = find(s.click ?? s.move);
      if (!target) return;
      bringIntoView(target);
      moveTo(rectOf(target), d);
      if (s.click) later.push([r.t + d + 0.1, () => {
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
      const t = r.t, rect = r.rect;
      const opening = WAIT_S + DRAG_S + SETTLE_S;
      if (t < opening) {
        const m = dragAt(t, rect);
        cursor.hidden = false;
        place(m.cursor);
        marquee.style.cssText = m.marquee ? `left:${m.marquee.x}px;top:${m.marquee.y}px;width:${m.marquee.w}px;height:${m.marquee.h}px` : "display:none";
        const shows = m.phase === "settle";
        frameWrap.classList.toggle("in", shows);
        bar.classList.toggle("in", shows);
        yt.classList.toggle("in", shows);
      } else {
        marquee.style.display = "none";
        frameWrap.classList.add("in"); bar.classList.add("in"); yt.classList.add("in");
        if (!r.begun) { r.begun = true; cursor.hidden = false; place(drag ? { x: rect.x + rect.w, y: rect.y + rect.h } : { x: rect.x + rect.w * 0.5, y: rect.y + rect.h * 0.5 }); }
        setShot(shotAt(t)?.id ?? "");
        while (next < steps.length && steps[next].at <= t) fire(steps[next++]);
        for (let i = later.length - 1; i >= 0; i--) if (later[i][0] <= t) { const [, fn] = later.splice(i, 1)[0]; fn(); }
        if (tween) {
          const p = tween.dur === 0 ? 1 : (t - tween.t0) / tween.dur;
          const e = ease(p);
          place({ x: tween.from.x + (tween.to.x - tween.from.x) * e, y: tween.from.y + (tween.to.y - tween.from.y) * e });
          if (tween.hover) { const k = rect.w / rect.virtual.w; pointer((pos.x - rect.x) / k, (pos.y - rect.y) / k, false); }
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

  entry.addEventListener("click", () => start({ drag: !reduced.matches && !phone() }));

  // Opens by itself only on a desktop first visit to the plain address; a link to a page, a phone, reduced motion
  // or a reload within the visit leaves the replay entry alone.
  const deepLinked = location.hash.length > 1 || [...new URLSearchParams(location.search).keys()].length > 0;
  let seen = false;
  try { seen = Boolean(sessionStorage.getItem(SEEN)); } catch {}
  if (!phone() && !reduced.matches && !deepLinked && !seen) start({ drag: true });
}
