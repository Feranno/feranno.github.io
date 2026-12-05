// ================================================================
// GRID: the page's background, chosen by the word under the palette name in
// the top-right. Like the palette, pressing it rolls to the next:
//   grid      the still grid of squares (css/style.css)
//   floor     the grid tipped back into a floor that glides toward you,
//             with mycelium growing on it
//   world lines  a line per section with a light for every thing in it
//   mycelium  threads that grow along the grid from where you rest (the default)
// (floor's look: css/style.css; world lines and the mycelium: js/environment.js).
// Shift-press, or the left arrow, goes back. Lasts for the visit;
// ?grid=flat (or floor, worldlines) opens on another.
// Off the dial, still in the code: "dotted" (js/scene.js, "Floor"); add it
// back to KINDS to use it.
// Picking boring mode with Thauma puts it back to the grid and hides it.
// ================================================================

import { initEnvironment } from "./environment.js";
import { ASKED } from "./config.js";

const KINDS = ["flat", "floor", "worldlines", "mycelium"];
const LABELS = { flat: "grid", worldlines: "world lines" };

export function initGrid(scene) {
  const now = document.querySelector("#grid-current");
  if (!now) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const asked = ASKED.get("grid");
  // (boring mode has no background: ?shape=boring opens on the grid)
  // mycelium unless the address asks for another (boring mode has no background)
  let kind = scene?.shape?.() === "boring" ? "flat" : (KINDS.includes(asked) ? asked : "mycelium");
  let rolling = null;
  const environment = initEnvironment(scene);

  function apply(k) {
    kind = k;
    if (k === "flat") delete document.documentElement.dataset.grid;
    else document.documentElement.dataset.grid = k;
    scene?.setGrid?.(k);
    environment.set(k);
    now.textContent = LABELS[k] ?? k;
    now.setAttribute("aria-label", `Background: ${LABELS[k] ?? k}. Press for the next one.`);
  }

  // the same roll as the palette name (js/theme.js)
  function turn(step) {
    apply(KINDS[(KINDS.indexOf(kind) + step + KINDS.length) % KINDS.length]);
    if (reduced || !now.animate) return;
    rolling?.cancel();
    rolling = now.animate(
      [{ transform: `translateY(${step > 0 ? "0.9em" : "-0.9em"}) rotateX(${step > 0 ? -70 : 70}deg)`, opacity: 0 }, { transform: "none", opacity: 1 }],
      { duration: 260, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" });
  }
  now.addEventListener("click", (e) => turn(e.shiftKey ? -1 : 1));
  now.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); turn(1); }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); turn(-1); }
  });
  // Choosing a shape in Thauma's orrery (js/everything.js), boring included,
  // puts the background back to the grid: the new shape is seen on its own
  addEventListener("world-chosen", () => { if (kind !== "flat") apply("flat"); });
  addEventListener("boring-on", () => { if (kind !== "flat") apply("flat"); });
  apply(kind);
}
