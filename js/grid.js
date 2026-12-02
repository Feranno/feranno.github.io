// ================================================================
// GRID: the background grid's look, chosen by the word under the palette
// name in the top-right. Like the palette, pressing it rolls to the next:
//   flat    the original still grid (the default)
//   floor   the grid tipped back into a floor that glides toward you
//   dotted  a dotted floor inside the 3D scene, turning with the spheres
//   grazers, world lines, mycelium   living backgrounds (js/environment.js)
// Shift-press, or the left arrow, goes back. Lasts for the visit;
// ?grid=floor (or any of the others) opens on one.
//   Looks       css/style.css, "The grid" (flat and floor)
//   Dotted      js/scene.js, "Floor"
// ================================================================

// grazers, worldlines, mycelium: living backgrounds (js/environment.js). The
// dial rolls through KINDS; ARCHIVED ones open only from the address (?grid=chart).
const KINDS = ["flat", "floor", "dotted", "grazers", "worldlines", "mycelium"];
const ARCHIVED = ["chart"];
const LABELS = { worldlines: "world lines" };

import { initEnvironment } from "./environment.js";

export function initGrid(scene) {
  const now = document.querySelector("#grid-current");
  if (!now) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const asked = new URLSearchParams(location.search).get("grid");
  let kind = KINDS.includes(asked) || ARCHIVED.includes(asked) ? asked : "flat";
  let rolling = null;
  const environment = initEnvironment(scene);

  function apply(k) {
    kind = k;
    if (k === "flat") delete document.documentElement.dataset.grid;
    else document.documentElement.dataset.grid = k;
    scene?.setGrid?.(k);
    environment.set(k);
    now.textContent = LABELS[k] ?? k;
    now.setAttribute("aria-label", `Grid: ${LABELS[k] ?? k}. Press for the next one.`);
  }

  // the same roll as the palette name (js/theme.js)
  function turn(step) {
    apply(KINDS[(Math.max(0, KINDS.indexOf(kind)) + step + KINDS.length) % KINDS.length]);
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
  apply(kind);
}
