// ================================================================
// SCROLL THROUGH SECTIONS: scrolling moves between sections, in the menu's
// order (About first, then inward), without clicking.
//
//   home view        scrolling down opens the first section
//   inside a section the page scrolls as usual; a scroll past the bottom
//                    opens the next section (its top, the panel rising from
//                    below), past the top the previous one (its bottom, the
//                    panel dropping from above); up from the first section
//                    goes home
//   keys             ← → previous / next section (→ from home opens the
//                    first, ← from the first goes home), 1–6 jump
//
// A wheel gesture is a run of wheel events in one direction with gaps under
// GESTURE_GAP. A gesture may change section only if the page already rested at
// that edge when it began, so a flick that scrolls to the end stops there, and
// at most once; the rest of that gesture is cancelled, so its trackpad
// momentum doesn't scroll the page it just opened. No pull and no cue.
//
// Boring mode (js/boring.js) is one long page of every section, so this
// stays out of its way. Off while a card's detail view is open, and inside
// anything that scrolls on its own.
// ================================================================

import { state } from "./state.js";
import { openSection, goHome, sectionFromMenu } from "./panel.js";

const GESTURE_GAP = 180;     // ms of quiet that ends a wheel gesture
const SWIPE = 60;            // touch: pixels of swipe past the edge that count as a scroll

// boring: boring mode's controls (js/boring.js), if it's on the page
export function initScrollSections(boring) {
  const order = () => [...document.querySelectorAll("nav button")].map(sectionFromMenu).filter(Boolean);
  const isBoring = () => Boolean(boring?.on?.());

  // where a scroll in this direction goes: a section, "home", or nothing
  function destination(d) {
    const list = order(), i = list.indexOf(state.current);
    if (!state.current) return d > 0 ? list[0] ?? null : null;
    if (d > 0) return list[i + 1] ?? null;
    return i <= 0 ? "home" : list[i - 1];
  }
  const atBottom = () => innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  const atTop = () => scrollY <= 1;
  const resting = (d) => (d > 0 ? atBottom() : atTop());

  // A scroll down opens the next page at its top, rising from below; a scroll
  // up opens the previous one at its bottom, dropping from above.
  function go(to, d) {
    if (to === "home") goHome(); else openSection(to, d > 0 ? "below" : "above");
    scrollTo({ top: d > 0 ? 0 : document.documentElement.scrollHeight, behavior: "instant" });
  }

  // Is this event somewhere it should scroll on its own: a dialog, or an
  // element that can still scroll further in that direction?
  function belongsElsewhere(target, d) {
    if (document.querySelector("dialog[open]")) return true;
    for (let el = target; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
      if (!(el instanceof HTMLElement)) continue;
      const oy = getComputedStyle(el).overflowY;
      if ((oy === "auto" || oy === "scroll") && el.scrollHeight > el.clientHeight + 1) {
        if (d > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0) return true;
      }
    }
    return false;
  }

  // The gesture in progress: its direction, when its last event came, whether
  // it may still change the section, and whether it has (then its events are cancelled).
  let dir = 0, last = -Infinity, may = false, changed = false;

  addEventListener("wheel", (e) => {
    if (e.ctrlKey) return;                            // pinch-zoom on a trackpad
    const d = Math.sign(e.deltaY);
    if (!d) return;
    const now = performance.now();
    if (now - last > GESTURE_GAP || d !== dir) {      // a new gesture: decide now, from where the page rests
      dir = d;
      changed = false;
      may = !isBoring() && !belongsElsewhere(e.target, d) && resting(d) && Boolean(destination(d));
    }
    last = now;
    if (changed) { e.preventDefault(); return; }      // momentum of the flick that changed the page
    if (!may) return;
    go(destination(d), d);
    changed = true;
    e.preventDefault();
  }, { passive: false });

  // touch: a swipe past the edge (not on the spheres, where a swipe spins them),
  // from a page that rested at that edge when the finger went down
  let touchY = null, travelled = 0, restedTop = false, restedBottom = false;
  addEventListener("touchstart", (e) => {
    touchY = e.touches.length === 1 && e.target.tagName !== "CANVAS" ? e.touches[0].clientY : null;
    travelled = 0;
    restedTop = atTop();
    restedBottom = atBottom();
  }, { passive: true });
  addEventListener("touchmove", (e) => {
    if (touchY === null || e.touches.length !== 1) return;
    const y = e.touches[0].clientY;
    travelled += touchY - y;
    touchY = y;
    if (Math.abs(travelled) < SWIPE) return;
    const d = Math.sign(travelled);
    touchY = null;                                    // one change per gesture
    if (isBoring() || belongsElsewhere(e.target, d) || !(d > 0 ? restedBottom : restedTop)) return;
    const to = destination(d);
    if (to) go(to, d);
  }, { passive: true });

  // keys: ← → step through the sections, 1–6 jump
  addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    if (isBoring() || document.querySelector("dialog[open]")) return;   // the plain index and the detail view have their own keys
    if (e.target.closest?.("input, textarea, select, [contenteditable]")) return;
    const list = order(), i = list.indexOf(state.current);
    let to;
    if (e.key === "ArrowRight") to = list[i + 1];     // from home i is -1: the first section
    else if (e.key === "ArrowLeft") to = i < 0 ? undefined : i === 0 ? "home" : list[i - 1];
    else if (/^[1-9]$/.test(e.key)) to = list[+e.key - 1];
    else return;
    e.preventDefault();
    if (!to || to === state.current) return;
    if (to === "home") goHome(); else openSection(to);
    scrollTo({ top: 0, behavior: "instant" });
  });
}
