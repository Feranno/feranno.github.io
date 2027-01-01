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
// The level order down the page is leaves, trunk, roots (top down lists the trunk first); js/walk.js does the step.
// The keys (1–9 to a group, h l or ← → to the group before / after, Shift ↑ ↓ to the level
// before / after, Esc back to the stop the picker marks) are in js/keys.js.
// A card row with a picture or a note opens the same detail view the cards do;
// a row that links somewhere goes there. ?shape=leaves and ?shape=list open
// straight into one.
// Styles: css/style.css, "Boring mode".
// ================================================================

import { PEEL } from "./captain-words.js";
import { SECTIONS } from "./content.js";
import { openItem, openProjectPage, TABS, readingSections } from "./panel.js";
import { records, levelOf, byTone } from "./views.js";
import { view } from "./state.js";

const el = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) if (v != null) e.setAttribute(k, v);
  e.append(...kids.filter((k) => k != null && k !== false));
  return e;
};
// One item as a row: its title, what it is, and when (its tab)
function row(item, section) {
  const title = item.title ?? item.caption ?? "untitled";
  const meta = [item.cardDate, item.subtitle, section.tabs ? item.tab : null].filter(Boolean).join(" · ");
  const kids = [el("span", { class: "b-title" }, title), meta ? el("span", { class: "b-meta" }, meta) : null];
  if (item.noteHref) {
    const a = el("a", { class: "b-row", href: item.noteHref }, ...kids);
    // a project's page opens over the index in the site's palette and translucent overlay, like the computer's popup
    if (section.name === "projects") a.addEventListener("click", (e) => { if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) { e.preventDefault(); openProjectPage(item.noteHref, title); } });
    return a;
  }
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

  let current = 0, before = "wire", on = false;      // before: the shape to go back to; wire when the page opened here
  let buttons = [], blocks = [], seen = null;      // seen: the level last told to the walk
  const all = records();
  const leaves = new Set(all.filter((r) => levelOf(r) === "leaf").map((r) => r.item));
  const trunk = new Set(all.filter((r) => levelOf(r) === "trunk").map((r) => r.item));
  const links = all.filter((r) => levelOf(r) === "root");

  // The groups one after another, so you can scroll straight down through all of them;
  // the names above jump to one and mark where you are. Each is { level, name, id, rows }.
  // One index for the whole tree: the leaf cards by section (the branches), the trunk cards by kind,
  // then the roots, every saved link in one list, most comedic first (Feranno's tone tags)
  const groupsOf = () => {
    const sub = (label) => el("span", { class: "b-sub" }, label);
    const sectionRows = (name) => {
      const s = SECTIONS.find((x) => x.name === name);
      const items = (s?.items ?? []).filter((it) => leaves.has(it) || trunk.has(it));
      if (!items.length) return [];
      return [sub(s.label ?? s.name), ...(s.tabs ?? [null]).flatMap((tab) => items.filter((it) => !s.tabs || it.tab === tab)).map((it) => row(it, s))];
    };
    // the same three tabs as the page's names row (js/panel.js): Home, Inspiration; no trunk or roots
    // Home's Contact section sits above Blog, on desktop and phone alike (one tab each)
    const contact = () => [sub("Contact"), el("p", { class: "b-text" }, PEEL.about, " ", el("a", { href: "about/" }, "more →"))];
    const rowsOf = (t) => t.sections.flatMap((name) => (t.name === "home" && name === "projects" ? [...contact(), ...sectionRows(name)] : sectionRows(name)));
    return TABS.map((t) => ({ level: "leaves", name: t.label, id: t.name, rows: rowsOf(t) })).filter((g) => g.rows.length);
  };
  // one tab (phones too): the picked tab's group alone, the others hidden
  const separate = () => true;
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
      el("h2", { class: "b-heading" }, g.name), el("ul", { class: "b-rows" }, ...g.rows.map((r) => el("li", {}, r)))));
    panel.replaceChildren(...blocks);
    if (separate()) blocks.forEach((b, j) => { b.hidden = j !== 0; });
  }
  build();

  // mark the section you're reading: the last one whose top has passed the tabs
  function mark() {
    if (separate()) { buttons.forEach((b, j) => b.setAttribute("aria-selected", String(j === current))); return; }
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
    if (separate()) { blocks.forEach((b, j) => { b.hidden = j !== current; }); scrollTo({ top: 0, behavior: "instant" }); buttons.forEach((b, j) => b.setAttribute("aria-selected", String(j === current))); return; }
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

  // ?shape=boring opens straight into it
  if (scene?.shape?.() === "boring") enter();
  // What js/keys.js drives: the groups stop at the first and last, like scrolling does
  const focusTab = () => buttons[current]?.focus({ preventScroll: true });
  const jump = (i) => { if (i < 0 || i >= blocks.length) return false; show(i); focusTab(); };
  return { enter, leave, on: () => on, jump, step: (by) => { show(current + by); focusTab(); } };
}
