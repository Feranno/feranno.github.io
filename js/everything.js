// ================================================================
// EVERYTHING EVERYWHERE ALL AT ONCE (EXPERIMENT): the headword of the motto,
// "Thauma".
//
// Point at it and its letters churn through Greek and old symbols and settle
// back into "Thauma". Press it and all five palettes' spheres (cell, light,
// titanium, forest, sea glass) are shown at once; press it again to bring the
// spheres back. They appear as five small worlds on a ring: js/scene.js,
// "Everything Everywhere All at Once".
// Styles: css/style.css, ".motto-word".
// ================================================================

import { scrambler } from "./wonder.js";
import { previewPalette, revertPalette, choosePalette } from "./theme.js";

export function initEverything(scene) {
  const button = document.querySelector(".motto-word");
  if (!button) return;
  const word = button.textContent;                 // "Thauma"
  const scramble = scrambler(button, 900);

  button.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") scramble(word); });
  button.addEventListener("focus", () => scramble(word));
  // Pointing at a world previews its palette on the page; pressing one makes
  // it the base and folds the worlds back into the spheres, now in that palette
  // (js/input.js finds the world under the pointer).
  addEventListener("world-hover", (e) => { if (e.detail) previewPalette(e.detail); else revertPalette(); });
  addEventListener("world-chosen", (e) => {
    choosePalette(e.detail);
    if (scene?.everything?.()) toggle();
  });

  function toggle() {
    scramble(word);
    if (!scene?.setEverything) return;
    const next = !scene.everything();
    if (next && scene.wonder()) document.querySelector(".motto-hint")?.click();   // one experiment at a time
    scene.setEverything(next);
    button.setAttribute("aria-pressed", String(next));
    if (!next) { revertPalette(); dispatchEvent(new Event("everything-closed")); }   // js/layers.js starts its count over
  }
  button.addEventListener("click", (e) => {
    if (e.detail) button.blur();
    toggle();
  });
}
