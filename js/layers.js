// ================================================================
// LAYERS: H peels the spheres one shell at a time, outermost first.
//
// The first press draws the orbit rings away. Each press after that lifts
// one shell away. A note at the bottom names the shell now on the outside,
// the one the next press takes, in its own words from content.js (its
// blurb, or its first line of text). Six shells reach the center, and the
// note goes; the next press brings every shell and the rings back.
// In wonder's cloud (js/looks.js, "cloud") it lifts the clouds of sparks one per press, without notes.
// H works from anywhere on the spheres: with a section open, it closes it,
// the camera pulls back to the outermost shell, and the press counts as usual
// (the first one draws the rings away). It waits while a card is open
// (the popup), so reading isn't interrupted. Opening a section restores the shells.
// The look picker names the key (js/looks.js, "key h peels the shells").
// Styles: css/style.css, ".layer-note".
// ================================================================

import { goHome } from "./panel.js";

// A layer's own words: its blurb, else the first text in its body
function wordsOf(section) {
  if (typeof section.blurb === "string") return section.blurb;
  if (section.blurb?.lines) return section.blurb.lines.join(" ");
  for (const block of section.body ?? []) {
    const parts = [block.lead, ...(Array.isArray(block.text) ? block.text : [block.text])]
      .map((p) => (typeof p === "string" ? p : p?.text ?? p?.mark ?? ""))
      .filter(Boolean);
    if (parts.length) return parts.join(block.lead ? ". " : "");
  }
  return "";
}

export function initLayers(scene) {
  if (!scene) return;
  const layers = scene.layers();
  const main = document.querySelector("main");
  // Cleared (js/main.js): every cloud already peeled, so the first H brings them back
  let peeled = scene.cleared?.() ? layers.length : 0;

  const note = document.createElement("aside");
  note.className = "layer-note";
  note.setAttribute("aria-live", "polite");
  note.hidden = true;
  const words = document.createElement("p");
  words.className = "layer-words";
  note.append(words);
  document.body.append(note);

  function show(text) {
    words.textContent = text;
    note.hidden = false;
    note.classList.remove("in");
    void note.offsetWidth;                        // restart the fade
    note.classList.add("in");
  }
  let ringsOff = false;
  function reset() {
    peeled = scene.cleared?.() ? layers.length : 0;
    ringsOff = false;
    scene.setRings(true);
    note.hidden = true;
  }

  addEventListener("wonder-closed", reset);       // leaving the cloud brought everything back
  addEventListener("wonder-opened", reset);       // the cloud starts its own count

  // Opening a section restores the shells (scene.js) and starts over here
  new MutationObserver(() => { if (!main.hidden) reset(); }).observe(main, { attributes: true, attributeFilter: ["hidden"] });

  addEventListener("keydown", (e) => {
    if (e.key !== "h" && e.key !== "H") return;
    if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
    if (e.target.closest?.("input, textarea, select, [contenteditable]")) return;
    if (document.querySelector("#popup")?.open) return;   // reading a card: leave it be
    if (!main.hidden) goHome();                   // a section is open: back out to the whole sphere first
    if (document.body.matches(".boring, .mapmode")) return;   // plain index and map: no spheres

    // The note always names the shell that's on the outside now, the one the
    // next press will lift away, so the last note leaves with the last shell.
    // In wonder the shells are clouds of sparks (js/scene.js, "Wonder"): each
    // press lifts one cloud, outermost first, with no notes (and no rings to
    // draw away first); at the center the next press brings them all back.
    if (scene.wonder?.()) {
      note.hidden = true;
      if (peeled < layers.length) scene.peelWonder(++peeled);
      else { scene.peelWonder(0); reset(); }
      return;
    }
    if (!ringsOff) {                              // first press: only the orbit rings go
      ringsOff = true;
      scene.setRings(false);
      show(wordsOf(layers[0]));
    } else if (peeled < layers.length) {          // then one shell per press
      scene.peel(peeled);
      peeled++;
      if (peeled < layers.length) show(wordsOf(layers[peeled]));
      else note.hidden = true;                    // every shell gone: no note
    } else {                                      // at the center: every shell and the rings return
      scene.restore();
      reset();
    }
  });
}
