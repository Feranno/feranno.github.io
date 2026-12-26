// ================================================================
// SHAPE TOOLS: the controls and results of each shape tab (js/looks.js).
// A shape is an operation over the site's records (js/views.js); this panel
// is where its parameter is chosen and its result is listed. Rows open a card
// where it lives, or a link's page. The lines behind (js/environment.js)
// redraw from `view` (js/state.js) when "view-changed" fires.
//   mycelium         the trail of what you opened, folded into threads
//   world lines      only what is still dark; open a random one
//   trunk and forks  group by a key; the groups, then one group's members
//   one thought      one card; what else names it
//   concentric arcs  rings by date or minutes; what fits a time budget
// Every label here is a placeholder: the words are yours to write.
// Styles: css/style.css, "Shape tools".
// ================================================================

import { SECTIONS } from "./content.js";
import { openSection, openItem } from "./panel.js";
import { view } from "./state.js";
import { log, opened } from "./trail.js";
import { records, cardsOf, groupBy, unopened, pick, orderBy, fitBudget, join, joined, fold, KEYS } from "./views.js";

const el = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) if (v != null) e.setAttribute(k, v);
  e.append(...kids.filter((k) => k != null && k !== false));
  return e;
};
const NS = "http://www.w3.org/2000/svg";
const LABEL = "[label]";                                    // a placeholder: no words written here
const MOST_ROWS = 80;

export function openRecord(rec) {
  if (rec.item) { openSection(SECTIONS.find((s) => s.name === rec.section)); openItem(rec.item); }
  else window.open(rec.url, "_blank", "noopener");
}

export function initShapeTools() {
  const all = records(), cards = cardsOf(all);
  const root = el("aside", { class: "shape-tools", "aria-label": LABEL, hidden: "" });
  document.body.append(root);
  let look = null;

  const changed = () => { dispatchEvent(new Event("view-changed")); draw(); };
  const buttons = (names, current, pick) => el("div", { class: "st-row", role: "group", "aria-label": LABEL },
    ...names.map((n) => {
      const b = el("button", { type: "button", "aria-pressed": String(n === current()) }, n);
      b.addEventListener("click", () => pick(n));
      return b;
    }));
  const rows = (recs, note) => {
    const ul = el("ul", { class: "st-rows" });
    for (const r of recs.slice(0, MOST_ROWS)) {
      const b = el("button", { type: "button", class: "st-link" }, r.title, note ? el("small", {}, note(r)) : null);
      b.addEventListener("click", () => openRecord(r));
      ul.append(el("li", {}, b));
    }
    if (recs.length > MOST_ROWS) ul.append(el("li", { class: "st-more" }, `+${recs.length - MOST_ROWS}`));
    return ul;
  };
  const count = (n, of) => el("p", { class: "st-count" }, of == null ? String(n) : `${n} / ${of}`);

  // ---- one view per look
  const VIEWS = {
    // fold(log): nodes on a ring, a thread per pair of things opened one after the other, thicker the more often
    mycelium() {
      const { nodes, edges } = fold(log), W = 220, R = 84;
      const svg = el("svg", { viewBox: `0 0 ${W} ${W}`, class: "st-trail", role: "img", "aria-label": LABEL });
      const at = new Map(nodes.map((n, i) => [n.id, [W / 2 + R * Math.cos((i / nodes.length) * 2 * Math.PI), W / 2 + R * Math.sin((i / nodes.length) * 2 * Math.PI)]]));
      const mk = (name, attrs) => { const e = document.createElementNS(NS, name); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); return e; };
      for (const e of edges) {
        const [a, b] = [at.get(e.a), at.get(e.b)];
        svg.append(mk("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], "stroke-width": 0.8 + 1.6 * (e.weight - 1) }));
      }
      for (const n of nodes) {
        const [x, y] = at.get(n.id), c = mk("circle", { cx: x, cy: y, r: 2.5 + 1.5 * (n.count - 1) });
        c.append(Object.assign(document.createElementNS(NS, "title"), { textContent: n.id.split("/").slice(1).join("/") }));
        svg.append(c);
      }
      return [count(nodes.length), nodes.length ? svg : null,
        el("ol", { class: "st-rows st-order" }, ...log.slice(-8).map((e) => el("li", {}, e.id.split("/").slice(1).join("/"))))];
    },
    // unopened(records, opened): the dark ones, one to open at random
    "world lines"() {
      const dark = unopened(all, opened);
      const filter = el("button", { type: "button", "aria-pressed": String(view.unopenedOnly) }, LABEL);
      filter.addEventListener("click", () => { view.unopenedOnly = !view.unopenedOnly; changed(); });
      const random = el("button", { type: "button", disabled: dark.length ? null : "" }, LABEL);
      random.addEventListener("click", () => { const r = pick(unopened(all, opened)); if (r) openRecord(r); });
      return [el("div", { class: "st-row" }, filter, random), count(dark.length, cards.length)];
    },
    // groupBy(records, key): the groups, and one group's members
    "trunk and forks"() {
      const groups = groupBy(all, view.key);
      const one = groups.find(([g]) => g === view.group) ?? null;
      const list = el("ul", { class: "st-rows" });
      for (const [g, rs] of groups) {
        const b = el("button", { type: "button", class: "st-link", "aria-pressed": String(one?.[0] === g) }, g, el("small", {}, String(rs.length)));
        b.addEventListener("click", () => { view.group = one?.[0] === g ? null : g; view.only = view.group ? new Set(rs.map((r) => r.id)) : null; changed(); });
        list.append(el("li", {}, b));
      }
      return [buttons(KEYS, () => view.key, (k) => { view.key = k; view.group = null; view.only = null; changed(); }), list, one ? rows(one[1], (r) => r.section) : null];
    },
    // join(item, records): what else names the root
    "one thought"() {
      const roots = joined(all).sort((a, b) => join(b, all).length - join(a, all).length);   // the most joined first
      if (!roots.some((r) => r.id === view.root)) view.root = roots[0]?.id ?? null;
      const select = el("select", { "aria-label": LABEL }, ...roots.map((r) => el("option", { value: r.id, selected: r.id === view.root ? "" : null }, r.title)));
      select.addEventListener("change", () => { view.root = select.value; changed(); });
      const root = all.find((r) => r.id === view.root);
      const found = root ? join(root, all) : [];
      return [select, count(found.length, null), rows(found, (r) => r.section)];
    },
    // orderBy(records, by) then fitBudget(…, minutes)
    "concentric arcs"() {
      const input = el("input", { type: "number", min: "1", max: "600", value: String(view.budget), "aria-label": LABEL });
      input.addEventListener("change", () => { view.budget = Math.max(1, Number(input.value) || 1); changed(); });
      const fit = fitBudget(orderBy(all, view.by), view.budget);
      view.only = new Set(fit.map((r) => r.id));
      const total = Math.round(fit.reduce((n, r) => n + r.minutes, 0));
      return [buttons(["date", "minutes"], () => view.by, (b) => { view.by = b; changed(); }), el("div", { class: "st-row" }, input, el("span", {}, `${total} min`)),
        count(fit.length, null), rows(fit, (r) => Math.round(r.minutes) + " min")];
    },
  };

  function draw() {
    root.hidden = !VIEWS[look];
    if (root.hidden) return;
    const focus = root.contains(document.activeElement) ? document.activeElement : null;
    root.replaceChildren(...VIEWS[look]().filter(Boolean));
    root.dataset.look = look;
    if (focus?.id) document.getElementById(focus.id)?.focus();
  }
  addEventListener("trail-changed", draw);
  return {
    show(name) {
      if (name !== look) { view.only = null; view.group = null; view.unopenedOnly = false; }   // each shape starts from its own function
      look = name;
      draw();
    },
  };
}
