// ================================================================
// GRID: the page's background. The still grid of squares (css/style.css)
// with mycelium growing on it: threads that grow along the grid from where
// you rest (js/environment.js). Boring mode has no background, just the grid
// hidden behind its index.
// (The 3D scene's dotted floor is still in js/scene.js, "Floor"; nothing turns it on.)
// ================================================================

import { initEnvironment } from "./environment.js";
import { openingLook, openingOverlays } from "./looks.js";

let overlays = openingOverlays();   // { grid, mycelium }, the picker's two toggles (js/looks.js)
let lines = openingLook().lines ?? null;
const BACKGROUND = () => lines ? kindOf(lines) : overlays.mycelium ? "mycelium" : "none";

// the world lines' layout a look picks → the environment's name for it
const kindOf = (layout) => "worldlines-" + layout;

export function initGrid(scene) {
  const environment = initEnvironment(scene);
  function apply(kind) {
    if (kind === "flat") delete document.documentElement.dataset.grid;
    else document.documentElement.dataset.grid = kind.startsWith("worldlines") ? "worldlines" : overlays.grid || kind === "mycelium" ? "grid" : "none";   // CSS: the flat grid shows on "grid" only
    scene?.setGrid?.(kind);
    environment.set(kind);
  }
  addEventListener("boring-on", () => apply("flat"));
  addEventListener("boring-off", () => apply(BACKGROUND()));
  // "world lines" in the look picker (js/looks.js) swaps mycelium for the lines
  addEventListener("worldlines-on", (e) => { lines = e.detail; apply(BACKGROUND()); });
  addEventListener("overlays", (e) => { overlays = e.detail; apply(scene?.shape?.() === "boring" ? "flat" : BACKGROUND()); });
  addEventListener("worldlines-off", () => { lines = null; apply(BACKGROUND()); });
  apply(scene?.shape?.() === "boring" ? "flat" : BACKGROUND());
}
