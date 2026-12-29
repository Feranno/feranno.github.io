// ================================================================
// LOOKS: the picker in the top-right. Five dots and the palette's name;
// pressing them opens one panel with every palette, the skins and the four
// stops of the spine, so a visitor sees all the looks at once and picks any
// of them with one press.
//   colors        cell, light, titanium, forest, sea glass (js/theme.js),
//                 then skins that keep the palette: wire, dust, fractal (the spheres' old shapes)
//   view          the tree, bottom up (levelOf, js/views.js); a load with no address opens on the wire sphere with the light palette and grid, scrolling page; phones open on the plain index in light, mycelium off.
//                 concentric arcs  rings by year holding all 299 saved links
//                 list             the plain index of the whole tree (leaves, branches, trunk, roots), no 3D scene (js/boring.js)
//                 The line views are the cloud with the lines of js/environment.js behind it.
// The plain index has a walk (js/walk.js): Shift ↑ ↓ go level to level.
// The three shapes hold the year rings (js/yearshapes.js).
// Nothing picked here is kept: every load with no address opens on the original cloud with the
// light palette and grid (scrolling page), and only an address (?shape=, ?palette=, ?overlays=) opens on another.
// Styles: css/style.css, "Look picker".
// ================================================================

import { CHOICES, getTheme, choose, swatch } from "./theme.js";
import { shellShape } from "./config.js";
import { SECTIONS } from "./content.js";
import { view, page, setPageMode } from "./state.js";
import { initYearShapes } from "./yearshapes.js";
import { initWalk } from "./walk.js";

// the views that draw lines (js/environment.js): the cloud with the lines behind it
const LINE_LOOKS = { "concentric arcs": "arcs" };
// The four stops, bottom up. The level names are placeholders for Feranno to write.
const STOPS = [
  { look: "concentric arcs", level: "arcs" },
];
const VIEWS = STOPS.map((s) => s.look);
const ARCS = "concentric arcs";
const FIRST = ARCS;                                             // where an unknown name opens (the default visit is wire, wanted() below)
// the spheres' old shapes, now skins beside the colors: the scene shape each one draws
const SKINS = { wire: "wire", dust: "dust", cloud: "wire", "original cloud": "wire", fractal: "fractal" };
const CLOUD = new Set(["cloud", "original cloud"]);                                // wonder's clouds of sparks, with no lines behind them ("original cloud" is the sparks as they were before the year rings: no rings, no hover names)
// Overlays, apart from the shape: the grid of squares and mycelium growing on it.
const OVERLAYS = ["grid", "mycelium"];
const overlaysAsked = () => new Set("grid".split(",").filter((o) => OVERLAYS.includes(o)));
export const openingOverlays = () => ({ grid: overlaysAsked().has("grid"), mycelium: overlaysAsked().has("mycelium") });

// A look asked for under an earlier name opens on the nearest of today's
const OLD = { sections: "concentric arcs", "world lines": "concentric arcs", "trunk and forks": "concentric arcs", tone: "concentric arcs", "mirrored lens": "concentric arcs", plain: "concentric arcs", leaves: "concentric arcs", boring: "concentric arcs", list: "concentric arcs" };
const nameOf = (look) => {
  const n = OLD[look] ?? look;
  return VIEWS.includes(n) || SKINS[n] || n === "none" ? n : FIRST;               // spheres, mycelium, one thought and the rest are gone
};
// Every load opens on the default: a view picked earlier is not kept, only an address asks for another
const wanted = () => "original cloud";   // every load opens on the original cloud, phones included

// The look a visit opens on, as js/scene.js shapes: what the address asks,
// else wire
export function openingLook() {
  const name = nameOf(wanted());
  if (SKINS[name]) return { shape: SKINS[name], wonder: CLOUD.has(name), name };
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
  // Three slot-named groups (color, shape, layout) and six rarely used choices under "more"
  const group = (name) => el("div", { class: "looks-skins", role: "group", "aria-label": name });
  const shapeGroup = group("shape");
  const layoutGroup = group("layout");
  const more = el("details", { class: "looks-more" }, el("summary", {}, "more"));
  const moreGroup = group("more");
  more.append(moreGroup);
  colorGroup.after(el("p", { class: "looks-label" }, "shape"), shapeGroup, el("p", { class: "looks-label" }, "layout"), layoutGroup, more);
  const overlays = openingOverlays();
  const overlayButtons = OVERLAYS.map((o) => {
    const b = el("button", { type: "button", "aria-pressed": String(overlays[o]) }, o);
    b.dataset.overlay = o;
    b.addEventListener("click", () => { if (look() === ARCS) return;   // arcs allows no overlay: the visitor's choices wait, untouched, until they leave
      overlays[o] = !overlays[o]; b.setAttribute("aria-pressed", String(overlays[o])); dispatchEvent(new CustomEvent("overlays", { detail: { ...overlays } })); });
    moreGroup.append(b);
    return b;
  });

  // The reading page: one tab at a time, or one scrolling page. The labels are placeholders for Feranno to write.
  const pageButtons = [["one tab", true], ["scroll", false]].map(([label, single]) => {
    const b = el("button", { type: "button", "aria-pressed": String(page.single === single) }, label);
    b.addEventListener("click", () => { setPageMode(single); pageButtons.forEach(([x, v]) => x.setAttribute("aria-pressed", String(page.single === v))); });
    layoutGroup.append(b);
    return [b, single];
  });

  const inPlain = () => document.body.classList.contains("boring");
  // (the shape is "boring" before js/boring.js has opened the plain index on a visit that starts there)
  let lines = openingLook().lines || null;                        // a line shape on: wonder, with the lines for a background
  let tab = openingLook().name ?? FIRST;                     // the line stop or skin a visit is on, apart from the list
  view.key = "section";
  const linesOf = (name) => LINE_LOOKS[name];
  const yearShapes = initYearShapes(scene);                       // the year rings inside wire, fractal and cloud
  const look = () => inPlain() || scene.shape() === "boring" ? "list" : tab;
  const setNoShape = (on) => { document.body.classList.toggle("no-shape", on); scene.setPaused?.(on); };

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

  const LABELS = { [ARCS]: "arcs", list: "plain index", none: "no shape" };   // plain index: js/boring.js; no shape: no scene, only the grid and mycelium overlays
  const COMMON = new Set(["original cloud", "wire", "fractal", "list"]);   // the rest sit under "more"
  const skinButtons = [ARCS, ...Object.keys(SKINS), "list", "none"].map((s) => {
    const b = el("button", { type: "button", "aria-pressed": "false" }, LABELS[s] ?? s);
    b.dataset.look = s;
    b.addEventListener("click", () => open_(s));
    (COMMON.has(s) ? shapeGroup : moreGroup).append(b);
    return b;
  });
  initWalk({ look });
  // The plain index fills the page under the panel, so going to it closes the picker
  const open_ = (name) => { go(name); if (name === "list") open(false); };

  // Move to look `next` from wherever the page is.
  function go(next) {
    const now = look();
    if (next === now) return;
    if (!next) next = FIRST;
    if (lines) { lines = null; dispatchEvent(new Event("worldlines-off")); }   // js/grid.js puts the mycelium back
    if (now === "none") setNoShape(false);
    if (now === "list") dispatchEvent(new Event("boring-off"));   // unpauses the scene and puts back the shape from before
    if (scene.wonder()) {
      scene.setWonder(false);
      dispatchEvent(new Event("wonder-closed"));                    // js/layers.js starts its count over
    }
    if (next === "list") {
      const before = scene.shape();
      scene.setShape("boring");
      dispatchEvent(new CustomEvent("boring-on", { detail: before }));
    } else if (next === "none") {
      tab = next;
      view.key = "section";
      scene.setShape("wire");
      setNoShape(true);
    } else if (SKINS[next]) {
      tab = next;
      view.key = "section";
      scene.setShape(SKINS[next]);
      if (CLOUD.has(next)) { scene.setWonder(true, true); dispatchEvent(new Event("wonder-opened")); }
    } else if (next) {
      tab = next;
      view.key = "section";
      scene.setShape("wire");
      scene.setWonder(true);
      dispatchEvent(new Event("wonder-opened"));
      lines = linesOf(next); dispatchEvent(new CustomEvent("worldlines-on", { detail: lines }));
    }
    if (next === ARCS) dispatchEvent(new Event("filter-cancel"));   // a peeled sphere does not come into arcs
    refresh();
  }

  let lastStop = ARCS;                                           // the stop a skin sits over, for "none"
  function refresh() {
    const palette = getTheme(), now = look();
    if (!SKINS[now] && now !== "none") lastStop = now;
    for (const b of paletteButtons) b.setAttribute("aria-pressed", String(b.dataset.palette === palette));
    for (const d of dots.children) d.classList.toggle("on", d.dataset.palette === palette);
    for (const b of skinButtons) b.setAttribute("aria-pressed", String(b.dataset.look === now));
    for (const b of overlayButtons) {                           // arcs draws no grid or mycelium; the buttons keep the earlier choice for when arcs ends
      b.disabled = now === ARCS;
      b.setAttribute("aria-pressed", String(overlays[b.dataset.overlay]));
    }
    const sphereNavigation = shellShape(now) && !inPlain();
    const wasSphereNavigation = document.body.classList.contains("sphere-navigation");
    document.body.classList.toggle("sphere-navigation", sphereNavigation);
    document.body.classList.toggle("cloud-navigation", CLOUD.has(now) && !inPlain());
    if (sphereNavigation && !wasSphereNavigation) document.body.classList.add("sphere-landing");
    if (!sphereNavigation) document.body.classList.remove("sphere-landing");
    yearShapes(now);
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
    if (!inPlain() && !lines && !SKINS[tab]) { const back = LINE_LOOKS[tab] ? tab : ARCS; tab = ""; go(back); }
    refresh();
  }));

  // ?wonder=1 opens on the clouds
  if (openingLook().wonder) scene.setWonder(true, true);   // snap: no wire shells closing at load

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
