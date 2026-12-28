// ================================================================
// TIME FILTER: H peels the plain wire and fractal spheres' shells one at a time (bands in js/timebands.js; styles in css/style.css, "Time filter").
// The control and the key are one action; the key is bound here, beside the control.
// ================================================================
import { keptAfter } from "./timebands.js";
import { state } from "./state.js";
import { records } from "./views.js";

export function initTimeFilter(scene) {
  const recs = records().filter((r) => r.url);
  let n = 0;                                          // presses so far: the first draws the orbit rings in, each later one lifts a shell, the last one before the restore leaves nothing

  const button = document.createElement("button");
  button.type = "button";
  button.className = "peel-h";
  button.setAttribute("aria-label", "H");
  button.innerHTML = '<kbd>H</kbd><span class="peel-word"></span>';   // the word is Feranno's to write
  const live = document.createElement("div");         // a screen reader hears the count; nothing shows it
  live.className = "sr-only"; live.setAttribute("aria-live", "polite");
  document.body.append(button, live);

  const inArcs = () => document.documentElement.dataset.grid === "worldlines";   // arcs allows no shell peeling
  // the peel belongs to the wire and fractal looks only: not cloud or original cloud (wonder), not arcs, not the plain index
  const wire = () => (scene.shape() === "wire" || scene.shape() === "fractal") && !scene.wonder() && !inArcs() && !document.body.matches(".boring, .mapmode, .no-webgl, .no-shape");
  function apply() {
    const shells = Math.max(0, n - 1);
    const kept = keptAfter(recs, shells);
    scene.setRings(n === 0);                          // press 1 draws every orbit ring in; the restore spreads them back
    scene.peelShells(n > scene.layers().length ? 99 : shells);    // the press after the innermost shell clears every shell
    live.textContent = String(kept.length);
  }
  function press() {
    if (!wire()) return;
    n = n > scene.layers().length ? 0 : n + 1;   // the rings, then PEELS shells, then an empty sphere, then one more press restores
    apply();
  }
  const cancel = () => { if (!n) return; n = 0; apply(); };
  addEventListener("filter-cancel", cancel);
  button.addEventListener("click", press);
  addEventListener("keydown", (e) => {
    if (e.key !== "h" && e.key !== "H") return;
    if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    if (e.target.closest?.("input, textarea, select, [contenteditable]") || document.querySelector("dialog[open]")) return;
    press();
  });

  // the control rides the rim of the shell the next press lifts, and the last one rides the innermost shell
  function place() {
    requestAnimationFrame(place);
    if (n && !wire()) cancel();   // switching to a look without the peel puts the shells back
    const i = Math.min(Math.max(0, n - 1), scene.layers().length - 1);
    const at = wire() && scene.canvas ? scene.shellRim(i) : null;
    button.hidden = !at || at.behind;
    if (!button.hidden) button.style.transform = `translate(${at.x.toFixed(1)}px, ${at.y.toFixed(1)}px)`;
    button.dataset.last = String(n >= scene.layers().length);
  }
  requestAnimationFrame(place);
}
