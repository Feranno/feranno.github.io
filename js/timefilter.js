// ================================================================
// TIME FILTER: H peels the plain shell shapes one at a time (bands in js/timebands.js; styles in css/style.css, "Time filter").
// The control and the key are one action; the key is bound here, beside the control.
// ================================================================
import { keptAfter } from "./timebands.js";
import { shellShape } from "./config.js";
import { state, shellSections } from "./state.js";
import { SECTIONS } from "./content.js";
import { records } from "./views.js";
import { goHome } from "./panel.js";

export function initTimeFilter(scene) {
  const recs = records().filter((r) => r.url);
  let n = 0;                                          // presses so far: the first draws the orbit rings in, each later one lifts a shell, the last one before the restore leaves nothing

  const button = document.createElement("button");
  button.type = "button";
  button.className = "peel-h";
  button.setAttribute("aria-label", "Feranno L., press h to peel the sphere");
  document.querySelector("header").append(button);
  const live = document.createElement("div");         // a screen reader hears the count; nothing shows it
  live.className = "sr-only"; live.setAttribute("aria-live", "polite");
  document.body.append(live);

  // The peel caption: the header of the title card for the layer this press names, at the bottom, nothing on the last press.
  const caption = document.createElement("div");
  caption.className = "peel-caption";
  caption.hidden = true;
  document.body.append(caption);
  const headerOf = (section) => {
    if (!section) return "";
    if (typeof section.blurb === "string") return section.blurb;
    const t = section.body?.find((b) => b.text)?.text;
    const words = Array.isArray(t) ? t.map((x) => (typeof x === "string" ? x : x.text)).join("") : t;
    return (words || "").replace(/\.$/, "");
  };
  const inArcs = () => document.documentElement.dataset.grid === "worldlines";   // arcs allows no shell peeling
  // Plain shell shapes only: not cloud or original cloud (wonder), arcs, or the plain index.
  const wire = () => shellShape(scene.shape()) && !scene.wonder() && !inArcs() && !document.body.matches(".boring, .mapmode, .no-webgl");
  // Original cloud (wonder, no year rings): H lifts its clouds of sparks outermost first, with no captions.
  const orig = () => document.body.dataset.look === "original cloud" && scene.wonder() && !inArcs() && !document.body.matches(".boring, .mapmode, .no-webgl");
  const can = () => wire() || orig();
  function apply() {
    if (orig()) {
      scene.peelWonder(n);
      live.textContent = String(n);
      caption.textContent = ""; caption.hidden = true;
      document.body.classList.toggle("peel-empty", false);
      return;
    }
    const shells = Math.max(0, n - 1);
    const kept = keptAfter(recs, shells);
    scene.setRings(n === 0);                          // press 1 draws every orbit ring in; the restore spreads them back
    scene.peelShells(n > scene.layers().length ? 99 : shells);    // the press after the innermost shell clears every shell
    live.textContent = String(kept.length);
    const text = n >= 1 && n <= shellSections.length ? headerOf(SECTIONS.find((x) => x.name === shellSections[n - 1])) : n === shellSections.length + 1 ? "beepboop" : "";   // the second-to-last step says beepboop; the step beyond it is empty
    caption.textContent = text;
    caption.hidden = !text;
    document.body.classList.toggle("peel-empty", n > shellSections.length + 1);   // the empty step: nothing of the sphere shows
  }
  function press() {
    if (!can()) return;
    n = n > shellSections.length + 1 ? 0 : n + 1;   // the rings, then PEELS shells, beepboop, then nothing at all, then one more press restores
    apply();
  }
  const cancel = () => { if (!n) return; n = 0; if (scene.wonder()) scene.peelWonder(0); apply(); };
  addEventListener("filter-cancel", cancel);
  // On phones a press of "Feranno L." closes the open tab: Home, nothing after the name, no bottom tab lit.
  const phone = () => matchMedia("(max-width: 640px)").matches && !document.body.classList.contains("boring");
  button.addEventListener("click", () => {
    if (!phone()) return press();
    if (document.body.classList.contains("sphere-navigation")) goHome(); else document.body.classList.add("cloud-landing");
  });
  addEventListener("keydown", (e) => {
    if (e.key !== "h" && e.key !== "H") return;
    if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    if (e.target.closest?.("input, textarea, select, [contenteditable]") || document.querySelector("dialog[open]")) return;
    press();
  });

  // Keep the hint available in the same views as the shell control.
  function place() {
    requestAnimationFrame(place);
    if (n && !can()) cancel();
    button.hidden = !(can() || (scene.wonder() && !inArcs() && !document.body.matches(".boring, .mapmode, .no-webgl")));   // the breadcrumb also shows in cloud and original cloud, where H does nothing
    const where = (state.current?.label ?? "Home");   // the breadcrumb: Feranno L. / the section in view
    const crumb = document.body.matches(".sphere-landing, .cloud-landing") ? "Feranno L." : `Feranno L. / ${where}`;   // Home is just the name
    if (button.textContent !== crumb) button.textContent = crumb;
  }
  requestAnimationFrame(place);
}
