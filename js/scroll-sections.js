// ================================================================
// SECTION KEYS AND PAGER: scrolling only scrolls. Moving between sections is
// the menu, the keys, or the pager at the end of each page:
//   ← prev · 3/6 · next →
//
//   keys   ← → previous / next section (→ from home opens the first, ← from
//          the first goes home), 1–6 jump
//
// Boring mode (js/boring.js) is one long page of leaf cards or saved links, so this
// stays out of its way. Off while a card's detail view is open.
// ================================================================

import { state } from "./state.js";
import { openSection, goHome, sectionFromMenu } from "./panel.js";

// boring: boring mode's controls (js/boring.js), if it's on the page
export function initScrollSections(boring) {
  const order = () => [...document.querySelectorAll("nav button")].map(sectionFromMenu).filter(Boolean);
  const isBoring = () => Boolean(boring?.on?.());

  function step(to) {
    if (!to || to === state.current) return;
    if (to === "home") goHome(); else openSection(to);
    scrollTo({ top: 0, behavior: "instant" });
  }

  // keys: ← → step through the sections, 1–6 jump
  addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    if (isBoring() || document.body.classList.contains("mapmode") || document.querySelector("dialog[open]")) return;   // the plain index, the map and the detail view have their own keys
    if (e.target.closest?.("input, textarea, select, [contenteditable]")) return;
    const list = order(), i = list.indexOf(state.current);
    let to, key = e.key;
    // concentric arcs run right to left (the first section is outermost), so ← → swap there
    if (document.querySelector('[data-look="concentric arcs"][aria-pressed="true"]')) key = key === "ArrowLeft" ? "ArrowRight" : key === "ArrowRight" ? "ArrowLeft" : key;
    if (key === "ArrowRight") to = list[i + 1];     // from home i is -1: the first section
    else if (key === "ArrowLeft") to = i < 0 ? undefined : i === 0 ? "home" : list[i - 1];
    else if (/^[1-9]$/.test(e.key)) to = list[+e.key - 1];
    else return;
    e.preventDefault();
    step(to);
  });
}
