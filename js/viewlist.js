// ================================================================
// VIEW LIST: the list panel and "list" button (css: .m-bar, .m-grp, .m-list)
// on the sections and concentric arcs views. Sections: each section with its
// cards. Concentric arcs: each ring of the trunk cards, outermost first.
// Pressing the button sets body.vlist; js/environment.js then draws the arcs
// and the sections' forks to the right of the panel so every line stays on screen.
// ================================================================

import { SECTIONS } from "./content.js";
import { openItem, openSection } from "./panel.js";
import { records, levelOf, orderBy, rings, groupBy, TONES } from "./views.js";

const el = (tag, attrs = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  n.append(...kids);
  return n;
};

export function initViewList() {
  const btn = el("button", { type: "button", "aria-pressed": "false", "aria-controls": "view-list" }, "list");
  const bar = el("div", { class: "m-bar vl-bar", hidden: "" }, el("div", { class: "m-grp" }, btn));
  const list = el("div", { class: "m-list vl-list", id: "view-list", role: "navigation", "aria-label": "The view as a list" });
  document.body.append(bar, list);
  const all = records();
  let now = "", tone = false;

  const open = (r) => {
    if (now === "concentric arcs" && r.url) window.dispatchEvent(new CustomEvent("arc-link", { detail: r.id }));   // fills a screen like a light press (js/screens.js)
    else if (r.item) openItem(r.item);
    else if (r.url) window.open(r.url, "_blank", "noopener");
  };
  function fill() {
    const ul = el("ul");
    const groups = now === "concentric arcs"
      ? rings(orderBy(all.filter((r) => levelOf(r) === "root"), "date"), "date").map(([name, recs]) => ({ name, recs }))
      : tone ? groupBy(all, "tone").sort((a, b) => TONES.indexOf(a[0]) - TONES.indexOf(b[0])).map(([name, recs]) => ({ name, recs }))   // sections regrouped by tone, in the forks' order
      : SECTIONS.map((s) => ({ name: s.label ?? s.name, section: s, recs: all.filter((r) => r.section === s.name) }));
    for (const g of groups) {
      const hb = el("button", { type: "button", class: "m-list-hub" }, g.name);
      if (g.section) hb.addEventListener("click", () => openSection(g.section));
      const sub = el("ul");
      for (const r of g.recs) {
        const b = el("button", { type: "button" }, r.title);
        b.addEventListener("click", () => open(r));
        sub.append(el("li", {}, b));
      }
      ul.append(el("li", {}, hb, sub));
    }
    list.replaceChildren(ul);
  }
  const show = (on) => { list.classList.toggle("on", on); btn.setAttribute("aria-pressed", String(on)); document.body.classList.toggle("vlist", on && !bar.hidden); };
  btn.addEventListener("click", () => show(!list.classList.contains("on")));

  // the look the page is on: only sections and concentric arcs have the panel
  return function set(look, byTone = false) {
    const has = look === "sections" || look === "concentric arcs";
    const tones = look === "sections" && byTone;
    if (has && (look !== now || tones !== tone)) { now = look; tone = tones; fill(); }
    bar.hidden = !has;
    if (!has) { now = ""; if (list.contains(document.activeElement)) document.activeElement.blur(); list.classList.remove("on"); btn.setAttribute("aria-pressed", "false"); }   // (a focused row would keep the panel showing)
    document.body.classList.toggle("vlist", has && list.classList.contains("on"));
  };
}
