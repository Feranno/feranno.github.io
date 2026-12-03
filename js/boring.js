// ================================================================
// BORING MODE: the fifth shape in Thauma's orrery (js/everything.js).
//
// Choosing it takes the spheres away entirely. The canvas stops drawing and
// the homepage becomes a plain index: the six sections as a row of names,
// one section's contents underneath as plain rows. Nothing animates.
//   1–6        jump to a section
//   ← →        the section before / after
//   Esc        back to the spheres (or Thauma, in the motto)
//   scrolling  past the bottom (or top) moves to the next (or previous)
//              section, with a lighter pull than the spheres (js/scroll-sections.js)
// A row with a picture or a note opens the same detail view the cards do;
// a row that links somewhere goes there. Lasts for the visit, like the
// palette; ?shape=boring opens straight into it.
// Styles: css/style.css, "Boring mode".
// ================================================================

import { SECTIONS } from "./content.js";
import { openItem } from "./panel.js";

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
    : part.href ? el("a", { href: part.href }, part.text) : (part.mark ?? part.text ?? ""));
};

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

  let current = 0, before = "wire", on = false;
  const buttons = SECTIONS.map((s, i) => {
    const b = el("button", { type: "button", role: "tab", title: `${s.label ?? s.name} (${i + 1})` }, s.label ?? s.name);
    b.addEventListener("click", () => show(i));
    tabs.append(b);
    return b;
  });

  function show(i) {
    current = (i + SECTIONS.length) % SECTIONS.length;
    const s = SECTIONS[current];
    buttons.forEach((b, j) => b.setAttribute("aria-selected", String(j === current)));
    const out = [];
    if (typeof s.blurb === "string") out.push(el("p", { class: "b-blurb" }, s.blurb));
    else if (s.blurb?.lines) out.push(el("p", { class: "b-blurb" }, ...s.blurb.lines.flatMap((l, k) => k ? [el("br"), ...rich(l)] : rich(l))));
    out.push(...body(s.body ?? []));
    const items = s.items ?? [];
    if (items.length) {
      // newest tab first, so the latest things are on top
      const order = s.tabs ? [...s.tabs].reverse() : [null];
      const ul = el("ul", { class: "b-rows" });
      for (const tab of order) for (const item of items.filter((it) => !s.tabs || it.tab === tab)) ul.append(el("li", {}, row(item, s)));
      out.push(ul);
    }
    if (!out.length) out.push(el("p", { class: "b-blurb" }, "nothing here yet"));
    panel.replaceChildren(...out);
  }

  function enter() {
    if (on) return;
    on = true;
    document.body.classList.add("boring");
    root.hidden = false;
    scene?.setPaused?.(true);
    show(current);
    buttons[current].focus({ preventScroll: true });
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
    if (/^[1-9]$/.test(e.key) && +e.key <= SECTIONS.length) { show(+e.key - 1); buttons[current].focus(); }
    // the arrows stop at the first and last section, like scrolling does
    else if (e.key === "ArrowRight") { if (current < SECTIONS.length - 1) show(current + 1); buttons[current].focus(); }
    else if (e.key === "ArrowLeft") { if (current > 0) show(current - 1); buttons[current].focus(); }
    else if (e.key === "Escape") dispatchEvent(new Event("boring-off"));
    else return;
    e.preventDefault();
  });

  // ?shape=boring opens straight into it
  if (scene?.shape?.() === "boring") enter();
  // for scrolling through sections (js/scroll-sections.js)
  return {
    enter, leave, on: () => on,
    index: () => current,
    count: SECTIONS.length,
    labelOf: (i) => SECTIONS[i]?.label ?? SECTIONS[i]?.name,
    go: (i) => { show(i); buttons[current].focus({ preventScroll: true }); },
  };
}
