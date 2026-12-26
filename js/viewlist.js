// ================================================================
// VIEW LIST: the list panel and "list" button (css: .m-bar, .m-grp, .m-list)
// on the wall: each of the five rings of saved links, outermost first.
// Pressing the button sets body.vlist; js/environment.js then draws the arcs
// to the right of the panel so every line stays on screen.
// ================================================================

import { openItem } from "./panel.js";
import { records, groupsOf, thingsGroups } from "./views.js";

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
  let now = "";
  const rowOf = new Map();

  const open = (r) => {
    if (now === "concentric arcs" && r.url) window.dispatchEvent(new CustomEvent("arc-link", { detail: r.id }));   // fills a screen like a light press (js/screens.js)
    else if (r.item) openItem(r.item);
    else if (r.url) window.open(r.url, "_blank", "noopener");
  };
  function fill() {
    const ul = el("ul");
    rowOf.clear();
    const groups = now === "concentric arcs"
      ? thingsGroups(all).map(([g, recs]) => ({ name: g.label, recs }))
      : [];
    for (const g of groups) {
      const hb = el("button", { type: "button", class: "m-list-hub" }, g.name);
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
    for (const b of list.querySelectorAll("button[aria-current]")) b.removeAttribute("aria-current");
    if (e.detail != null) rowOf.get(e.detail)?.setAttribute("aria-current", "true");
  });
  const show = (on) => { list.classList.toggle("on", on); btn.setAttribute("aria-pressed", String(on)); document.body.classList.toggle("vlist", on && !bar.hidden); };
  btn.addEventListener("click", () => show(!list.classList.contains("on")));

  // the look the page is on: only concentric arcs has the panel
  return function set(look) {
    const has = look === "concentric arcs";
    if (has && look !== now) { now = look; fill(); }
    bar.hidden = !has;
    if (!has) { now = ""; if (list.contains(document.activeElement)) document.activeElement.blur(); list.classList.remove("on"); btn.setAttribute("aria-pressed", "false"); }   // (a focused row would keep the panel showing)
    document.body.classList.toggle("vlist", has && list.classList.contains("on"));
  };
}
