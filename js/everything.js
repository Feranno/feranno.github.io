// ================================================================
// THAUMA: the headword of the motto switches between the wire spheres and
// boring mode (a plain index instead of spheres: js/boring.js).
//
// Point at it and its letters churn through Greek and old symbols and settle
// back into "Thauma". Press it: the spheres go away for the plain index.
// Press it again (or Esc) and the wire spheres come back.
// Colors stay with the palette menu in the top-right (js/theme.js).
// Styles: css/style.css, ".motto-word".
//
// (The orrery of five shapes it used to open is still in js/scene.js,
// "Thauma", with setEverything; nothing opens it now.)
// ================================================================

import { scrambler } from "./wonder.js";

export function initEverything(scene) {
  const button = document.querySelector(".motto-word");
  if (!button) return;
  const word = button.textContent;                 // "Thauma"
  const scramble = scrambler(button, 700);
  const boring = () => document.body.classList.contains("boring");

  button.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") scramble(word); });
  button.addEventListener("focus", () => scramble(word));

  function toggle() {
    if (!scene) { scramble(word); return; }
    if (boring()) {
      dispatchEvent(new Event("boring-off"));      // js/boring.js brings the wire spheres back
    } else {
      dispatchEvent(new CustomEvent("set-look", { detail: "wire" }));    // out of wonder, so wire is what comes back
      scene.setShape?.("boring");
      dispatchEvent(new CustomEvent("boring-on", { detail: "wire" }));   // and back to wire after
    }
    button.setAttribute("aria-pressed", String(boring()));
    scramble(word);
  }
  // boring mode can also end with Esc (js/boring.js)
  addEventListener("boring-off", () => button.setAttribute("aria-pressed", "false"));
  button.addEventListener("click", (e) => {
    if (e.detail) button.blur();
    toggle();
  });
}
