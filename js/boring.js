// ================================================================
// BORING MODE: "plain index" in the look picker switches to it (js/looks.js).
//
// Choosing it takes the spheres away entirely. The canvas stops drawing and
// the homepage becomes a plain index: every section one after another as
// plain rows, in one long page you scroll straight down through, under a
// sticky row of their names that jumps to each and marks where you are.
// Nothing animates.
//   1–6        jump to a section
//   ← →        the section before / after (stopping at the ends)
//   Esc        back to the spheres (or any shape in the look picker)
// A row with a picture or a note opens the same detail view the cards do;
// a row that links somewhere goes there. The picker keeps it for the next
// visit, like the palette; ?shape=boring opens straight into it.
// The leaves stop of the look picker (js/looks.js) shows the same index limited to
// the cards Feranno built (levelOf, js/views.js): no written blocks, and only the
// sections that have such a card.
// Styles: css/style.css, "Boring mode".
// ================================================================

import { SECTIONS } from "./content.js";
import { openItem } from "./panel.js";
import { records, levelOf } from "./views.js";
import { openingLook } from "./looks.js";

const el = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) if (v != null) e.setAttribute(k, v);
  e.append(...kids.filter((k) => k != null && k !== false));
  return e;
};
// content.js text: a string, or a list of strings, { text, href } links, { mark } words and "\n" breaks
const rich = (t) => {
  if (t == null) return [];
  if (!Array.isArray(t)) return [String(t)];
  return t.map((part) => typeof part === "string"
    ? (part === "\n" ? el("br") : part)
    : part.href ? link(part) : (part.mark ?? part.text ?? ""));
};
function link(part) {
  const a = el("a", { href: part.href }, part.text);
  if (part.blank) { a.target = "_blank"; a.rel = "noopener"; }
  return a;
}

// A section's written blocks (About, Thoughts)
function body(blocks) {
  const out = [];
  for (const b of blocks) {
    if (b.heading) out.push(el("h3", {}, b.heading));
    if (b.lead || b.text) {
      const p = el("p");
      if (b.lead) p.append(el("b", {}, b.lead), b.text ? el("br") : "");
      p.append(...rich(b.text));
      out.push(p);
    }
    if (b.label) out.push(el("p", { class: "b-sub" }, b.label));
    const list = b.list ?? b.numbered ?? b.inline;
    if (list) {
      const ul = el(b.numbered ? "ol" : "ul", { class: "b-text-list" });
      for (const item of list) ul.append(el("li", {}, ...rich(typeof item === "string" ? item : [item])));
      out.push(ul);
    }
    if (b.collections) {
      const ul = el("ul", { class: "b-rows" });
      for (const c of b.collections) ul.append(el("li", {}, el("a", { href: c.href, class: "b-row" }, el("span", { class: "b-title" }, c.text), c.sub ? el("span", { class: "b-meta" }, c.sub) : null)));
      out.push(ul);
    }
  }
  return out;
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
  const tabs = el("div", { class: "b-tabs", role: "tablist", "aria-label": "Sections" });
  const panel = el("div", { class: "b-panel", role: "tabpanel" });
  root.append(tabs, panel);
  document.body.append(root);

  let current = 0, before = "dust", on = false;      // before: the shape to go back to; dust when the page opened here
  let buttons = [], blocks = [];
  const leaves = new Set(records().filter((r) => levelOf(r) === "leaf").map((r) => r.item));

  // Every section, one after another, so you can scroll straight down
  // through all of them; the names above jump to one and mark where you are.
  // level "leaf": only the leaf cards, in the sections that have any.
  function build(level) {
    const shown = SECTIONS.filter((s) => level !== "leaf" || (s.items ?? []).some((it) => leaves.has(it)));
    current = 0;
    buttons = shown.map((s, i) => {
      const b = el("button", { type: "button", role: "tab", title: `${s.label ?? s.name} (${i + 1})` }, s.label ?? s.name);
      b.addEventListener("click", () => show(i));
      return b;
    });
    tabs.replaceChildren(...buttons);
    blocks = shown.map((s) => {
      const out = [el("h2", { class: "b-heading" }, s.label ?? s.name)];
      if (level !== "leaf") {
        if (typeof s.blurb === "string") out.push(el("p", { class: "b-blurb" }, s.blurb));
        else if (s.blurb?.lines) out.push(el("p", { class: "b-blurb" }, ...s.blurb.lines.flatMap((l, k) => k ? [el("br"), ...rich(l)] : rich(l))));
        out.push(...body(s.body ?? []));
      }
      const items = (s.items ?? []).filter((it) => level !== "leaf" || leaves.has(it));
      if (items.length) {
        const order = s.tabs ?? [null];      // in the tabs' own order: past, then 2026
        const ul = el("ul", { class: "b-rows" });
        for (const tab of order) for (const item of items.filter((it) => !s.tabs || it.tab === tab)) ul.append(el("li", {}, row(item, s)));
        out.push(ul);
      }
      if (out.length === 1) out.push(el("p", { class: "b-blurb" }, "nothing here yet"));
      return el("section", { class: "b-section", id: `b-${s.name}`, "aria-label": s.label ?? s.name }, ...out);
    });
    panel.replaceChildren(...blocks);
  }
  build(openingLook().level);
  addEventListener("boring-level", (e) => { build(e.detail); if (on) mark(); });

  // mark the section you're reading: the last one whose top has passed the tabs
  function mark() {
    const line = tabs.getBoundingClientRect().bottom + 24;
    let at = 0;
    blocks.forEach((b, i) => { if (b.getBoundingClientRect().top <= line) at = i; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) at = blocks.length - 1;   // the end
    current = at;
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
