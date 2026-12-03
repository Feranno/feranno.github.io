// ================================================================
// WONDER: the last word of the motto ("Thauma (θαῦμα) n. wonder").
//
// Point at it, or press it, and its letters churn through Greek and old
// symbols, then settle into "press h". Move away and they churn back into
// "wonder". Pressing it rolls the spheres through three looks, in turn:
//   dust   a soft cloud of points on each shell (js/scene.js, "Shapes")
//   wire   lines of latitude and longitude, the original
//   cloud  every shell throws off sparks (js/scene.js, "Wonder"); the page opens here
// (cloud → dust → wire → cloud …). ?wonder=0 opens on the wire spheres.
// H itself is handled in js/layers.js (it peels the spheres a layer at a
// time).
// Styles: css/style.css, ".motto-hint".
// ================================================================

import { REDUCED_MOTION } from "./config.js";

const WORDS = { rest: "wonder", hint: "press h" };
const GLYPHS = "θαῦμΣΨΩΔλξπφχψ∴∵※⁂ϟϞᚠᚱᛟ";
const DURATION = 700;              // ms to settle into the new word

// Churn an element's text from whatever is showing into `target`. Each letter
// settles at its own random moment, so the word resolves unevenly, left to
// right-ish. Also used by "Thauma" (js/everything.js).
export function scrambler(el, duration = DURATION) {
  let frame = 0;
  return function scramble(target) {
    if (!el) return;
    cancelAnimationFrame(frame);
    if (REDUCED_MOTION) { el.textContent = target; return; }
    const from = el.textContent;
    const length = Math.max(from.length, target.length);
    const settle = Array.from({ length }, (_, i) => (0.25 + 0.75 * (i / length)) * duration * (0.6 + 0.4 * Math.random()));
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
      el.textContent = out;
      if (t < duration) frame = requestAnimationFrame(step);
      else el.textContent = target;
    };
    frame = requestAnimationFrame(step);
  };
}

export function initWonder(scene) {
  const button = document.querySelector(".motto-hint");
  const scramble = scrambler(button);

  if (button) {
    let hovering = false;
    const on = () => scene?.wonder?.();
    button.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse" && !on()) { hovering = true; scramble(WORDS.hint); } });
    button.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") { hovering = false; if (button.textContent !== WORDS.rest) scramble(WORDS.rest); } });
    button.addEventListener("focus", () => { if (!hovering && !on()) scramble(WORDS.hint); });
    button.addEventListener("blur", () => { if (!hovering && button.textContent !== WORDS.rest) scramble(WORDS.rest); });
    const look = () => (scene.wonder() ? "cloud" : scene.shape?.() === "dust" ? "dust" : "wire");
    function go(next) {
      const now = look();
      if (next === now) return;
      if (now === "cloud") scene.setWonder(false);
      scene.setShape?.(next === "dust" ? "dust" : "wire");   // the cloud's sparks come off the wire spheres
      if (next === "cloud") scene.setWonder(true);
      button.setAttribute("aria-pressed", String(next === "cloud"));
      if (next === "cloud") dispatchEvent(new Event("wonder-opened"));      // js/layers.js starts its count over
      else if (now === "cloud") dispatchEvent(new Event("wonder-closed"));
    }
    // Pressing it: cloud → dust → wire → cloud … Without 3D it just churns, as before.
    button.addEventListener("click", (e) => {
      if (e.detail) button.blur();       // a mouse click: no focus ring left behind
      if (!scene) { scramble(WORDS.hint); return; }
      go({ cloud: "dust", dust: "wire", wire: "cloud" }[look()]);
      scramble(WORDS.rest);              // the word churns and settles back, marking the change
    });
    // Thauma and world lines ask for a look by name (js/everything.js, js/environment.js)
    addEventListener("set-look", (e) => { if (scene) go(e.detail); });
    // The spheres page opens in wonder: the particles are the default.
    // ?wonder=0 opens on the plain spheres instead.
    if (scene && new URLSearchParams(location.search).get("wonder") !== "0") {
      scene.setWonder(true);
      button.setAttribute("aria-pressed", "true");
    }
  }

}
