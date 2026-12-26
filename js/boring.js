// ================================================================
// BORING MODE: the plain index. The leaves and roots stops of the look picker
// switch to it (js/looks.js).
//
// Choosing one takes the spheres away entirely. The canvas stops drawing and
// the homepage becomes a plain index in one long page you scroll straight down
// through, under a sticky row of group names that jumps to each and marks where
// you are. Nothing animates.
//   leaves     the cards Feranno built (levelOf, js/views.js), by section
//   roots      the saved links, by kind, each row opening its link
//   1–9        jump to a group
//   ← →        the group before / after (stopping at the ends)
//   Esc        back to the stop the picker marks
//   Shift ↑ ↓  the level before / after down the page: leaves, trunk, roots; top down lists the trunk first (js/walk.js)
// A card row with a picture or a note opens the same detail view the cards do;
// a row that links somewhere goes there. ?shape=leaves and ?shape=list open
// straight into one.
// Styles: css/style.css, "Boring mode".
// ================================================================

import { SECTIONS } from "./content.js";
import { openItem } from "./panel.js";
import { records, levelOf, byTone } from "./views.js";
import { view } from "./state.js";

const el = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) if (v != null) e.setAttribute(k, v);
  e.append(...kids.filter((k) => k != null && k !== false));
  return e;
};
// The press on a heading that walks on from its level (js/walk.js)
function through(level, name) {
  const b = el("button", { type: "button", class: "b-through", "data-level": level, "aria-label": `↓ ${name}` }, "↓");
  b.addEventListener("click", () => dispatchEvent(new CustomEvent("walk-on", { detail: level })));
  return b;
}
// One item as a row: its title, what it is, and when (its tab)
function row(item, section) {
  const title = item.title ?? item.caption ?? "untitled";
  const meta = [item.subtitle, section.tabs ? item.tab : null].filter(Boolean).join(" · ");
  const kids = [el("span", { class: "b-title" }, title), meta ? el("span", { class: "b-meta" }, meta) : null];
  if (item.noteHref) return el("a", { class: "b-row", href: item.noteHref }, ...kids);
  if (item.image || item.note || item.video) {
    const b = el("button", { type: "button", class: "b-row" }, ...kids);
    b.addEventListener("click", () => openItem(item));
    return b;
  }
  return el("span", { class: "b-row" }, ...kids);
}

export function initBoring(scene) {
  const root = el("section", { id: "boring", "aria-label": "Plain index", hidden: "" });
  const tabs = el("div", { class: "b-tabs", role: "tablist", "aria-label": "Groups" });
  const panel = el("div", { class: "b-panel", role: "tabpanel" });
  root.append(tabs, panel);
  document.body.append(root);

  let current = 0, before = "dust", on = false;      // before: the shape to go back to; dust when the page opened here
  let buttons = [], blocks = [], seen = null;      // seen: the level last told to the walk
  const all = records();
  const leaves = new Set(all.filter((r) => levelOf(r) === "leaf").map((r) => r.item));
  const links = all.filter((r) => levelOf(r) === "root");

  // The groups one after another, so you can scroll straight down through all of them;
  // the names above jump to one and mark where you are. Each is { level, name, id, rows }.
  // One index for the whole tree: the leaf cards by section (the branches), the trunk cards by kind,
  // then the roots, every saved link in one list, most comedic first (Feranno's tone tags)
  const groupsOf = () => {
    const sections = SECTIONS.filter((s) => (s.items ?? []).some((it) => leaves.has(it))).map((s) => {
      const items = s.items.filter((it) => leaves.has(it));
      return { level: "leaves", name: s.label ?? s.name, id: s.name, rows: (s.tabs ?? [null]).flatMap((tab) => items.filter((it) => !s.tabs || it.tab === tab)).map((it) => row(it, s)) };
    });
    const trunk = all.filter((r) => levelOf(r) === "trunk");
    const sectionOf = (name) => SECTIONS.find((s) => s.name === name);
    const trunkGroup = { level: "trunk", name: "Trunk", id: "trunk", rows: trunk.map((r) => row(r.item, sectionOf(r.section))) };
    const rootGroup = { level: "roots", name: "Roots", id: "roots", rows: byTone(links).map((r) =>
      el("a", { class: "b-row", href: r.url, target: "_blank", rel: "noopener" }, el("span", { class: "b-title" }, r.title), r.by ? el("span", { class: "b-meta" }, r.by) : null)) };
    return (view.topDown ? [trunkGroup, ...sections, rootGroup] : [...sections, trunkGroup, rootGroup]).filter((g) => g.rows.length);   // top down: the trunk first (js/walk.js)
  };
  function build() {
    const shown = groupsOf();
    current = 0;
    buttons = shown.map((g, i) => {
      const b = el("button", { type: "button", role: "tab", title: `${g.name} (${i + 1})` }, g.name);
      b.addEventListener("click", () => show(i));
      return b;
    });
    tabs.replaceChildren(...buttons);
    blocks = shown.map((g) => el("section", { class: "b-section", id: `b-${g.id}`, "data-level": g.level, "aria-label": g.name },
      el("h2", { class: "b-heading" }, g.name, through(g.level, g.name)), el("ul", { class: "b-rows" }, ...g.rows.map((r) => el("li", {}, r)))));
    panel.replaceChildren(...blocks);
  }
  build();

  // mark the section you're reading: the last one whose top has passed the tabs
  function mark() {
    const line = tabs.getBoundingClientRect().bottom + 24;
    let at = 0;
    blocks.forEach((b, i) => { if (b.getBoundingClientRect().top <= line) at = i; });
    if (scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2) at = blocks.length - 1;   // the end; a page too short to scroll starts on its first group
    current = at;
    const level = blocks[at]?.dataset.level;                // the level a walk goes on from
    if (level !== seen) { seen = level; dispatchEvent(new CustomEvent("walk-seen", { detail: level })); }
    buttons.forEach((b, j) => b.setAttribute("aria-selected", String(j === current)));
  }
  addEventListener("scroll", () => { if (on) mark(); }, { passive: true });

  // jump to section i (stops at the first and last)
  function show(i) {
    current = Math.max(0, Math.min(blocks.length - 1, i));
    const top = blocks[current].getBoundingClientRect().top + scrollY - tabs.offsetHeight - 16;
    scrollTo({ top: current === 0 ? 0 : top, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    buttons.forEach((b, j) => b.setAttribute("aria-selected", String(j === current)));
  }

  function enter() {
    if (on) return;
    on = true;
    document.body.classList.add("boring");
    root.hidden = false;
    scene?.setPaused?.(true);
    mark();                                // (the keys work without focusing a tab)
  }
  function leave() {
    if (!on) return;
    on = false;
    document.body.classList.remove("boring");
    root.hidden = true;
    scene?.setShape?.(before === "boring" ? "wire" : before);
    scene?.setPaused?.(false);
  }

  // the flip reorders the page: top down lists the trunk first, and the page starts over
  addEventListener("walk-flip", () => { build(); seen = null; scrollTo(0, 0); mark(); });
  // a walk step: the first group of that level
  addEventListener("walk-to", (e) => {
    const i = blocks.findIndex((b) => b.dataset.level === e.detail);
    if (i >= 0) { show(i); buttons[i].focus({ preventScroll: true }); }
  });

  addEventListener("boring-on", (e) => { before = e.detail ?? before; enter(); });
  addEventListener("boring-off", leave);

  addEventListener("keydown", (e) => {
    if (!on || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target.closest?.("input, textarea, select, [contenteditable]")) return;
    if (document.querySelector("dialog[open]")) return;   // the detail view handles its own keys
    if (/^[1-9]$/.test(e.key) && +e.key <= blocks.length) { show(+e.key - 1); buttons[current].focus({ preventScroll: true }); }
    // the arrows stop at the first and last section, like scrolling does
    else if (e.key === "ArrowRight") { show(current + 1); buttons[current].focus({ preventScroll: true }); }
    else if (e.key === "ArrowLeft") { show(current - 1); buttons[current].focus({ preventScroll: true }); }
    else if (e.key === "Escape") dispatchEvent(new Event("boring-off"));
    else return;
    e.preventDefault();
  });

  // ?shape=boring opens straight into it
  if (scene?.shape?.() === "boring") enter();
  return { enter, leave, on: () => on };
}
