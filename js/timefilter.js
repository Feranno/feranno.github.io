// ================================================================
// TIME FILTER: H peels the home sphere's shells one at a time (bands in js/timebands.js; styles in css/style.css, "Time filter").
// The control and the key are one action; the key is bound here, beside the control.
// ================================================================
import { keptAfter, PEELS } from "./timebands.js";
import { state } from "./state.js";
import { records } from "./views.js";
import { LINKS, lengthOf } from "./lists.js";
import { filterLinks } from "./panel.js";

export function initTimeFilter(scene) {
  const recs = records().filter((r) => r.url);
  const linkOf = new Map(LINKS.map((l) => [l.title, l]));
  let n = 0;                                          // shells lifted so far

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
  const wire = () => (scene.shape() === "wire" || scene.shape() === "fractal") && !scene.wonder() && !inArcs() && !document.body.matches(".boring, .mapmode, .no-webgl");
  function apply() {
    const kept = keptAfter(recs, n);
    scene.peelShells(n);
    scene.setLinkFilter(n ? kept.map((r) => r.id) : null);
    filterLinks(n ? kept.map((r) => linkOf.get(r.title)).filter(Boolean).sort((a, b) => lengthOf(b) - lengthOf(a)) : null);
    live.textContent = String(kept.length);
  }
  function press() {
    if (!wire()) return;
    n = n >= PEELS ? 0 : n + 1;   // PEELS lifts, then one more press restores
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
    const i = Math.min(n, scene.layers().length - 1);
    const at = wire() && scene.canvas ? scene.shellRim(i) : null;
    button.hidden = !at || at.behind;
    if (!button.hidden) button.style.transform = `translate(${at.x.toFixed(1)}px, ${at.y.toFixed(1)}px)`;
    button.dataset.last = String(n === PEELS);
  }
  requestAnimationFrame(place);
}
