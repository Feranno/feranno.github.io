// ================================================================
// WONDER: the last word of the motto ("Thauma (θαῦμα) n. wonder").
//
// Point at it, or press it, and its letters churn through Greek and old
// symbols, then settle into "press h". Move away and they churn back into
// "wonder". The word itself changes nothing on the page.
// H itself is handled in js/layers.js (it peels the spheres a layer at a
// time).
// Styles: css/style.css, ".motto-hint".
// ================================================================

import { REDUCED_MOTION } from "./config.js";

const WORDS = { rest: "wonder", hint: "press h" };
const GLYPHS = "θαῦμΣΨΩΔλξπφχψ∴∵※⁂ϟϞᚠᚱᛟ";
const DURATION = 700;              // ms to settle into the new word

export function initWonder() {
  const button = document.querySelector(".motto-hint");
  let frame = 0;

  // Churn from whatever is showing into `target`. Each letter settles at its
  // own random moment, so the word resolves unevenly, left to right-ish.
  function scramble(target) {
    if (!button) return;
    cancelAnimationFrame(frame);
    if (REDUCED_MOTION) { button.textContent = target; return; }
    const from = button.textContent;
    const length = Math.max(from.length, target.length);
    const settle = Array.from({ length }, (_, i) => (0.25 + 0.75 * (i / length)) * DURATION * (0.6 + 0.4 * Math.random()));
    const start = performance.now();
    const step = (now) => {
      const t = now - start;
      let out = "";
      for (let i = 0; i < length; i++) {
        const want = target[i] ?? "";
        if (t >= settle[i]) out += want;
        else if (want === " " || (from[i] === " " && t < settle[i] * 0.3)) out += " ";
        else out += GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      button.textContent = out;
      if (t < DURATION) frame = requestAnimationFrame(step);
      else button.textContent = target;
    };
    frame = requestAnimationFrame(step);
  }

  if (button) {
    let hovering = false;
    button.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { hovering = true; scramble(WORDS.hint); } });
    button.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") { hovering = false; scramble(WORDS.rest); } });
    button.addEventListener("focus", () => { if (!hovering) scramble(WORDS.hint); });
    button.addEventListener("blur", () => { if (!hovering) scramble(WORDS.rest); });
    // Pressing it churns again (on phones, the only way to see the hint)
    button.addEventListener("click", (e) => {
      if (e.detail) button.blur();       // a mouse click: no focus ring left behind
      scramble(WORDS.hint);
    });
  }

}
