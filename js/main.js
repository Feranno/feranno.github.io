// ================================================================
// MAIN: starts everything. Read this file first.
// ================================================================

import { initPanel, openSection } from "./panel.js";
import { SECTIONS } from "./content.js";
import { placeLists } from "./lists.js";

// 0. Put the links list where js/lists.js says (a page, inside thoughts, or
//    its own sphere), before the menu and spheres are built from SECTIONS.
// Hidden 2026-12-10 with Collections in content.js: no lists in thoughts for now.
// placeLists(SECTIONS);
import { initLooks, openingLook } from "./looks.js";
import { initBoring } from "./boring.js";
import { initGrid } from "./grid.js";
import { initKeys } from "./keys.js";
import * as panelApi from "./panel.js";
import * as themeApi from "./theme.js";
import { state, shellSections } from "./state.js";
import { records } from "./views.js";
import { initInput } from "./input.js";
import { initTheme } from "./theme.js";
import { initLogo } from "./logo.js";
import { initTimeFilter } from "./timefilter.js";
import { initSiteNav } from "./sitenav.js";
import { initMontage } from "./montage.js";
import { initTour } from "./tour.js";
import { isPhone } from "./tour-plan.js";
const PHONE = isPhone(innerWidth, matchMedia("(pointer: coarse)").matches);   // phones: no tour, montage, search or music button


// 1. The menu, panel and popup. Plain HTML, works on every browser.
initPanel();

// 2. The palette: the address's, or cell (js/theme.js).
initTheme();

// 3. The 3D scene, loaded only when the spheres are about to be seen. A visit
//    that opens on the plain index (?shape=boring) never downloads three.js (~480 KB) unless they leave it. Until it
//    arrives, `scene` is a stand-in: see lazyScene() below.
const scene = lazyScene();

// 4. The rest of the page. (The canvas, mouse and animation start in
//    lazyScene's load(), once the real scene exists.)
// The look picker, top-right: every palette and shape, the plain index (js/looks.js)
const looks = initLooks(scene);

// Boring mode: a plain index instead of spheres (js/boring.js)
const boring = initBoring(scene);
// The background: grid, world lines or mycelium, under the palette name (js/grid.js)
initGrid(scene);



// 5. A link can open a section directly: feranno.github.io/?open=anime
const asked = ({ things: "links", home: "about", inspiration: "books" })[location.hash.slice(1) || new URLSearchParams(location.search).get("open")] ?? (location.hash.slice(1) || new URLSearchParams(location.search).get("open") || "about");   // every load opens About, as a first visit does
const opening = panelApi.readingSections().find((section) => section.name === asked);   // (the reading page's sections, Things I like included)
panelApi.initNames(looks);                                       // the names row: sections, then the two views
if (opening) panelApi.land(opening, Boolean(location.hash.slice(1) || new URLSearchParams(location.search).get("open")));

// The Cmd-K lookup over every page, card and saved link (js/keys.js)
if (!PHONE) initKeys({ state, SECTIONS, panel: panelApi, looks, boring, theme: themeApi, records });



// ----------------------------------------------------------------
// The stand-in scene. It answers the questions the other modules ask
// (which shape? in wonder?) from what it has been told, and remembers the
// last value each setter was given. As soon as the spheres would show
// (a shape other than boring, not paused), it imports js/scene.js, builds
// the real scene, hands it those settings, and from then on passes every
// call straight through. Pointing at the look picker (the way out of the
// plain index) starts the download early, so the spheres are usually ready
// on the click.
// If the browser can't do WebGL, the canvas never comes: the menu still
// opens every section.
// ----------------------------------------------------------------
function lazyScene() {
  const SHAPES = ["wire", "dust", "fractal", "spikes", "boring"];      // as in js/scene.js
  const told = { shape: openingLook().shape, wonder: false, paused: false,   // shape: js/looks.js (the address's, or the wire scene)
    // Cleared: the page opens as if H had peeled every one of wonder's clouds, so there is
    // nothing to draw and three.js isn't loaded; the first press of H loads the scene.
    // Since Dec 10 the page opens on the dust orb and its rings; ?clear=1 still opens cleared.
    cleared: false };
  let starting = true;              // main.js's own startup calls don't count as a visitor asking
  queueMicrotask(() => { starting = false; });
  const later = new Map();          // setter name → its last arguments, in the order last set
  let real = null, loading = null;

  const fetchScene = () => import("./scene.js");
  // The page first: build the scene only once the cards are painted and the
  // browser has a quiet moment (at most a second later). The download starts at once.
  const afterPaint = () => new Promise((done) => requestAnimationFrame(() => setTimeout(() =>
    window.requestIdleCallback ? requestIdleCallback(done, { timeout: 1000 }) : setTimeout(done, 200))));
  function load() {
    loading ??= Promise.all([fetchScene(), afterPaint()]).then(async ([{ createScene }]) => {
      real = createScene();
      for (const [name, args] of later) real[name]?.(...args);
      later.clear();
      await real.warm();
      if (told.paused) real.setPaused(true);
      real.canvas.classList.add("scene-canvas", "arriving");     // fades in (css/style.css)
      document.body.prepend(real.canvas);
      requestAnimationFrame(() => requestAnimationFrame(() => real.canvas.classList.remove("arriving")));
      initInput(stand);
      addEventListener("resize", real.resize);
      real.start();
    }).catch((error) => {
      console.warn("3D disabled: WebGL is not available.", error);
      document.body.classList.add("no-webgl");
    });
  }
  const maybeLoad = () => { if (told.shape !== "boring" && !told.paused && !told.cleared) load(); };
  const unclear = () => { if (!starting) told.cleared = false; };

  // A setter: passed through once the scene exists; until then remembered
  // (only its latest call: these all set a state, so earlier ones don't matter)
  const setter = (name, note, asks = false) => (...args) => {
    if (real) return real[name](...args);
    if (asks) unclear();
    note?.(...args);
    later.delete(name);
    later.set(name, args);
    maybeLoad();
  };

  const stand = {
    get canvas() { return real?.canvas ?? null; },
    shape: () => real ? real.shape() : told.shape,
    wonder: () => real ? real.wonder() : told.wonder,
    layers: () => real ? real.layers() : SECTIONS,         // one sphere per section, outermost first
    sectionAt: (...a) => real?.sectionAt(...a) ?? null,
    insideVisibleSphere: (...a) => real?.insideVisibleSphere(...a) ?? true,
    cleared: () => !real && told.cleared,
    setShape: setter("setShape", (s) => { if (SHAPES.includes(s)) told.shape = s; }, true),
    setWonder: setter("setWonder", (on) => { told.wonder = on; }, true),
    setPaused(on) {
      told.paused = on;                 // kept current: load() reads it after warming up
      if (real) return real.setPaused(on);
      maybeLoad();
    },
    setRings: setter("setRings"),
    setCalm: setter("setCalm"),
    setHold: (on) => real?.setHold(on),
    setGrid: setter("setGrid"),
    setYearMode: setter("setYearMode"),
    pickYear: setter("pickYear"),
    hoverYear: (...a) => real?.hoverYear(...a),
    yearAt: (...a) => real?.yearAt(...a) ?? null,
    yearLight: (...a) => real?.yearLight(...a) ?? null,
    yearLabels: () => real?.yearLabels() ?? [],
    holdDust: setter("holdDust"),
    // Peeling only happens with the spheres on screen, so before then there is nothing to do
    peel: (...a) => real?.peel(...a),
    // ...except H bringing wonder's clouds back from cleared: that loads the scene
    peelWonder: (...a) => real ? real.peelWonder(...a) : a[0] === 0 && setter("peelWonder", null, true)(...a),
    restore: (...a) => real?.restore(...a),
    peelShells: (...a) => real?.peelShells(...a),
    shellRim: (...a) => real?.shellRim(...a) ?? null,
    shellVisible: (...a) => real?.shellVisible(...a) ?? false,
    setLinkFilter: (...a) => real?.setLinkFilter(...a),
    setOuterRing: (...a) => real?.setOuterRing(...a),
    peelBack: (...a) => real?.peelBack(...a),
    tune: (...a) => real?.tune(...a),
    ringsRate: (...a) => real?.ringsRate(...a),
  };

  // Warm the download when a visitor heads for the way out of the plain index
  const picker = document.querySelector("#looks-toggle");
  for (const type of ["pointerenter", "focus", "touchstart"]) picker?.addEventListener(type, fetchScene, { once: true, passive: true });

  maybeLoad();                      // any address that opens on spheres loads at once
  return stand;
}
initSiteNav();
initTimeFilter(scene);   // H peels the sphere's shells and the links they hold (js/timefilter.js)

// Name only the shell under the pointer; the sphere itself stays free of tags.
const shellLabel = document.createElement("span");
shellLabel.className = "shell-label";
shellLabel.hidden = true;
document.body.append(shellLabel);
function placeShellLabel() {
  const i = scene.layers().indexOf(state.hovered);
  const name = document.body.classList.contains("sphere-navigation") && i >= 0 && scene.shellVisible(i) ? shellSections[i] : null;
  const section = name && panelApi.readingSections().find((s) => s.name === name);
  shellLabel.hidden = !section;
  if (section) {
    shellLabel.textContent = section.label ?? section.name;
    const x = Math.min(innerWidth - 100, Math.max(0, (state.mouse.x + 1) * innerWidth / 2 + 14));
    const y = Math.min(innerHeight - 28, Math.max(0, (1 - state.mouse.y) * innerHeight / 2 + 14));
    shellLabel.style.transform = `translate(${x}px, ${y}px)`;
  }
  requestAnimationFrame(placeShellLabel);
}
requestAnimationFrame(placeShellLabel);
initLogo();   // press the logo for the next of three marks (js/logo.js)
if (!PHONE) initMontage();   // the opening: a pretend cursor draws a panel and plays the site's montage, the video in a panel beside it (js/montage.js)
if (!PHONE) initTour();   // the guided tour: never plays by itself, only from its entry (js/tour.js)

// The two tours' entries sit together under the section list, with the word "tour" beside them; until a visitor has been here once,
// the word and glyphs are in the accent color and breathe (styles: css/style.css, "Tour entries").
if (!PHONE) {
  const header = document.querySelector("header");
  const tourEntry = document.querySelector(".tour-entry");
  const playEntry = document.querySelector(".montage-entry");
  if (header && tourEntry && playEntry) {
    const nook = document.createElement("div");
    nook.className = "entry-nook";
    const word = document.createElement("span");
    word.className = "entry-word";
    word.textContent = "tour";
    word.setAttribute("aria-hidden", "true");
    nook.append(playEntry, tourEntry, word);
    header.append(nook);
    let seen = false;
    try { seen = localStorage.getItem("entries-seen") === "1"; } catch {}
    if (!seen) {
      nook.classList.add("first-visit");
      const settle = () => { try { localStorage.setItem("entries-seen", "1"); } catch {} nook.classList.remove("first-visit"); };
      nook.addEventListener("click", settle);
      addEventListener("pagehide", () => { try { localStorage.setItem("entries-seen", "1"); } catch {} });
    }
  }
}
