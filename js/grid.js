// ================================================================
// GRID: the page's background. The still grid of squares (css/style.css)
// with mycelium growing on it: threads that grow along the grid from where
// you rest (js/environment.js). Boring mode has no background, just the grid
// hidden behind its index.
// (The 3D scene's dotted floor is still in js/scene.js, "Floor"; nothing turns it on.)
// ================================================================

import { initEnvironment } from "./environment.js";
import { openingLook, openingOverlays } from "./looks.js";

let overlays = openingOverlays();   // { grid, mycelium, dots }, the picker's toggles under more (js/looks.js)
let lines = openingLook().lines ?? null;
const BACKGROUND = () => lines ? kindOf(lines) : overlays.mycelium ? "mycelium" : "none";
const PLAIN = () => overlays.mycelium ? "mycelium" : "flat";   // plain index: mycelium behind its text if on, else no background

// the world lines' layout a look picks → the environment's name for it
const kindOf = (layout) => "worldlines-" + layout;

export function initGrid(scene) {
  const environment = initEnvironment(scene);
  // plain: the plain index keeps the flat grid behind it, whatever the grid toggle says
  function apply(kind, plain = false) {
    if (kind === "flat" || plain) delete document.documentElement.dataset.grid;
    else document.documentElement.dataset.grid = kind.startsWith("worldlines") ? "worldlines" : overlays.grid ? "grid" : "none";   // CSS: the flat grid shows on "grid" only
    // dots: their own layer (css/style.css), on wherever the toggle is on, except behind the world lines like the grid
    if (overlays.dots && !kind.startsWith("worldlines")) document.documentElement.dataset.dots = "on";
    else delete document.documentElement.dataset.dots;
    scene?.setGrid?.(plain ? "flat" : kind);
    environment.set(kind);
  }
  addEventListener("boring-on", () => apply(PLAIN(), true));
  addEventListener("boring-off", () => apply(BACKGROUND()));
  // "world lines" in the look picker (js/looks.js) swaps mycelium for the lines
  addEventListener("worldlines-on", (e) => { lines = e.detail; apply(BACKGROUND()); });
  addEventListener("overlays", (e) => { overlays = e.detail; const plain = scene?.shape?.() === "boring"; apply(plain ? PLAIN() : BACKGROUND(), plain); });
  addEventListener("worldlines-off", () => { lines = null; apply(BACKGROUND()); });
  const plain = scene?.shape?.() === "boring";
  apply(plain ? PLAIN() : BACKGROUND(), plain);
}
