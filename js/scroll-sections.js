// ================================================================
// SECTION KEYS AND PAGER: scrolling only scrolls. Moving between sections is
// the menu, the keys, or the pager at the end of each page:
//   ← prev · 3/6 · next →
//
//   keys   ← → previous / next section (→ from home opens the first, ← from
//          the first goes home), 1–6 jump
//
// Boring mode (js/boring.js) is one long page of every section, so this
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

  // the pager, at the end of the open page
  const main = document.querySelector("main");
  const pager = document.createElement("div");
  pager.className = "pager";
  pager.setAttribute("role", "navigation");
  pager.setAttribute("aria-label", "Pages");
  const prev = document.createElement("button"), next = document.createElement("button");
  const count = document.createElement("span");
  prev.type = next.type = "button";
  pager.append(prev, count, next);
  main.append(pager);
  const label = (s) => s.label ?? s.name;
  function update() {
    const list = order(), i = list.indexOf(state.current);
    if (i < 0) return;
    const before = i === 0 ? "home" : list[i - 1], after = list[i + 1];
    prev.textContent = "← " + (before === "home" ? "home" : label(before));
    prev.onclick = () => step(before);
    count.textContent = `${i + 1}/${list.length}`;
    next.hidden = !after;
    next.textContent = after ? label(after) + " →" : "";
    next.onclick = () => step(after);
    main.append(pager);                              // keep it last, after any rebuilt content
  }
  new MutationObserver(update).observe(document.getElementById("section-title"), { childList: true, characterData: true, subtree: true });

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
    step(to);
  });
}
