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

export function initEverything(scene) {
  const button = document.querySelector(".motto-word");
  if (!button) return;
  const word = button.textContent;                 // "Thauma"
  const scramble = scrambler(button, 900);

  button.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") scramble(word); });
  button.addEventListener("focus", () => scramble(word));
  button.addEventListener("click", (e) => {
    if (e.detail) button.blur();
    scramble(word);
    if (!scene?.setEverything) return;
    const next = !scene.everything();
    if (next && scene.wonder()) document.querySelector(".motto-hint")?.click();   // one experiment at a time
    scene.setEverything(next);
    button.setAttribute("aria-pressed", String(next));
    if (!next) dispatchEvent(new Event("everything-closed"));   // js/layers.js starts its count over
  });
}
