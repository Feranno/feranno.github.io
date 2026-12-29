// ================================================================
// TOUR: the opening, a guided tour on the live page (the plan the captain approved, FEGI-347). Each beat puts a ring on a
// real control, does what that control does, and waits: the visitor presses Next (or Back, or Skip). The route is
// js/tour-plan.js, the words (empty slots for a caption and a key hint per beat) js/tour-text.js, the styles css/style.css,
// "Guided tour".
//
// The tour presses the page's own controls, so it moves the visitor's real page. Any real press, wheel or key outside the tour's
// own controls ends it. While the ⌘K lookup is open the page behind it is inert, so the tour's layer moves into that dialog.
// It opens by itself only on a desktop first visit to the plain address; the replay entry (bottom left; in the header beside
// the music button at 800 px and narrower) brings it back, and the phone route skips the Links beats.
// ================================================================

import { TEXT } from "./tour-text.js";
import { route, isPhone, step } from "./tour-plan.js";

const SEEN = "tour-seen";
const el = (tag, attrs = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  n.append(...kids);
  return n;
};
const svg = (d) => { const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); s.innerHTML = d; return s; };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
// A press the way a pointer makes one: the page reads the pointer events before the click (a bare click() leaves the section it opens unmarked)
const press = (n) => {
  const q = n.getBoundingClientRect();
  const o = { bubbles: true, cancelable: true, composed: true, clientX: q.left + q.width / 2, clientY: q.top + q.height / 2, button: 0, pointerId: 1, pointerType: "mouse", isPrimary: true };
  for (const t of ["pointermove", "pointerdown", "mousedown", "pointerup", "mouseup", "click"]) n.dispatchEvent(new (t.startsWith("pointer") ? PointerEvent : MouseEvent)(t, o));
};
const visible = (n) => { const b = n.getBoundingClientRect(); return b.width > 0 && b.height > 0; };

export function initTour() {
  if (window.top !== window) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const coarse = matchMedia("(pointer: coarse)");
  const phone = () => isPhone(innerWidth, coarse.matches);

  const entry = el("button", { type: "button", class: "tour-entry", "aria-label": TEXT.replayEntry });
  entry.append(svg('<path d="M8 5l11 7-11 7z"/>'));
  (document.querySelector(".looks-controls") ?? document.body).prepend(entry);
  let run = null;

  // the first visible element a target names; an array lists targets in order of preference
  const find = (t) => {
    if (Array.isArray(t)) { for (const x of t) { const n = find(x); if (n) return n; } return null; }
    return [...document.querySelectorAll(t.find)].find((n) => visible(n) && (t.text == null || n.textContent.trim() === t.text) && (t.has == null || n.textContent.toLowerCase().includes(t.has)) && !n.closest(".tour")) ?? null;
  };

  const stop = () => {
    if (!run) return;
    const r = run;
    run = null;
    r.token++;
    cancelAnimationFrame(r.raf);
    for (const [type, fn] of r.stoppers) document.removeEventListener(type, fn, true);
    removeEventListener("resize", r.onResize);
    r.root.remove();
    entry.hidden = false;
  };

  function start() {
    stop();
    entry.hidden = true;
    try { sessionStorage.setItem(SEEN, "1"); } catch {}
    const beats = route(phone());
    const r = { i: 0, token: 0, stoppers: [], beats };
    run = r;

    const ring = el("div", { class: "tour-ring", "aria-hidden": "true" });
    const caption = el("p", { class: "tour-caption" });
    const keys = el("p", { class: "tour-keys" });
    const count = el("span", { class: "tour-count", "aria-live": "polite" });
    const button = (cls, glyph, name, fn) => { const b = el("button", { type: "button", class: `tour-btn ${cls}`, "aria-label": name, title: name }, glyph); b.addEventListener("click", fn); return b; };
    const bBack = button("tour-back", "‹", TEXT.back, () => go(-1));
    const bNext = button("tour-next", "›", TEXT.next, () => go(1));
    const bSkip = button("tour-skip", "✕", TEXT.skip, () => { stop(); entry.focus(); });
    const bar = el("div", { class: "tour-bar" }, caption, keys, el("div", { class: "tour-row" }, bBack, count, bNext, bSkip));
    const root = el("section", { class: "tour", "aria-label": TEXT.region }, ring, bar);
    r.root = root;
    document.body.append(root);
    root.tabIndex = -1;
    // keys inside the tour belong to it: the lookup dialog would otherwise take Enter on a button as its own
    root.addEventListener("keydown", (e) => {
      e.stopPropagation();
      if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
      else if (e.key === "Escape") { e.preventDefault(); stop(); entry.focus(); }
    });
    for (const type of ["pointerdown", "pointerup", "mousedown", "mouseup", "touchstart", "touchend", "click", "wheel"]) root.addEventListener(type, (e) => e.stopPropagation());   // a press on the tour is not a press on the page

    // ---- where the tour sits: the lookup dialog is modal, so while it is open the tour lives inside it
    const home = () => {
      const d = document.querySelector("dialog.keys-palette[open]");
      const host = d ?? document.body;
      if (root.parentNode !== host) host.append(root);
    };
    const palette = () => document.querySelector("dialog.keys-palette");
    const closeScreens = () => document.querySelector(".ys-closeall")?.click();

    // ---- the ring follows its target (the page scrolls and re-lays out under it)
    const place = () => {
      if (run !== r) return;
      const b = r.beats[r.i];
      const n = b && r.shown ? find(b.ring) : null;
      if (!n) ring.style.opacity = "0";
      else {
        const q = n.getBoundingClientRect(), w = Math.max(44, q.width + 12), h = Math.max(44, q.height + 12);
        Object.assign(ring.style, { opacity: "1", left: `${q.left + q.width / 2 - w / 2}px`, top: `${q.top + q.height / 2 - h / 2}px`, width: `${w}px`, height: `${h}px` });
      }
      r.raf = requestAnimationFrame(place);
    };

    // ---- a beat: show its words and ring, then do what its control does
    const until = async (get, token, ms = 2500) => {
      for (let t = 0; t < ms; t += 100) { const n = get(); if (n) return n; await wait(100); if (r.token !== token) return null; }
      return get();
    };
    const actions = async (list, token) => {
      for (const a of list) {
        if (r.token !== token || run !== r) return;
        if (a.click) {
          const n = await until(() => find(a.click), token);   // a control the page is still building, or a list still filling in
          if (!n) continue;
          n.scrollIntoView({ block: "nearest", behavior: "instant" });
          await wait(reduced.matches ? 0 : a.after ?? 450);   // `after`: a press that removes its own ring waits longer, so the ring shows first
          if (r.token !== token) return;
          press(find(a.click) ?? n);
          await wait(350);
        } else if (a.type) {
          const input = document.querySelector(".keys-palette input");
          if (!input) continue;
          for (let k = 1; k <= a.type.length && r.token === token; k++) {
            input.value = a.type.slice(0, k);
            input.dispatchEvent(new Event("input", { bubbles: true }));
            await wait(reduced.matches ? 0 : 140);
          }
        } else if (a.enter) {
          const input = document.querySelector(".keys-palette[open] input");
          input?.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }));
          await wait(350);
        }
        home();
      }
    };
    const open = async (i) => {
      const token = ++r.token;
      r.i = i;
      const b = r.beats[i];
      r.shown = false;
      // each beat starts from a clean page: an open lookup closes and the link screens close, unless this beat continues them
      if (b.id !== "thoughts") { const d = palette(); if (d?.open) d.close(); }
      if (b.id !== "close" && b.id !== "thoughts" && b.id !== "imagination" && b.id !== "fiction") closeScreens();
      home();
      const words = TEXT.captions[b.id] ?? "", hint = TEXT.keys[b.id === "lookup" && phone() ? "lookupPhone" : b.id] ?? "";
      caption.textContent = words; caption.hidden = !words;
      keys.textContent = hint; keys.hidden = !hint;
      count.textContent = `${i + 1} / ${r.beats.length}`;
      bBack.disabled = i === 0;
      r.shown = true;
      await actions(b.do, token);
      home();
    };
    const go = (dir) => {
      const j = step(r.i, r.beats.length, dir);
      if (j === null) { stop(); entry.focus(); return; }
      if (j === r.i && dir < 0) return;
      open(j);
    };

    // ---- stopping: a real press, wheel or key outside the tour's own controls
    const inside = (e) => e.target instanceof Node && e.target !== root && root.contains(e.target);   // the root holds focus after it opens: a key there still counts as the visitor's
    const onReal = (e) => { if (e.isTrusted && !inside(e)) stop(); };
    const onKey = (e) => {
      if (!e.isTrusted || inside(e)) return;
      if (["Tab", "Shift", "Control", "Alt", "Meta"].includes(e.key)) return;   // Tab to reach the controls
      stop();
    };
    for (const [type, fn] of [["pointerdown", onReal], ["wheel", onReal], ["keydown", onKey]]) {
      document.addEventListener(type, fn, true);
      r.stoppers.push([type, fn]);
    }
    r.onResize = () => {};
    root.focus({ preventScroll: true });
    r.raf = requestAnimationFrame(place);
    open(0);
  }

  entry.addEventListener("click", start);

  // Opens by itself only on a desktop first visit to the plain address; a link to a page, a phone, reduced motion
  // or a reload within the visit leaves the replay entry alone.
  const deepLinked = location.hash.length > 1 || [...new URLSearchParams(location.search).keys()].length > 0;
  let seen = false;
  try { seen = Boolean(sessionStorage.getItem(SEEN)); } catch {}
  if (!phone() && !reduced.matches && !deepLinked && !seen) start();
}
