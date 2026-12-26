// ================================================================
// WALK: going level by level through the tree (js/looks.js has the views).
// A row of buttons at the bottom of the page.
//   plain index   ↑ ↓ go to the level before / after: leaves, trunk, roots, in the order the
//                 page lists them. The direction button flips the walk to top down (the trunk,
//                 then the leaves). Shift ↑ ↓ do the same from the keyboard, since the bare
//                 arrows scroll the page. The ↓ on a heading walks on from that level, and is
//                 left out where the walk ends.
//   sections      the tone button regroups the sections' lines and list by tone
// Concentric arcs have no walk.
// Styles: css/style.css, "Walk".
// ================================================================

import { view } from "./state.js";
import { walkOrder, stepFrom } from "./views.js";

const el = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  e.append(...kids);
  return e;
};
// Every name the walk shows or a screen reader reads, placeholders for Feranno to write
const NAMES = { walk: "walk", leaves: "leaves", trunk: "trunk", roots: "roots", bottomUp: "bottom up", topDown: "top down", tone: "tone" };

// look(): the view the page is on; tone: { get(), set(on) }
export function initWalk({ look, tone }) {
  const prev = el("button", { type: "button" });
  const next = el("button", { type: "button" });
  const flip = el("button", { type: "button", "aria-pressed": "false" });
  const toneBtn = el("button", { type: "button", "aria-pressed": "false" }, NAMES.tone);
  const bar = el("div", { class: "walk", role: "group", "aria-label": NAMES.walk }, prev, next, flip, toneBtn);
  document.body.append(bar);

  // from `level` (the one on screen, unless a heading's ↓ names its own) by one step
  function step(by, level = view.level) {
    const to = stepFrom(walkOrder(view.topDown), level, by);
    if (to) dispatchEvent(new CustomEvent("walk-to", { detail: to }));
  }
  prev.addEventListener("click", () => step(-1));
  next.addEventListener("click", () => step(1));
  addEventListener("walk-on", (e) => step(1, e.detail));
  flip.addEventListener("click", () => { view.topDown = !view.topDown; refresh(); });
  toneBtn.addEventListener("click", () => { tone.set(!tone.get()); refresh(); });
  addEventListener("walk-seen", () => refresh());

  addEventListener("keydown", (e) => {
    if ((e.key !== "ArrowUp" && e.key !== "ArrowDown") || !e.shiftKey || e.metaKey || e.ctrlKey || e.altKey) return;
    if (look() !== "list" || e.target.closest?.("input, textarea, select, [contenteditable]")) return;
    if (document.querySelector("dialog[open]")) return;                       // the detail view has its own keys
    e.preventDefault();
    step(e.key === "ArrowDown" ? 1 : -1);
  });

  function refresh() {
    const now = look(), plain = now === "list", order = walkOrder(view.topDown);
    for (const [b, by, arrow] of [[prev, -1, "↑"], [next, 1, "↓"]]) {
      const to = plain ? stepFrom(order, view.level, by) : null;
      b.hidden = flip.hidden = !plain;
      b.disabled = !to;
      b.textContent = to ? `${arrow} ${NAMES[to]}` : arrow;
      if (to) b.setAttribute("aria-label", NAMES[to]); else b.removeAttribute("aria-label");
    }
    // a heading's ↓ shows only where the walk has a level after it
    for (const b of document.querySelectorAll(".b-through")) b.hidden = !stepFrom(order, b.dataset.level, 1);
    flip.textContent = view.topDown ? NAMES.topDown : NAMES.bottomUp;
    flip.setAttribute("aria-pressed", String(view.topDown));
    toneBtn.hidden = now !== "sections";
    toneBtn.setAttribute("aria-pressed", String(tone.get()));
    bar.hidden = now === "concentric arcs";
  }
  return refresh;
}
