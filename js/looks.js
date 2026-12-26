// ================================================================
// LOOKS: the picker in the top-right. Five dots and the palette's name;
// pressing them opens one panel with every palette and every view, so a
// visitor sees all the looks at once and picks any of them with one press.
//   colors        cell, light, titanium, forest, sea glass (js/theme.js)
//   view          five, each one arrangement of the site's content (js/views.js):
//                 sections      world lines, one line per section (the default)
//                 map           the site as a map of its sections and cards (js/map.js); a view leaves it
//                 tone          trunk and forks, one fork per tone step (comedic, mixed, serious);
//                               hidden until at least one card or link carries a tone
//                 list          the plain index: no 3D scene (js/boring.js); a view or Esc leaves it
//                 concentric arcs  rings by date
//                 The line views are the cloud with the lines of js/environment.js behind it.
// Sections and concentric arcs have the map's list panel and "list" button (js/viewlist.js).
// Each pick is kept in this browser (js/config.js, REMEMBERED), so a returning
// visitor opens on their last look. An address that asks (?palette=,
// ?shape=) still opens exactly as asked.
// Styles: css/style.css, "Look picker".
// ================================================================

import { ASKED, REMEMBERED, remember } from "./config.js";
import { CHOICES, getTheme, choose, swatch } from "./theme.js";
import { SECTIONS } from "./content.js";
import { records } from "./views.js";
import { view } from "./state.js";
import { initViewList } from "./viewlist.js";

// the views that draw lines (js/environment.js): the cloud with the lines behind it
const LINE_LOOKS = { sections: "field", tone: "trunk", "concentric arcs": "arcs" };
const hasTone = records().some((r) => r.tone);
// the spheres' old skins, back as views: [scene shape, wonder's clouds on]
const SPHERES = { wire: ["wire", false], cloud: ["wire", true], fractal: ["fractal", false] };
const VIEWS = ["sections", "map", ...(hasTone ? ["tone"] : []), "list", "concentric arcs", ...Object.keys(SPHERES)];
// A look kept (or asked for) under an earlier name opens on the nearest of today's
const OLD = { "world lines": "sections", "trunk and forks": "tone", plain: "list", boring: "list", "mirrored lens": "tone" };
const nameOf = (look) => {
  const n = OLD[look] ?? look;
  return VIEWS.includes(n) ? n : "sections";                      // spheres, mycelium, one thought and the rest are gone
};
const wanted = () => ASKED.has("shape") ? ASKED.get("shape") : REMEMBERED.look;

// The look a visit opens on, as js/scene.js shapes: what the address asks,
// else the visitor's last pick, else sections
export function openingLook() {
  const name = nameOf(wanted());
  if (name === "map") return { shape: "dust", wonder: false, map: true };
  if (name === "list") return { shape: "boring", wonder: false };
  if (SPHERES[name]) return { shape: SPHERES[name][0], wonder: SPHERES[name][1], name };
  return { shape: "wire", wonder: true, lines: LINE_LOOKS[name], name };
}

const el = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  e.append(...kids);
  return e;
};

// Nested rings in the sphere colors, outermost sphere on the outside: the
// spheres seen head-on, small
function rings(colors) {
  const step = 100 / colors.length;
  const stops = [...colors].reverse().map((c, i) => `${c} ${(i * step).toFixed(1)}% ${((i + 1) * step).toFixed(1)}%`);
  return `radial-gradient(circle closest-side, ${stops.join(", ")})`;
}

export function initLooks(scene) {
  const root = document.querySelector("#looks");
  if (!root) return;
  const toggle = root.querySelector("#looks-toggle");
  const panel = root.querySelector("#looks-panel");
  const dots = root.querySelector(".looks-dots");
  const colorGroup = root.querySelector(".looks-colors");
  const shapeGroup = root.querySelector(".looks-shapes");

  const inPlain = () => document.body.classList.contains("boring");
  const inMap = () => document.body.classList.contains("mapmode");
  // (the shape is "boring" before js/boring.js has opened the plain index on a visit that starts there)
  let lines = openingLook().lines || null;                        // a line shape on: wonder, with the lines for a background
  let tab = openingLook().name ?? "sections";                     // which of the three line views a visit is on, apart from the list and the map
  view.key = tab === "tone" ? "tone" : "section";
  const viewList = initViewList();                                // the list panel on sections and concentric arcs
  const look = () => inMap() ? "map" : inPlain() || scene.shape() === "boring" ? "list" : tab;

  const paletteButtons = CHOICES.map((c) => {
    const { bg, colors } = swatch(c.id, SECTIONS);
    const dot = el("i");
    dot.style.setProperty("--dot", colors[Math.floor(colors.length / 2) - 1]);   // a middle sphere's color: the outer ones are pale in most palettes
    dot.dataset.palette = c.id;
    dots.append(dot);
    const chip = el("span", { class: "swatch" });
    chip.style.setProperty("--swatch-bg", bg);
    chip.style.setProperty("--swatch-rings", rings(colors));
    const b = el("button", { type: "button", "aria-pressed": "false" }, chip, c.label);
    b.dataset.palette = c.id;
    b.addEventListener("click", () => { choose(c.id); remember({ palette: c.id }); refresh(); });
    colorGroup.append(b);
    return b;
  });

  const shapeButtons = VIEWS.map((s) => {
    const b = el("button", { type: "button", "aria-pressed": "false" }, s);
    b.dataset.look = s;
    b.addEventListener("click", () => open_(s));
    shapeGroup.append(b);
    return b;
  });
  // The list fills the page under the panel, and the map does too, so going there closes the picker
  const open_ = (name) => { go(name); if (name === "list" || name === "map") open(false); };

  // Move to look `next` from wherever the page is.
  function go(next) {
    const now = look();
    if (next === now) return;
    if (!next) next = "sections";
    if (lines) { lines = null; dispatchEvent(new Event("worldlines-off")); }   // js/grid.js puts the mycelium back
    if (now === "list") dispatchEvent(new Event("boring-off"));   // unpauses the scene and puts back the shape from before
    if (now === "map") dispatchEvent(new Event("map-off"));        // unpauses the scene and puts back the shape from before
    if (scene.wonder()) {
      scene.setWonder(false);
      dispatchEvent(new Event("wonder-closed"));                    // js/layers.js starts its count over
    }
    if (next === "map") {
      dispatchEvent(new CustomEvent("map-on", { detail: scene.shape() }));
    } else if (next === "list") {
      const before = scene.shape();
      scene.setShape("boring");
      dispatchEvent(new CustomEvent("boring-on", { detail: before }));
    } else if (SPHERES[next]) {
      tab = next;
      view.key = "section";
      scene.setShape(SPHERES[next][0]);
      if (SPHERES[next][1]) { scene.setWonder(true); dispatchEvent(new Event("wonder-opened")); }
    } else if (next) {
      tab = next;
      view.key = next === "tone" ? "tone" : "section";
      scene.setShape("wire");
      scene.setWonder(true);
      dispatchEvent(new Event("wonder-opened"));
      lines = LINE_LOOKS[next]; dispatchEvent(new CustomEvent("worldlines-on", { detail: lines }));
    }
    remember({ look: look() });
    refresh();
  }

  function refresh() {
    const palette = getTheme(), now = look();
    for (const b of paletteButtons) b.setAttribute("aria-pressed", String(b.dataset.palette === palette));
    for (const d of dots.children) d.classList.toggle("on", d.dataset.palette === palette);
    for (const b of shapeButtons) b.setAttribute("aria-pressed", String(b.dataset.look === now));
    viewList(now);
    const name = CHOICES.find((c) => c.id === palette).label;
    toggle.setAttribute("aria-label", `Looks: ${name}, ${now}. Press to choose colors and view.`);
  }

  function open(yes) {
    panel.hidden = !yes;
    toggle.setAttribute("aria-expanded", String(yes));
    if (yes) refresh();
  }
  toggle.addEventListener("click", () => open(panel.hidden));
  // A press anywhere else closes it; Esc closes it before it can reach boring mode's Esc
  addEventListener("pointerdown", (e) => { if (!panel.hidden && !root.contains(e.target)) open(false); });
  root.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || panel.hidden) return;
    e.stopPropagation();
    open(false);
    toggle.focus();
  });
  // Esc in the plain index leaves it without the picker (js/boring.js): keep the
  // marks and the kept look true. A microtask, so boring.js has handled the
  // event first, whichever listener was added first.
  addEventListener("boring-on", () => queueMicrotask(refresh));
  addEventListener("boring-off", () => queueMicrotask(() => { remember({ look: look() }); refresh(); }));

  // ?wonder=1, or a kept cloud, opens on the clouds
  if (openingLook().wonder) scene.setWonder(true);

  refresh();
}
