// ================================================================
// THAUMA (EXPERIMENT): the headword of the motto chooses the spheres' shape.
//
// Point at it and its letters churn through Greek and old symbols and settle
// back into "Thauma". Press it and the spheres become an orrery of the five
// shapes (wire, dust, fractal, spikes, boring) in the current palette, with the
// shape they have now in the middle like a sun (js/scene.js, "Shapes" and
// "Thauma"). Pointing at a planet churns the word into that shape's name;
// pressing the planet pulls it into the middle and the spheres come back in
// that shape (boring takes them away for a plain index: js/boring.js).
// Pressing Thauma again leaves the shape as it was. Colors stay
// with the palette menu in the top-right (js/theme.js).
// Styles: css/style.css, ".motto-word".
// ================================================================

import { scrambler } from "./wonder.js";

const ARRIVE = 800;                                // ms for a chosen planet to reach the middle

export function initEverything(scene) {
  const button = document.querySelector(".motto-word");
  if (!button) return;
  const word = button.textContent;                 // "Thauma"
  const scramble = scrambler(button, 700);
  let closing = 0;

  button.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse" && !scene?.everything?.()) scramble(word); });
  button.addEventListener("focus", () => { if (!scene?.everything?.()) scramble(word); });

  // js/input.js finds the planet under the pointer and sends these
  addEventListener("world-hover", (e) => scramble(e.detail ?? word));
  addEventListener("world-chosen", (e) => {
    if (!scene?.everything?.() || closing) return;
    const was = scene.shape();
    scene.chooseShape(e.detail);
    scramble(e.detail);
    closing = setTimeout(() => {
      closing = 0;
      toggle();
      // boring: the spheres go away for a plain index (js/boring.js)
      if (e.detail === "boring") dispatchEvent(new CustomEvent("boring-on", { detail: was }));
    }, ARRIVE);
  });

  function toggle() {
    clearTimeout(closing);
    closing = 0;
    if (!scene?.setEverything) { scramble(word); return; }
    if (document.body.classList.contains("boring")) dispatchEvent(new Event("boring-off"));   // spheres back first
    const next = !scene.everything();
    if (next && scene.wonder()) document.querySelector(".motto-hint")?.click();   // one experiment at a time
    scene.setEverything(next);
    button.setAttribute("aria-pressed", String(next));
    scramble(word);
    if (!next) dispatchEvent(new Event("everything-closed"));   // js/layers.js starts its count over
  }
  button.addEventListener("click", (e) => {
    if (e.detail) button.blur();
    toggle();
  });
}
