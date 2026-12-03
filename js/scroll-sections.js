// ================================================================
// SCROLL THROUGH SECTIONS: scrolling moves between sections, in the menu's
// order (About first, then inward), without clicking.
//
//   home view        scrolling down opens the first section
//   inside a section the page scrolls as usual; once you're at the bottom,
//                    the next scroll down opens the next section; at the
//                    top, scrolling up opens the previous one (and from the
//                    first section, goes home)
//
// Boring mode (js/boring.js) works the same through its section tabs, with
// no home and no wrapping around.
//
// No pull and no cue. One guard: after a change, input is ignored until the
// wheel goes quiet, so one flick (and a trackpad's momentum after it) moves
// one section, not several. Off while a card's detail view is open, and
// inside anything that scrolls on its own.
// ================================================================

import { state } from "./state.js";
import { openSection, goHome, sectionFromMenu } from "./panel.js";

const QUIET_MS = 180;        // after a change, the wheel must be quiet this long before the next one
const MIN_SETTLE_MS = 500;   // and never sooner than this
const SWIPE = 60;            // touch: pixels of swipe past the edge that count as a scroll

// boring: boring mode's controls (js/boring.js), if it's on the page
export function initScrollSections(boring) {
  const order = () => [...document.querySelectorAll("nav button")].map(sectionFromMenu).filter(Boolean);
  const isBoring = () => Boolean(boring?.on?.());
  let lastEvent = 0, earliest = 0;

  // where a scroll in this direction goes: a section, "home", or nothing
  function destination(d) {
    if (isBoring()) {                                  // a section index; no home, no wrapping around
      const j = boring.index() + d;
      return j >= 0 && j < boring.count ? { boring: j } : null;
    }
    const list = order(), i = list.indexOf(state.current);
    if (!state.current) return d > 0 ? list[0] ?? null : null;
    if (d > 0) return list[i + 1] ?? null;
    return i <= 0 ? "home" : list[i - 1];
  }
  const atBottom = () => innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  const atTop = () => scrollY <= 1;

  function go(to) {
    if (to.boring !== undefined) boring.go(to.boring);
    else if (to === "home") goHome(); else openSection(to);
    scrollTo({ top: 0, behavior: "instant" });
    earliest = performance.now() + MIN_SETTLE_MS;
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

  function scrolled(amount, target) {                 // amount: >0 down, <0 up
    const now = performance.now(), gap = now - lastEvent;
    lastEvent = now;
    if (now < earliest) {                             // the flick that just changed the page
      if (gap < QUIET_MS) earliest = now + QUIET_MS;  // its momentum is still arriving: keep waiting
      return;
    }
    const d = Math.sign(amount);
    if (!d || belongsElsewhere(target, d)) return;
    if (d > 0 ? !atBottom() : !atTop()) return;       // the page still has room to scroll
    const to = destination(d);
    if (to) go(to);
  }

  addEventListener("wheel", (e) => {
    if (e.ctrlKey) return;                            // pinch-zoom on a trackpad
    scrolled(e.deltaY, e.target);
  }, { passive: true });

  // touch: a swipe past the edge (not on the spheres, where a swipe spins them)
  let touchY = null, travelled = 0;
  addEventListener("touchstart", (e) => {
    touchY = e.touches.length === 1 && e.target.tagName !== "CANVAS" ? e.touches[0].clientY : null;
    travelled = 0;
  }, { passive: true });
  addEventListener("touchmove", (e) => {
    if (touchY === null || e.touches.length !== 1) return;
    const y = e.touches[0].clientY;
    travelled += touchY - y;
    touchY = y;
    if (Math.abs(travelled) >= SWIPE) { scrolled(travelled, e.target); touchY = null; }
  }, { passive: true });
}
