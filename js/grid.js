// ================================================================
// GRID: the page's background. The still grid of squares (css/style.css)
// with mycelium growing on it: threads that grow along the grid from where
// you rest (js/environment.js). Boring mode has no background, just the grid
// hidden behind its index.
// (The 3D scene's dotted floor is still in js/scene.js, "Floor"; nothing turns it on.)
// ================================================================

import { initEnvironment } from "./environment.js";
import { openingLook } from "./looks.js";

const BACKGROUND = "mycelium";

// the world lines' layout a look picks ("field" is the original) → the environment's name for it
const kindOf = (layout) => !layout || layout === "field" ? "worldlines" : "worldlines-" + layout;

export function initGrid(scene) {
  const environment = initEnvironment(scene);
  function apply(kind) {
    if (kind === "flat") delete document.documentElement.dataset.grid;
    else document.documentElement.dataset.grid = kind.startsWith("worldlines") ? "worldlines" : kind;
    scene?.setGrid?.(kind);
    environment.set(kind);
  }
  addEventListener("boring-on", () => apply("flat"));
  addEventListener("boring-off", () => apply(BACKGROUND));
  addEventListener("map-on", () => apply("flat"));              // the map draws its own grid (js/map.js)
  addEventListener("map-off", () => apply(BACKGROUND));
  // "world lines" in the look picker (js/looks.js) swaps mycelium for the lines
  addEventListener("worldlines-on", (e) => apply(kindOf(e.detail)));
  addEventListener("worldlines-off", () => apply(BACKGROUND));
  apply(scene?.shape?.() === "boring" || openingLook().map ? "flat" : openingLook().lines ? kindOf(openingLook().lines) : BACKGROUND);
}
