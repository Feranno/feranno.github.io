// ================================================================
// MAIN: starts everything. Read this file first.
// ================================================================

import { initPanel, openSection } from "./panel.js";
import { SECTIONS } from "./content.js";
import { placeLists } from "./lists.js";

// 0. Put the links list where js/lists.js says (a page, inside thoughts, or
//    its own sphere), before the menu and spheres are built from SECTIONS.
placeLists(SECTIONS);
import { createScene } from "./scene.js";
import { initLogo } from "./logo.js";
import { initWonder } from "./wonder.js";
import { initEverything } from "./everything.js";
import { initBoring } from "./boring.js";
import { initGrid } from "./grid.js";
import { initScrollSections } from "./scroll-sections.js";
import { initLayers } from "./layers.js";
import { initStillness } from "./stillness.js";
import { initInput } from "./input.js";
import { initTheme } from "./theme.js";


// 1. The menu, panel and popup. Plain HTML, works on every browser.
initPanel();

// 2. The midnight/light switch.
initTheme();

// 3. The 3D scene. If the browser can't do WebGL (old device, disabled
//    graphics), skip it: the menu still opens every section.
let scene = null;
try {
  scene = createScene();
} catch (error) {
  console.warn("3D disabled: WebGL is not available.", error);
  document.body.classList.add("no-webgl");
}

// 4. Put the canvas behind the page, connect the mouse, start animating.
// The logo: press it for the next of the three marks (js/logo.js)
initLogo();
// "wonder" in the motto churns into "press h"
initWonder(scene);
// "Thauma" shows every palette at once (EXPERIMENT)
initEverything(scene);

if (scene) {
  document.body.prepend(scene.canvas);
  initInput(scene);
  addEventListener("resize", scene.resize);
  scene.start();
}

// 4b. H peels the spheres a layer at a time (js/layers.js); holding still
//     quiets everything and shows a line of writing (js/stillness.js)
initLayers(scene);
initStillness(scene);
// Boring mode: the fifth shape, a plain index instead of spheres (js/boring.js)
const boring = initBoring(scene);
// The background: grid, world lines or mycelium, under the palette name (js/grid.js)
initGrid(scene);

// A deliberate scroll moves to the next section (js/scroll-sections.js)
initScrollSections(boring);

// 5. A link can open a section directly: feranno.github.io/?open=anime
const asked = new URLSearchParams(location.search).get("open");
const opening = SECTIONS.find((section) => section.name === asked);
if (opening) openSection(opening);
