// ================================================================
// VIEW LIST: the list panel and "list" button (css: .m-bar, .m-grp, .m-list)
// on the wall: each ring of saved links, outermost first. Wire, fractal and cloud (js/yearshapes.js) share it,
// always by year: a heading picks its year in the shape, a row fills a link screen.
// Pressing the button sets body.vlist; js/environment.js then draws the arcs
// to the right of the panel so every line stays on screen.
// ================================================================

import { openItem, goHome } from "./panel.js";
import { records, groupsOf, thingsGroups } from "./views.js";

const el = (tag, attrs = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  n.append(...kids);
  return n;
};

const HAS = new Set(["concentric arcs", "wire", "fractal", "cloud"]);   // the looks with the panel
const IN_SHAPE = new Set(["wire", "fractal", "cloud"]);

export function initViewList() {
  const btn = el("button", { type: "button", "aria-pressed": "false", "aria-controls": "view-list" }, "list");
  const bar = el("div", { class: "m-bar vl-bar", hidden: "" }, el("div", { class: "m-grp" }, btn));
  const list = el("div", { class: "m-list vl-list", id: "view-list", role: "navigation", "aria-label": "The view as a list" });
  document.body.append(bar, list);
  const all = records();
  let now = "";
  const rowOf = new Map(), hubOf = new Map();

  const open = (r) => {
    if (HAS.has(now) && r.url) window.dispatchEvent(new CustomEvent("arc-link", { detail: r.id }));   // fills a screen like a light press (js/screens.js)
    else if (r.item) openItem(r.item);
    else if (r.url) window.open(r.url, "_blank", "noopener");
  };
  function fill() {
    const ul = el("ul");
    rowOf.clear();
    hubOf.clear();
    const groups = HAS.has(now)
      ? thingsGroups(all, IN_SHAPE.has(now) ? "year" : undefined).map(([g, recs]) => ({ id: g.id, name: g.label, recs }))
      : [];
    for (const g of groups) {
      const hb = el("button", { type: "button", class: "m-list-hub" }, g.name);
      if (IN_SHAPE.has(now)) { hb.addEventListener("click", () => dispatchEvent(new CustomEvent("year-pick", { detail: g.id }))); hubOf.set(g.id, hb); }
      const sub = el("ul");
      for (const r of g.recs) {
        const b = el("button", { type: "button" }, r.title);
        b.addEventListener("click", () => open(r));
        rowOf.set(r.id, b);
        sub.append(el("li", {}, b));
      }
      ul.append(el("li", {}, hb, sub));
    }
    list.replaceChildren(ul);
  }
  window.addEventListener("things-view", () => { if (now) fill(); });   // the toggle in Things I like
  // the frame a press filled: its row keeps aria-current until the next pick
  window.addEventListener("arc-chosen", (e) => {
    for (const b of list.querySelectorAll("li li button[aria-current]")) b.removeAttribute("aria-current");   // the rows; a year heading keeps its mark
    if (e.detail != null) rowOf.get(e.detail)?.setAttribute("aria-current", "true");
  });
  // the year a shape has picked (js/yearshapes.js): its heading is marked
  window.addEventListener("year-chosen", (e) => {
    for (const b of hubOf.values()) b.removeAttribute("aria-current");
    const hub = hubOf.get(e.detail);
    hub?.setAttribute("aria-current", "true");
    hub?.scrollIntoView({ block: "nearest" });
  });
  const show = (on) => { list.classList.toggle("on", on); btn.setAttribute("aria-pressed", String(on)); document.body.classList.toggle("vlist", on && !bar.hidden); };
  const turn = (on) => {
    if (on && IN_SHAPE.has(now) && !document.querySelector("main")?.hidden) goHome();   // a reading page and the panel would both cover the shape
    show(on);
  };
  btn.addEventListener("click", () => turn(!list.classList.contains("on")));
  window.addEventListener("list-open", () => { if (IN_SHAPE.has(now) && !bar.hidden) turn(true); });   // a wire strand press (js/yearshapes.js)

  // the look the page is on: concentric arcs and the year shapes have the panel
  return function set(look) {
    const has = HAS.has(look);
    if (has && look !== now) { now = look; fill(); }
    bar.hidden = !has;
    if (!has) { now = ""; if (list.contains(document.activeElement)) document.activeElement.blur(); list.classList.remove("on"); btn.setAttribute("aria-pressed", "false"); }   // (a focused row would keep the panel showing)
    document.body.classList.toggle("vlist", has && list.classList.contains("on"));
  };
}
