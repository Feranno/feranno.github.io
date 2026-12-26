// ================================================================
// LOOKS: the picker in the top-right. Five dots and the palette's name;
// pressing them opens one panel with every palette, the skins and the four
// stops of the spine, so a visitor sees all the looks at once and picks any
// of them with one press.
//   colors        cell, light, titanium, forest, sea glass (js/theme.js),
//                 then two skins that keep the palette: wire, fractal (the spheres' old shapes)
//   view          the tree, bottom up (levelOf, js/views.js); every load opens on concentric arcs with the cell palette.
//                 sections         trunk and forks, one fork per section, with two figures that come
//                                  out when the page is still (js/characters.js)
//                 concentric arcs  rings by year holding all 299 saved links
//                 list             the plain index of the whole tree (leaves, branches, trunk, roots), no 3D scene (js/boring.js)
//                 The line views are the cloud with the lines of js/environment.js behind it.
// The plain index and sections have a walk (js/walk.js): the levels one after another, and the tone regroup.
// Sections and concentric arcs have a list panel and "list" button (js/viewlist.js).
// Nothing picked here is kept: every load opens on concentric arcs with the cell
// palette, and only an address (?shape=, ?palette=) opens on another.
// Styles: css/style.css, "Look picker".
// ================================================================

import { ASKED } from "./config.js";
import { CHOICES, getTheme, choose, swatch } from "./theme.js";
import { SECTIONS } from "./content.js";
import { view } from "./state.js";
import { initViewList } from "./viewlist.js";
import { initWalk } from "./walk.js";

// the views that draw lines (js/environment.js): the cloud with the lines behind it
const LINE_LOOKS = { sections: "forks", "concentric arcs": "arcs" };
const TONE_LINES = "trunk";                                       // sections regrouped by tone: one fork per tone step
// The four stops, bottom up. The level names are placeholders for Feranno to write.
const STOPS = [
  { look: "sections", level: "sections" },
  { look: "concentric arcs", level: "arcs" },
  { look: "list", level: "plain index" },
];
const VIEWS = STOPS.map((s) => s.look);
const FIRST = "concentric arcs";                                  // the default, and where an unknown name opens
// the spheres' old shapes, now skins beside the colors: the scene shape each one draws
const SKINS = { wire: "wire", fractal: "fractal" };
// A look asked for under an earlier name opens on the nearest of today's
const OLD = { "world lines": "sections", "trunk and forks": "sections", tone: "sections", "mirrored lens": "sections", plain: "list", leaves: "list", boring: "list", cloud: "wire" };
const nameOf = (look) => {
  const n = OLD[look] ?? look;
  return VIEWS.includes(n) || SKINS[n] ? n : FIRST;               // spheres, mycelium, one thought and the rest are gone
};
// Every load opens on the default: a view picked earlier is not kept, only an address asks for another
const wanted = () => ASKED.get("shape");

// The look a visit opens on, as js/scene.js shapes: what the address asks,
// else concentric arcs
export function openingLook() {
  const name = nameOf(wanted());
  if (name === "list") return { shape: "boring", wonder: false };
  if (SKINS[name]) return { shape: SKINS[name], wonder: false, name };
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
  if (!root) return null;
  const toggle = root.querySelector("#looks-toggle");
  const panel = root.querySelector("#looks-panel");
  const dots = root.querySelector(".looks-dots");
  const colorGroup = root.querySelector(".looks-colors");
  const skinGroup = el("div", { class: "looks-skins", role: "group", "aria-label": "skins" });
  colorGroup.after(skinGroup);
  const shapeGroup = root.querySelector(".looks-shapes");

  const inPlain = () => document.body.classList.contains("boring");
  // (the shape is "boring" before js/boring.js has opened the plain index on a visit that starts there)
  let lines = openingLook().lines || null;                        // a line shape on: wonder, with the lines for a background
  let tab = openingLook().name ?? FIRST;                     // the line stop or skin a visit is on, apart from the list
  view.key = "section";
  let byTone = false;                                             // sections regrouped by tone
  const linesOf = (name) => name === "sections" && byTone ? TONE_LINES : LINE_LOOKS[name];
  const viewList = initViewList();                                // the list panel on sections and concentric arcs
  const look = () => inPlain() || scene.shape() === "boring" ? "list" : tab;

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
    b.addEventListener("click", () => { choose(c.id); refresh(); });
    colorGroup.append(b);
    return b;
  });

  const skinButtons = Object.keys(SKINS).map((s) => {
    const b = el("button", { type: "button", "aria-pressed": "false" }, s);
    b.dataset.look = s;
    b.addEventListener("click", () => open_(s));
    skinGroup.append(b);
    return b;
  });
  const shapeButtons = STOPS.map(({ look: s, level }) => {
    const b = el("button", { type: "button", "aria-pressed": "false" }, level, el("small", {}, s === level ? "list" : s));
    b.dataset.look = s;
    b.addEventListener("click", () => open_(s));
    shapeGroup.append(b);
    return b;
  });
  const tone = {
    get: () => byTone,
    set(on) {
      byTone = on;
      if (tab === "sections" && lines) { lines = linesOf("sections"); dispatchEvent(new CustomEvent("worldlines-on", { detail: lines })); }
      refresh();
    },
  };
  const walk = initWalk({ look, tone });
  // The plain index fills the page under the panel, so going to it closes the picker
  const open_ = (name) => { go(name); if (name === "list") open(false); };

  // Move to look `next` from wherever the page is.
  function go(next) {
    const now = look();
    if (next === now) return;
    if (!next) next = FIRST;
    if (lines) { lines = null; dispatchEvent(new Event("worldlines-off")); }   // js/grid.js puts the mycelium back
    if (now === "list") dispatchEvent(new Event("boring-off"));   // unpauses the scene and puts back the shape from before
    if (scene.wonder()) {
      scene.setWonder(false);
      dispatchEvent(new Event("wonder-closed"));                    // js/layers.js starts its count over
    }
    if (next === "list") {
      const before = scene.shape();
      scene.setShape("boring");
      dispatchEvent(new CustomEvent("boring-on", { detail: before }));
    } else if (SKINS[next]) {
      tab = next;
      view.key = "section";
      scene.setShape(SKINS[next]);
    } else if (next) {
      tab = next;
      view.key = "section";
      scene.setShape("wire");
      scene.setWonder(true);
      dispatchEvent(new Event("wonder-opened"));
      lines = linesOf(next); dispatchEvent(new CustomEvent("worldlines-on", { detail: lines }));
    }
    refresh();
  }

  let lastStop = FIRST;                                           // the stop a skin sits over, for "none"
  function refresh() {
    const palette = getTheme(), now = look();
    if (!SKINS[now]) lastStop = now;
    for (const b of paletteButtons) b.setAttribute("aria-pressed", String(b.dataset.palette === palette));
    for (const d of dots.children) d.classList.toggle("on", d.dataset.palette === palette);
    for (const b of skinButtons.concat(shapeButtons)) b.setAttribute("aria-pressed", String(b.dataset.look === now));
    viewList(now, byTone);
    walk();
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
  // Esc in the plain index leaves it without the picker (js/keys.js): keep the
  // marks true. A microtask, so boring.js has handled the
  // event first, whichever listener was added first.
  addEventListener("boring-on", () => queueMicrotask(refresh));
  // Esc leaves to the shape from before, which is the dust orb on a visit that opened here, and
  // the lines are off either way: put the picker's stop back (the one before, else the first)
  addEventListener("boring-off", () => queueMicrotask(() => {
    if (!inPlain() && !lines && !SKINS[tab]) { const back = LINE_LOOKS[tab] ? tab : FIRST; tab = ""; go(back); }
    refresh();
  }));

  // ?wonder=1 opens on the clouds
  if (openingLook().wonder) scene.setWonder(true);

  refresh();

  // What js/keys.js drives: the stops bottom up, and the skins
  return {
    stops: STOPS.map((s) => ({ look: s.look, level: s.level })),
    look,
    go: open_,
    skins: ["none", ...Object.keys(SKINS)],
    skin: () => SKINS[look()] ? look() : "none",
    setSkin: (name) => open_(name === "none" ? lastStop : name),
  };
}
