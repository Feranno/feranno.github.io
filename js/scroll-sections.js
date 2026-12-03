// ================================================================
// SCROLL THROUGH SECTIONS: a deliberate scroll moves to the next section,
// in the menu's order (About first, then inward), without clicking.
//
//   home view        scrolling down opens the first section
//   inside a section the page scrolls as usual; once you're at the bottom,
//                    more scrolling pulls toward the next section; at the
//                    top, scrolling up pulls toward the previous one (and
//                    from the first section, back home)
//
// Boring mode (js/boring.js) works the same through its section tabs, with
// a lighter pull (PULL_BORING), no home and no wrapping around.
//
// Friction: the pull has to add up to PULL before anything changes, and it
// drains if you pause, so a stray flick or a trackpad's leftover momentum
// never changes the page. A hint at the bottom (or top) names where you're
// going and fills as you pull; at rest, at the bottom of a page, it waits
// there faintly as a cue. Touch works the same way with a longer swipe.
// Off while a card's detail view is open, and inside anything that scrolls
// on its own.
// ================================================================

import { state } from "./state.js";
import { openSection, goHome, sectionFromMenu } from "./panel.js";

const PULL = 360;            // pixels of scrolling past the edge before the section changes
const PULL_BORING = 180;     // boring mode: a lighter pull, since it's a plain list
const DRAIN_MS = 260;        // a pause this long starts emptying the pull
const SETTLE_MS = 700;       // after a change, ignore input until the wheel has been quiet this long
const TOUCH_GAIN = 2.2;      // a finger moves fewer pixels than a wheel, so it counts more

// boring: boring mode's controls (js/boring.js), if it's on the page
export function initScrollSections(boring) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const order = () => [...document.querySelectorAll("nav button")].map(sectionFromMenu).filter(Boolean);

  // the hint: where you're headed, with a line that fills as you pull
  const hint = document.createElement("div");
  hint.className = "scroll-hint";
  hint.setAttribute("aria-hidden", "true");
  hint.innerHTML = '<span class="scroll-hint-label"></span><span class="scroll-hint-bar"><i></i></span>';
  document.body.appendChild(hint);
  const label = hint.querySelector(".scroll-hint-label"), bar = hint.querySelector("i");

  let pull = 0, dir = 0, lastEvent = 0, settledUntil = 0, drainTimer = null;

  // where a pull in this direction would take you: a section, "home", or nothing
  const isBoring = () => Boolean(boring?.on?.());
  const pullNeeded = () => (isBoring() ? PULL_BORING : PULL);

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
  const nameOf = (to) => (to === "home" ? "home" : to.boring !== undefined ? boring.labelOf(to.boring) : (to.label ?? to.name));
  const atBottom = () => innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  const atTop = () => scrollY <= 1;

  function show() {
    if (pull <= 0) return rest();
    const to = destination(dir);
    if (!to) { hint.classList.remove("on", "rest"); return; }
    label.textContent = (dir > 0 ? "↓ " : "↑ ") + nameOf(to);
    bar.style.transform = `scaleX(${Math.min(1, pull / pullNeeded())})`;
    hint.classList.toggle("up", dir < 0);
    hint.classList.remove("rest");
    hint.classList.add("on");
  }
  // At rest: once you're at the bottom of the page (or on the home view), a
  // faint "↓ next" sits at the bottom edge, so it's clear you can keep going
  function rest() {
    const to = destination(1);
    const quiet = to && atBottom() && !document.querySelector("dialog[open]");
    hint.classList.toggle("on", Boolean(quiet));
    hint.classList.toggle("rest", Boolean(quiet));
    if (!quiet) return;
    label.textContent = "↓ " + nameOf(to);
    bar.style.transform = "scaleX(0)";
    hint.classList.remove("up");
  }
  function reset() { pull = 0; show(); }
  function drainSoon() {
    clearTimeout(drainTimer);
    drainTimer = setTimeout(function drain() {
      pull = Math.max(0, pull - pullNeeded() * 0.12);
      show();
      if (pull > 0) drainTimer = setTimeout(drain, 30);
    }, DRAIN_MS);
  }

  function go(to) {
    reset();
    if (to.boring !== undefined) boring.go(to.boring);
    else if (to === "home") goHome(); else openSection(to);
    scrollTo({ top: 0, behavior: "instant" });
    settledUntil = performance.now() + SETTLE_MS;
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

  function push(amount, target) {                    // amount: >0 down, <0 up, in pixels
    const now = performance.now();
    const gap = now - lastEvent;
    lastEvent = now;
    if (now < settledUntil) {                         // still the gesture that just changed the page
      if (gap < 120) settledUntil = now + 160;        // momentum keeps arriving: keep ignoring it
      return;
    }
    const d = Math.sign(amount);
    if (!d || belongsElsewhere(target, d)) return reset();
    if (d > 0 ? !atBottom() : !atTop()) return reset();   // the page still has room to scroll
    if (!destination(d)) return reset();
    if (d !== dir) { dir = d; pull = 0; }
    pull += Math.abs(amount);
    show();
    if (pull >= pullNeeded()) go(destination(d)); else drainSoon();
  }

  addEventListener("wheel", (e) => {
    if (e.ctrlKey) return;                            // pinch-zoom on a trackpad
    const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1;
    push(e.deltaY * unit, e.target);
  }, { passive: true });

  // touch: a long, deliberate swipe at the edge
  let touchY = null;
  addEventListener("touchstart", (e) => {
    // on the spheres a swipe spins them (js/input.js), so it doesn't pull
    touchY = e.touches.length === 1 && e.target.tagName !== "CANVAS" ? e.touches[0].clientY : null;
  }, { passive: true });
  addEventListener("touchmove", (e) => {
    if (touchY === null || e.touches.length !== 1) return;
    const y = e.touches[0].clientY;
    push((touchY - y) * TOUCH_GAIN, e.target);
    touchY = y;
  }, { passive: true });
  addEventListener("touchend", () => { touchY = null; drainSoon(); }, { passive: true });

  if (reduced) hint.classList.add("still");
  // keep the resting cue in step with scrolling and with sections opened by click
  addEventListener("scroll", () => { if (pull <= 0) rest(); }, { passive: true });
  addEventListener("resize", () => { if (pull <= 0) rest(); });
  setInterval(() => { if (pull <= 0) rest(); }, 400);
}
