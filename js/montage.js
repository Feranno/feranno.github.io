// ================================================================
// MONTAGE: the opening. A pretend cursor drags out a panel in the left column; inside it an inert copy of this
// site (an iframe of index.html) is driven through the forward-only beats of js/montage-plan.js. Conan O'Brien
// appears only inside the copy, through its lookup. The copy is a panel in the look of the cloud's screens
// (js/screens.js, css ".yui-screen"): it drags by its bar, resizes by its corner and closes with its cross, which ends the montage.
//
// The copy is its own page: the pretend cursor clicks inside it and never touches the visitor's page, and the copy
// writes nothing to storage (js/montage-frame.js). Any real pointer press, wheel or key outside the montage's
// own panel stops it; replay brings it back. It starts only from a press on its entry, so the copy's
// sound button is allowed to turn sound on. Words: js/montage-text.js. Styles: css/style.css, "Opening montage".
// ================================================================

import { inMontage } from "./montage-frame.js";
import { TEXT } from "./montage-text.js";
const CONAN_TITLE = "Conan's Full Q&A At The Oxford Union | Conan Without Borders";   // the list record's title (js/lists.js)
import { SHOTS, shotAt, skipPast, clickAt, WAIT_S, DRAG_S, SETTLE_S, TOTAL_S, ease, isPhone, panelRect, dragAt, toViewport } from "./montage-plan.js";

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

export function initMontage({ looks } = {}) {
  if (inMontage || window.top !== window || isPhone(innerWidth, matchMedia("(pointer: coarse)").matches)) return;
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
    removeEventListener("sound-claim", r.pageClaim);
    removeEventListener("sound-mute", r.pageMute);
    removeEventListener("resize", r.onResize);
    r.headerWatch?.disconnect();
    for (const [type, fn] of r.stoppers) document.removeEventListener(type, fn, true);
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
    const root = el("section", { class: "montage", "aria-label": TEXT.region }, cover, marquee, P.cp.box, cap, cursor);
    r.root = root;
    document.body.prepend(root);   // first in the page's order, and the focus starting point (the page's own scripts focus a heading), so the first Tab reaches the controls
    root.tabIndex = -1;
    root.focus({ preventScroll: true });
    root.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.preventDefault(); stop(); entry.focus(); } });

    // ---- layout, moving and sizing (the cloud screens' way: drag the bar, drag the corner)
    const MIN = { cp: 320 };
    const fit = (k, p) => {
      const ratio = r.rect.virtual.h / r.rect.virtual.w;
      let w = Math.max(Math.min(p.w, MIN[k]), Math.min(p.w, innerWidth - 8));
      w = Math.min(w, (innerHeight - 8) / ratio);
      const h = w * ratio;
      return { x: Math.max(4, Math.min(innerWidth - 4 - w, p.x)), y: Math.max(4, Math.min(innerHeight - 4 - h, p.y)), w, h };
    };
    const apply = () => {
      const { cp } = r;
      Object.assign(frameWrap.style, { left: `${cp.x}px`, top: `${cp.y}px`, width: `${cp.w}px`, height: `${cp.h}px` });
      Object.assign(copy.style, { width: `${r.rect.virtual.w}px`, height: `${r.rect.virtual.h}px`, transform: `scale(${cp.w / r.rect.virtual.w})` });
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
    for (const k of ["cp"]) { gesture(k, P[k].bar, "move"); gesture(k, P[k].grip, "size"); }
    // closing a panel ends only what it holds; the last one closed ends the montage
    const closePanel = (k) => {
      P[k].box.hidden = true;
      { r.cpGone = true; cursor.hidden = true; cap.hidden = true; marquee.style.display = "none"; copy.remove(); }
      stop(); entry.focus();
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
      // A link that would open a new tab stays in the copy: a page of this site (the Imagination card) loads in the copy itself, another site's link does nothing
      w.addEventListener("click", (e) => {
        const a = e.target.closest?.("a[target=_blank]");
        if (!a) return;
        e.preventDefault();
        if (new URL(a.href).origin === w.location.origin) w.location.href = a.href;
      }, true);
      // The copy is a page of its own, so the sound slot is per window: its screen's claim goes out to the visitor's page as "montage-copy" (no other source claims under that label),
      // and the page's claims and M go into the copy. r.bridging marks an event this code is passing on, so it never comes back round.
      removeEventListener("sound-claim", r.pageClaim); removeEventListener("sound-mute", r.pageMute);   // a navigation inside the copy loads a new window: its listeners replace the old ones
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
      // A page the copy opens (a project's Document link, the Imagination card) shows in a dialog holding an iframe of that page: look there too
      const inner = [...d.querySelectorAll("dialog[open] iframe")].map((f) => { try { return f.contentDocument; } catch { return null; } }).filter(Boolean);
      for (const x of [d, ...inner]) {
        const n = [...x.querySelectorAll(sel)].find((n) => visible(n) && (text == null || n.textContent.trim() === text) && (has == null || n.textContent.toLowerCase().includes(has)));
        if (n) return n;
      }
      return null;
    };
    // where a node's window sits inside the copy's own window
    const offsetOf = (n) => {
      let x = 0, y = 0, w = n.ownerDocument.defaultView;
      while (w && w !== win() && w.frameElement) { const b = w.frameElement.getBoundingClientRect(); x += b.left; y += b.top; w = w.parent; }
      return { x, y };
    };
    // the element a point of the copy (its own pixels) lands on, going down through iframes
    const hitIn = (px, py) => {
      let d = doc(), el = d?.elementFromPoint(px, py);
      while (el && el.tagName === "IFRAME") {
        const b = el.getBoundingClientRect(), inner = (() => { try { return el.contentDocument; } catch { return null; } })();
        if (!inner) break;
        px -= b.left; py -= b.top;
        const next = inner.elementFromPoint(px, py);
        if (!next) break;
        el = next;
      }
      return el;
    };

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
    let next = 0, tween = null, scrolling = null, pos = { x: 0, y: 0 }, shown = "";
    const setPaused = (on) => {
      r.paused = on;
      const b = bPause;
      b.textContent = on ? "▶" : "⏸";
      const name = on ? TEXT.resume : TEXT.pause;
      b.setAttribute("aria-label", name); b.title = name;
      b.setAttribute("aria-pressed", String(on));
    };
    bPause.setAttribute("aria-pressed", "false");
    // the arrow's tip (5, 3 in its 24-unit drawing, drawn at 26 px) is the point that presses, so the drawing is shifted to put the tip on it
    const place = (p) => { pos = p; cursor.style.transform = `translate(${p.x - 5.4}px, ${p.y - 3.25}px)`; };
    const moveTo = (target, dur) => {
      const d = reduced.matches ? 0 : dur;
      tween = { from: { ...pos }, to: target, t0: r.t, dur: d };   // `to` is a function: the cursor aims at where the control is now, not where it was when the step began
      if (d === 0) { place(target()); tween = null; }
    };
    // A short copy (a phone's) shows only part of the page: scroll the copy's own window, never the visitor's (no scrollIntoView),
    // so the target sits above the copy's bottom section row (about 60 px) and the cursor never points at nothing.
    const bringIntoView = (n) => {
      if (n.ownerDocument !== doc()) return;   // inside a page's dialog: that page lays itself out
      if (n.closest(".site-nav, .keys-palette, .yui-screens, #looks")) return;   // fixed to the copy's window (or in its top layer), so scrolling would only move the page behind it
      const w = win(), b = n.getBoundingClientRect(), top = 8, bottom = r.rect.virtual.h - 64;
      const by = b.bottom > bottom ? b.bottom - bottom : b.top < top ? b.top - top : 0;
      if (by) w.scrollBy({ top: by, behavior: "instant" });
    };
    const rectOf = (n) => { const b = n.getClientRects()[0] ?? n.getBoundingClientRect(), o = offsetOf(n); return toViewport(r.rect, o.x + b.left + b.width / 2, o.y + b.top + b.height / 2); };
    const pulse = () => { cursor.classList.add("press"); setTimeout(() => cursor.classList.remove("press"), 220); };
    const fire = (s) => {
      r.waited = 0;
      const d = s.dur ?? 0.8;
      if (s.leave) {
        const away = { x: r.rect.x + r.rect.w + 40, y: r.rect.y + r.rect.h * 0.5 };
        moveTo(() => away, d);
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
      const target = find(s.click ?? s.move ?? s.drag ?? s.scroll);
      if (!target) return;
      if (s.scroll) {
        // the page the copy shows (a project's popup) scrolls its own scroller until the control sits in the upper half of the copy; the cursor stays where it is
        let sc = target.parentElement;
        while (sc && !(sc.scrollHeight > sc.clientHeight + 4 && /auto|scroll/.test(target.ownerDocument.defaultView.getComputedStyle(sc).overflowY))) sc = sc.parentElement;
        scrolling = { sc: sc ?? target.ownerDocument.scrollingElement, from: sc ? sc.scrollTop : 0, spec: s.scroll, target, t0: r.t, dur: s.dur ?? 1 };
        return;
      }
      bringIntoView(target);
      const spec = s.click ?? s.move ?? s.drag;
      moveTo(() => rectOf(find(spec) ?? target), d);
      if (s.drag) {
        // press the control, drag the cursor sideways by dx (the copy's pixels) over `span`, let go: the speed number takes the drag as a mouse's
        later.push([clickAt(s), () => {
          pulse();
          const live = find(s.drag) ?? target, k = r.rect.w / r.rect.virtual.w, W = live.ownerDocument.defaultView, o = offsetOf(live);
          const ev = (type, cx) => live.dispatchEvent(new (type[0] === "p" ? W.PointerEvent : W.MouseEvent)(type, { bubbles: true, cancelable: true, view: W, button: 0, pointerId: 1, clientX: cx, clientY: (pos.y - r.rect.y) / k - o.y }));
          const x0 = pos.x;
          ev("pointerdown", (x0 - r.rect.x) / k - o.x);
          moveTo(() => ({ x: x0 + s.dx * k, y: pos.y }), s.span);
          for (let i = 1; i <= 14; i++) later.push([r.t + s.span * i / 14, () => ev("pointermove", (x0 + s.dx * k * i / 14 - r.rect.x) / k - o.x)]);
          later.push([r.t + s.span + 0.05, () => ev("pointerup", (x0 + s.dx * k - r.rect.x) / k - o.x)]);
        }]);
        return;
      }
      if (s.click) later.push([clickAt(s), () => {
        pulse();
        // Press what is under the cursor: the control only counts if the cursor really is on it. A miss is counted (root.dataset.misses) and still presses the control.
        const live = find(s.click) ?? target, k = r.rect.w / r.rect.virtual.w;
        const hit = hitIn((pos.x - r.rect.x) / k, (pos.y - r.rect.y) / k);
        const landed = Boolean(hit) && live.contains(hit), on = landed ? hit : live;
        if (!landed) root.dataset.misses = String(Number(root.dataset.misses ?? 0) + 1);
        // A whole press, not a bare click: the page's first landing holds the opening section (and undoes a section pressed within its first
        // 4 s) until it sees a pointer press, so a click with no pointerdown before it was lost (the missed Projects press).
        const W = on.ownerDocument.defaultView, o = offsetOf(on), at = { bubbles: true, cancelable: true, view: W, button: 0, clientX: (pos.x - r.rect.x) / k - o.x, clientY: (pos.y - r.rect.y) / k - o.y };
        for (const type of ["pointerdown", "mousedown", "pointerup", "mouseup"]) on.dispatchEvent(new (type[0] === "p" ? W.PointerEvent : W.MouseEvent)(type, at));
        on.click();
        r.waited = 0;
      }]);
    };
    // true while a step's control is not in the copy yet and it has waited under 5 s
    const holds = (st) => { const spec = st.click ?? st.move ?? st.drag ?? st.scroll; return Boolean(spec) && !find(spec) && (r.waited ?? 0) < 5; };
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
      // A step whose control is not on screen yet (the copy is loading another page, or the computer popup's diagram, which sap1.js
      // builds a moment after the popup opens) holds the clock, at most 5 s, so no step is skipped: it fires once its control is there
      const due = steps[next];
      const waiting = Boolean(due) && due.at <= r.t && holds(due);
      if (waiting && !r.paused) r.waited = (r.waited ?? 0) + dt;
      if (!r.paused && !r.done && gate && !waiting) r.t += dt;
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
      } else {
        marquee.style.display = "none";
        P.cp.box.classList.add("in");
        if (!r.begun) { r.begun = true; cursor.hidden = false; place(drag ? { x: rect.x + rect.w, y: rect.y + rect.h } : { x: rect.x + rect.w * 0.5, y: rect.y + rect.h * 0.5 }); }
        setShot(shotAt(t)?.id ?? "");
        // a due step whose control is missing waits here (the clock holds above) instead of firing at nothing and being dropped
        while (!r.cpGone && next < steps.length && steps[next].at <= t && !holds(steps[next])) fire(steps[next++]);
        for (let i = later.length - 1; i >= 0; i--) if (later[i][0] <= t) { const [, fn] = later.splice(i, 1)[0]; fn(); }
        if (scrolling) {
          const p = Math.min(1, (t - scrolling.t0) / scrolling.dur);
          // the goal is read live: the popup keeps laying out (images, the diagram) after the step starts, so a distance measured then lands short
          const live = find(scrolling.spec) ?? scrolling.target, goal = scrolling.sc.scrollTop + live.getBoundingClientRect().top - r.rect.virtual.h * 0.45;
          scrolling.sc.scrollTop = scrolling.from + (goal - scrolling.from) * ease(p);
          if (p >= 1) scrolling = null;
        }
        if (tween) {
          const p = tween.dur === 0 ? 1 : (t - tween.t0) / tween.dur;
          const e = ease(p), to = tween.to();
          place({ x: tween.from.x + (to.x - tween.from.x) * e, y: tween.from.y + (to.y - tween.from.y) * e });
          if (p >= 1) tween = null;
        }
        if (t >= TOTAL_S && !later.length && !r.done) {
          r.done = true; cursor.hidden = true; setShot("");
          // the copy's year screens are looping videos; the finished panel stays up, so they stop here
          for (const f of doc()?.querySelectorAll(".yui-screens iframe") ?? []) f.remove();
          // the ending: the real page opens the Conan Q&A in its own video screen (the route the lookup uses), which stays up after the panel closes
          let tries = 0;
          const openConan = () => {
            if (run !== r) return;
            if (!dispatchEvent(new CustomEvent("arc-link-list", { detail: "lists/" + CONAN_TITLE, cancelable: true })) || ++tries >= 25) return;
            setTimeout(openConan, 200);
          };
          if (looks && looks.look() !== "cloud") looks.go("cloud");   // the year-ring cloud holds the video screens; the other looks have none
          openConan();
          // the panel closes once the video's frame has loaded (0.6 s after), at the latest 3 s after the video opens, and at the earliest 1 s
          const t0 = performance.now(), close = () => { if (run === r) { stop(); entry.focus(); } };
          const watch = () => {
            if (run !== r) return;
            const f = document.querySelector(".yui-screens iframe"), el = performance.now() - t0;
            if (el >= 3000) return close();
            if (f && !f.dataset.mWatch) { f.dataset.mWatch = 1; f.addEventListener("load", () => setTimeout(close, Math.max(600, 1000 - (performance.now() - t0))), { once: true }); }
            setTimeout(watch, 150);
          };
          watch();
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
