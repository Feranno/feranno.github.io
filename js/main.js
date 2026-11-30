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
import { initInput } from "./input.js";
import { initTheme } from "./theme.js";
import { state } from "./state.js";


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
if (scene) {
  document.body.prepend(scene.canvas);
  initInput(scene);
  addEventListener("resize", scene.resize);
  scene.start();
}

// 5. The eye (experiment, js/eye.js): the spheres become an eye for a
//    moment, then go back. It appears only:
//      - once on a first visit,
//      - once after 15 s of stillness on the home view,
//      - when you click "Thauma" in the header (θαῦμα: wonder).
//    It leaves after 8 s without pointer movement, or melts back when a
//    section opens. The code loads only when it's first needed.
//    Address options: ?eye=nova|tide|verdant picks the palette (else they
//    take turns), ?eye=show shows it at once, ?eye=off turns it off.
if (scene) {
  const asked = new URLSearchParams(location.search).get("eye") ?? "";
  if (asked !== "off") {
    const ORDER = ["nova", "tide", "verdant"];
    let eye = null, turn = 0, lastMove = performance.now(), idleUsed = false;
    const load = () => (eye ??= import("./eye.js").then((m) => m.initEye(scene.parts, scene.onFrame)));
    const showEye = async () => {
      if (state.current) return;
      const e = await load();
      if (e.visible) return;
      e.show(ORDER.includes(asked) ? asked : ORDER[turn++ % ORDER.length]);
      lastMove = performance.now();
    };
    // first visit
    let seen = false;
    try { seen = localStorage.getItem("eye-seen") === "1"; localStorage.setItem("eye-seen", "1"); } catch {}
    if (!seen || asked) setTimeout(showEye, asked === "show" || ORDER.includes(asked) ? 600 : 1800);
    // "Thauma" in the header
    const word = document.querySelector(".motto-word");
    if (word) {
      word.setAttribute("role", "button");
      word.tabIndex = 0;
      word.title = "wonder";
      word.addEventListener("click", showEye);
      word.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); showEye(); } });
    }
    // stillness: show once after 15 s; while showing, leave after 8 s without movement
    for (const type of ["pointermove", "keydown", "wheel", "touchstart"]) addEventListener(type, () => { lastMove = performance.now(); }, { passive: true });
    setInterval(async () => {
      const still = (performance.now() - lastMove) / 1000;
      if (eye) { const e = await eye; if (e.visible && still > 8) e.hide(); }
      if (!idleUsed && !state.current && still > 15) { idleUsed = true; showEye(); }
    }, 1000);
  }
}

// 6. A link can open a section directly: feranno.github.io/?open=anime
const asked = new URLSearchParams(location.search).get("open");
const opening = SECTIONS.find((section) => section.name === asked);
if (opening) openSection(opening);
