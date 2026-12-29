// ================================================================
// TOUR: the guided tour, an option beside the opening montage. It never plays by itself: the visitor starts it from its
// entry (a route glyph in the header row, left of the search control). Each beat dims the page
// around one real control, puts a ring on it, does what that control does, and waits: the visitor presses Next (or Back,
// or Skip). The route is js/tour-plan.js, the words js/tour-text.js, the styles css/tour.css (loaded here, so the
// Lists and Imagination pages, which have their own styles, draw the tour the same way).
//
// The route crosses pages (the site, imagination/, lists/, and back): the beat it is on is kept for the visit
// (sessionStorage "tour-at") while the next page loads, and that page's initTour picks it up. Scrolling, presses and keys
// on the page never end the tour; only Skip, Escape or Next on the last beat do.
// ================================================================

import { TEXT } from "./tour-text.js";
import { route, isPhone, step, pageOf, pathOf, placeholder, nameOf } from "./tour-plan.js";

const AT = "tour-at";
const ROOT = new URL("../", import.meta.url);   // the site root: this file is js/tour.js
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
const kept = () => { try { const v = sessionStorage.getItem(AT); return v == null ? null : Number(v); } catch { return null; } };
const keep = (i) => { try { if (i == null) sessionStorage.removeItem(AT); else sessionStorage.setItem(AT, String(i)); } catch {} };

// A tour in progress on another page of the route is picking up here (js/montage.js then leaves the opening alone)
export const tourResuming = () => kept() != null;

export function initTour({ entry: withEntry = true } = {}) {
  if (window.top !== window || isPhone(innerWidth, matchMedia("(pointer: coarse)").matches)) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const coarse = matchMedia("(pointer: coarse)");
  const phone = () => isPhone(innerWidth, coarse.matches);
  const here = pageOf(location.pathname, ROOT.pathname);

  // the styles, with this file's cache tag
  const css = el("link", { rel: "stylesheet", href: new URL(`../css/tour.css${new URL(import.meta.url).search}`, import.meta.url).href });
  document.head.append(css);

  let entry = null;
  if (withEntry) {
    entry = el("button", { type: "button", class: "tour-entry", "aria-label": TEXT.entry, title: TEXT.entry });
    entry.append(svg('<circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8.2 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.8"/>'));
    entry.hidden = true;
    css.addEventListener("load", () => { if (!run) entry.hidden = false; }, { once: true });   // no unstyled flash
    (document.querySelector(".looks-controls") ?? document.body).prepend(entry);
    entry.addEventListener("click", () => start(0));
  }
  let run = null;

  // the first visible element a target names; an array lists targets in order of preference
  const find = (t) => {
    if (!t) return null;
    if (Array.isArray(t)) { for (const x of t) { const n = find(x); if (n) return n; } return null; }
    return [...document.querySelectorAll(t.find)].find((n) => visible(n) && (t.text == null || n.textContent.trim() === t.text) && (t.has == null || n.textContent.toLowerCase().includes(t.has)) && !n.closest(".tour")) ?? null;
  };

  const stop = () => {
    if (!run) return;
    const r = run;
    run = null;
    document.body.classList.remove("touring");
    r.token++;
    keep(null);
    cancelAnimationFrame(r.raf);
    document.removeEventListener("keydown", r.onKey, true);
    r.root.remove();
    if (entry) { entry.hidden = false; entry.focus({ preventScroll: true }); }
  };

  function start(first) {
    stop();
    if (entry) entry.hidden = true;
    const beats = route(phone());
    const r = { i: first, token: 0, beats, target: null };
    run = r;
    document.body.classList.add("touring");

    const ring = el("div", { class: "tour-ring", "aria-hidden": "true" });
    const fade = el("div", { class: "tour-fade", "aria-hidden": "true" });
    const caption = el("p", { class: "tour-caption" });
    const keys = el("p", { class: "tour-keys" });
    const count = el("span", { class: "tour-count", "aria-live": "polite" });
    const button = (cls, glyph, name, fn) => { const b = el("button", { type: "button", class: `tour-btn ${cls}`, "aria-label": name, title: name }, glyph); b.addEventListener("click", fn); return b; };
    const bBack = button("tour-back", "‹", TEXT.back, () => go(-1));
    const bNext = button("tour-next", "›", TEXT.next, () => go(1));
    const bSkip = button("tour-skip", "✕", TEXT.skip, stop);
    const bar = el("div", { class: "tour-bar" }, caption, keys, el("div", { class: "tour-row" }, bBack, count, bNext, bSkip));
    const root = el("section", { class: "tour", "aria-label": TEXT.region }, ring, fade, bar);
    r.root = root;
    document.body.append(root);
    root.tabIndex = -1;
    // keys inside the tour belong to it: the lookup dialog would otherwise take Enter on a button as its own
    root.addEventListener("keydown", (e) => {
      e.stopPropagation();
      if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
      else if (e.key === "Escape") { e.preventDefault(); stop(); }
    });
    for (const type of ["pointerdown", "pointerup", "mousedown", "mouseup", "touchstart", "touchend", "click", "wheel"]) bar.addEventListener(type, (e) => e.stopPropagation());   // a press on the bar is not a press on the page
    // Escape on the page ends the tour too, unless a dialog takes it first (the lookup closes on Escape)
    r.onKey = (e) => { if (e.key === "Escape" && e.isTrusted && !document.querySelector("dialog[open]")) stop(); };
    document.addEventListener("keydown", r.onKey, true);

    // ---- where the tour sits: the lookup dialog is modal, so while it is open the tour lives inside it
    const home = () => {
      if (run !== r) return;   // a press still settling after the tour ended must not bring it back
      const host = document.querySelector("dialog.keys-palette[open]") ?? document.body;
      if (root.parentNode !== host) host.append(root);
    };
    const palette = () => document.querySelector("dialog.keys-palette");
    const closeScreens = () => document.querySelector(".ys-closeall")?.click();

    // ---- the ring follows its target (the page scrolls and re-lays out under it); the page around it is dimmed
    const place = () => {
      if (run !== r) return;
      const n = r.shown ? find(r.target) : null;
      ring.classList.toggle("none", !n);
      if (!n) Object.assign(ring.style, { left: `${innerWidth / 2}px`, top: `${innerHeight / 2}px`, width: "0px", height: "0px" });
      else {
        const q = n.getBoundingClientRect(), w = Math.max(44, q.width + 12), h = Math.max(44, q.height + 12);
        Object.assign(ring.style, { left: `${q.left + q.width / 2 - w / 2}px`, top: `${q.top + q.height / 2 - h / 2}px`, width: `${w}px`, height: `${h}px` });
        // the bar moves to the top while the ring is low on the screen, so it never covers what the beat shows
        const low = q.top + q.height / 2 > innerHeight * 0.62;
        root.classList.toggle("bar-top", low);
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
        if (r.token !== token || run !== r) return false;
        if (a.click) {
          const n = await until(() => find(a.click), token);   // a control the page is still building, or a list still filling in
          if (!n) continue;
          n.scrollIntoView({ block: "nearest", behavior: "instant" });
          await wait(reduced.matches ? 0 : a.after ?? 450);   // `after`: a press that removes its own ring waits longer, so the ring shows first
          if (r.token !== token) return false;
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
        } else if (a.wait) {
          await wait(reduced.matches ? 0 : a.wait);
        } else if (a.enter) {
          const input = document.querySelector(".keys-palette[open] input");
          input?.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }));
          await wait(reduced.matches ? 0 : a.after ?? 350);
        }
        home();
      }
      return r.token === token && run === r;
    };
    const words = (b, i) => {
      const n = r.beats.length, said = TEXT.captions[b.id] ?? "";
      caption.textContent = said || placeholder(b, i, n, phone());
      caption.classList.toggle("slot", !said);
      const kid = b.id === "lookup" && phone() ? "lookupPhone" : b.id;
      const hint = TEXT.keys[kid];
      keys.hidden = hint == null;                                // only beats with a key have a key-hint slot
      keys.textContent = hint || `[key hint · ${nameOf(b, phone())}]`;
      keys.classList.toggle("slot", !hint);
      count.textContent = `${i + 1} / ${n}`;
      bBack.disabled = i === 0;
    };
    // a beat on another page: ring the control that leads there, then load that page; the tour goes on when it loads
    const leave = async (b, i, dir, token) => {
      if (dir > 0 && b.via) {
        if (b.via.before && !(await actions(b.via.before, token))) return;
        r.target = b.via.ring;
        await until(() => find(b.via.ring), token, 1500);
        if (r.token !== token) return;
        find(b.via.ring)?.scrollIntoView({ block: "nearest", behavior: "instant" });
        await wait(reduced.matches ? 300 : 1100);
        if (r.token !== token) return;
      }
      keep(i);
      location.assign(new URL(pathOf(b.page), ROOT).href);
    };
    const open = async (i, dir = 1) => {
      const token = ++r.token;
      r.i = i;
      const b = r.beats[i];
      r.shown = false;
      words(b, i);
      // each beat starts from a clean page: an open lookup closes and the link screens close, unless this beat continues them
      if (!b.keepPalette) { const d = palette(); if (d?.open) d.close(); }
      if (!b.keepScreens) closeScreens();
      home();
      r.target = b.ring;
      r.shown = true;
      if (b.page !== here) { await leave(b, i, dir, token); return; }
      keep(i);   // a reload picks up here
      await actions(b.do, token);
      home();
    };
    const go = (dir) => {
      const j = step(r.i, r.beats.length, dir);
      if (j === null) { stop(); return; }
      if (j === r.i) return;
      open(j, dir);
    };

    root.focus({ preventScroll: true });
    r.raf = requestAnimationFrame(place);
    open(first);
  }

  // A tour that loaded this page picks up at its beat, if the beat belongs here; otherwise it is over
  const at = kept();
  if (at != null) {
    const b = route(phone())[at];
    if (b && b.page === here) start(at);
    else keep(null);
  }
}
