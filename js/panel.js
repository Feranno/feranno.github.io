// ================================================================
// PANEL: the menu, the content panel, its cards, and the popup.
// Everything here is plain HTML. The 3D scene lives in scene.js.
// ================================================================

import { SECTIONS } from "./content.js";
import { REDUCED_MOTION } from "./config.js";
import { state, page } from "./state.js";
import { textColor, onThemeChange } from "./theme.js";
// js/sap1.js (the SAP-1 diagram) loads only when its card opens: see openPopup
import { percolate } from "./percolate.js";
import { openYearScreens, closeYearScreens, loadYearScreen, yearScreensOpen } from "./yearscreens.js";
import { thingsGroups, thingsView, records } from "./views.js";
import { DOTS, thingsToggle } from "./things-tabs.js";
import { LINKS, WORDS_PER_MINUTE, isVideo, newestFirst, dateOf, formatDate, formatMonth, formatMinutes, formatLength, previewImage, lengthOf, isEstimate } from "./lists.js";

// Page elements, looked up once
const main = document.querySelector("main");
const pageEl = document.querySelector("#reading");               // the sections, one block each
let cardsEl = null, tabsEl = null;                              // the block being worked on (see use())
const popup = document.querySelector("#popup");
const popupImg = document.querySelector("#popup-img");
const popupTitle = document.querySelector("#popup-title");
const popupNote = document.querySelector("#popup-note");
const popupVideo = document.querySelector("#popup-video");
const popupFrame = document.querySelector("#popup-frame");        // the video, plus boxes drawn over it
const popupEmbed = document.querySelector("#popup-embed");        // a page of its own, for cards with `embed`
const popupEmbedOpen = document.querySelector("#popup-embed-open"); // the same page in a tab of its own
const popupOverlay = document.querySelector("#popup-overlay");
const popupDiagram = document.querySelector("#popup-diagram");    // the clock stepper under the video
let closeDiagram = null;
let diagramRun = 0;                     // which opening a late-arriving sap1.js belongs to
const popupSubtitle = document.querySelector("#popup-subtitle");
const popupFacts = document.querySelector("#popup-facts");
const popupGallery = document.querySelector("#popup-gallery");
const popupPdfs = document.querySelector("#popup-pdfs");
const lightbox = document.querySelector("#lightbox");
const lightboxImg = document.querySelector("#lightbox-img");
const lightboxCaption = document.querySelector("#lightbox-caption");



// ---------- The reading page ----------
// One page, one block per section in the reading column (About, Projects, Photos, Books,
// Fiction, Links and Thoughts), scrolled the native way: no snapping, no wheel capture, no timers.
// Each block keeps its own cards, filter tabs and enlarged photo; the functions below work on
// the block loaded by use(). The names row above the page (initNames) jumps between blocks and
// marks the one in view, by the rule js/boring.js uses for the plain index.
// A jump pushes ?open=<section>; scrolling only replaces it. The back button belongs to the
// wall (concentric arcs) and returns to the reading position it left.

export const ORDER = ["about", "projects", "photos", "thoughts", "books", "anime", "links", "resume"];
// Three tabs, each with its sections as a second row (the old section names keep their addresses)
export const TABS = [
  { name: "home", label: "Home", sections: ["about", "projects", "thoughts"] },
  { name: "inspiration", label: "Inspiration", sections: ["books", "anime", "links"] },
  { name: "resume", label: "Resume", sections: ["resume"] },
];
const tabOf = (section) => TABS.find((t) => t.sections.includes(section?.name)) ?? TABS[0];
// The resume: the A.B. in mathematics course list from the old Letter to Yvonne courses page (2026/courses.html), word for word
const RESUME = { ...SECTIONS.find((s) => s.name === "about"), name: "resume", label: "Resume", items: [], blurb: undefined, body: [
  { text: ["These are the classes I took as an undergrad. Formally, these comprise my AB in mathematics. Personal favorites are ", { mark: "italicized" }, "."] },
  { heading: "Technical" },
  { label: "Math", list: ["Math 225: Linear Algebra and Differential Equations", "Math 226: Multivariable Calculus", [{ mark: "MATH 395: Seminar in Problem Solving" }], "Math 430: Number Theory"] },
  { heading: "Nontechnical" },
  { list: [[{ mark: "THTR 197: Comedy and Performance" }], "THTR 122: Improv and Theatre Games", "WRIT-340: Advanced Writing for Engineers", "COLT-101: Classical and Modern Literature"] },
] };
// The links section after Fiction: its own reading block, not a sphere (it borrows Fiction's color)
const THINGS = { ...SECTIONS.find((s) => s.name === "anime"), name: "links", label: "Links", thing: true, items: [], tabs: [] };
export const readingSections = () => [...ORDER.map((n) => (n === "links" ? THINGS : n === "resume" ? RESUME : SECTIONS.find((s) => s.name === n))).filter(Boolean), ...SECTIONS.filter((s) => !ORDER.includes(s.name))];

const blocks = [];                                 // one per section: its elements and its own state
let cx = null;                                     // the block the module variables below belong to
function save(c) { Object.assign(c, { tiles, wantedColumns, shownColumns, tab, kind, tabStyle, sectionTabs, expanded }); }
function use(c) {
  if (cx === c) return;
  if (cx) save(cx);
  ({ tiles, wantedColumns, shownColumns, tab, kind, tabStyle, sectionTabs, expanded, cardsEl, tabsEl } = c);
  cx = c;
}
const ctxOf = (tile) => blocks.find((c) => (c === cx ? tiles : c.tiles).includes(tile)) ?? cx;

// ---------- Things I like: the saved links in five groups ----------
// A tab per group (the list is the group's links, newest first, ten rows a page, numbered pages between the tab row and the first row).
const ROWS = 10;
// A row per link: its name and its date, no picture. A video opens in a box on the left; a text link opens in a new tab.
function buildRows(links, open, withLength = false) {
  const list = document.createElement("ol");
  list.className = "link-rows";
  for (const link of links) {
    const row = document.createElement("li");
    const a = document.createElement("a"); a.className = "link-row";
    if (isVideo(link)) {
      a.setAttribute("role", "button"); a.tabIndex = 0;
      const go = () => open(link);
      a.addEventListener("click", go);
      a.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
    } else { a.href = link.url; a.target = "_blank"; a.rel = "noopener"; }
    const t = document.createElement("span"); t.className = "link-title"; t.textContent = link.title;
    const d = document.createElement("span"); d.className = "link-date"; d.textContent = formatDate(dateOf(link));
    a.append(t, d);
    if (withLength) {   // the time filter (js/timefilter.js) lists by length: the length, ≈ where it is estimated
      const m = document.createElement("span"); m.className = "link-date link-length"; m.textContent = (isEstimate(link) ? "≈" : "") + formatMinutes(lengthOf(link));
      a.append(m);
    }
    row.append(a); list.append(row);
  }
  return list;
}
function buildThings(section) {
  const el = document.createElement("section");
  el.className = "read-block";
  el.id = `read-${section.name}`;
  el.dataset.section = section.name;
  const h2 = document.createElement("h2");
  h2.id = `read-${section.name}-title`;
  h2.tabIndex = -1;
  h2.textContent = "Things I like";
  el.setAttribute("aria-labelledby", h2.id);
  const tabsDiv = document.createElement("div"); tabsDiv.className = "sec-tabs things-tabs"; tabsDiv.setAttribute("role", "group"); tabsDiv.setAttribute("aria-label", "Group");
  const list = document.createElement("div");
  el.append(h2, tabsDiv, list);
  const all = records();
  const newest = (gs) => gs.map(([g, recs]) => [g, [...recs].sort((a, b) => String(b.date ?? "").localeCompare(String(a.date ?? "")))]);
  let groups = newest(thingsGroups(all));
  let at = 0, page = 0;
  const row = document.createElement("div"); row.className = "tab-row";
  const leftEdge = () => row.firstElementChild.getBoundingClientRect().left;
  const dot = () => DOTS[at % DOTS.length];
  // a video row fills one of the boxes on the left. With no room for them the arcs wall (js/environment.js) or a year shape (js/yearshapes.js)
  // takes it where it docks a screen (a phone); they cancel the event when they do, and otherwise the video opens in a new tab.
  const openLink = (link) => {
    if (yearScreensOpen() && loadYearScreen(link, { block: el, color: dot(), leftEdge })) return;   // a year's six boxes are up: the row replaces the oldest
    if (!dispatchEvent(new CustomEvent("arc-link-list", { detail: "lists/" + link.title, cancelable: true }))) return;   // the one left box took it
    if (loadYearScreen(link, { block: el, color: dot(), leftEdge })) return;
    window.open(link.url, "_blank", "noopener");
  };
  const show = () => {
    const [, recs] = groups[at];
    const pages = Math.max(1, Math.ceil(recs.length / ROWS));
    page = Math.min(page, pages - 1);
    const ol = buildRows(recs.slice(page * ROWS, (page + 1) * ROWS).map((r) => LINKS.find((l) => l.title === r.title && l.url === r.url)), openLink);
    list.replaceChildren();
    if (pages > 1) {
      const nav = document.createElement("div"); nav.className = "things-pages"; nav.setAttribute("role", "navigation"); nav.setAttribute("aria-label", "Pages"); // not <nav>: the site menu styles every nav
      for (let i = 0; i < pages; i++) {
        const b = document.createElement("button"); b.type = "button"; b.textContent = String(i + 1);
        b.setAttribute("aria-pressed", String(i === page));
        if (i === page) b.setAttribute("aria-current", "page");
        b.addEventListener("click", (e) => { if (e.detail > 0) b.blur(); page = i; show(); h2.scrollIntoView({ block: "start" }); });
        nav.append(b);
      }
      list.append(nav);
    }
    list.append(ol);
  };
  let buttons = [];
  const mark = () => buttons.forEach((b, i) => b.setAttribute("aria-pressed", String(i === at)));
  const tabs = () => {
    buttons = groups.map(([g], i) => {
      const b = document.createElement("button"); b.type = "button";
      b.textContent = g.label; b.style.setProperty("--dot", DOTS[i % DOTS.length]);
      b.addEventListener("click", (e) => { if (e.detail > 0) b.blur(); at = i; page = 0; mark(); show();
        if (thingsView.by === "year") openYearScreens(groups[at][1], { block: el, color: dot(), leftEdge }); });
      return b;
    });
    row.replaceChildren(...buttons, toggle);
  };
  // the toggle: year view (the default) or the function view (five groups)
  const toggle = thingsToggle(() => thingsView.by, (by) => {
    thingsView.by = by;
    closeYearScreens(); groups = newest(thingsGroups(all)); at = 0; page = 0; tabs(); mark(); show();
    dispatchEvent(new CustomEvent("things-view"));
  });
  tabsDiv.append(row);
  tabs(); mark(); show();
  // the time filter (js/timefilter.js): exactly these links, longest first, no tabs; null puts the tabs back
  const filter = (links) => {
    tabsDiv.hidden = !!links;
    if (!links) { show(); return; }
    list.replaceChildren(buildRows(links, openLink, true));
  };
  blocks.push({ section, el, tiles: [], wantedColumns: 6, shownColumns: 0, tab: null, kind: null, tabStyle: "marks", sectionTabs: [], expanded: null, cardsEl: list, tabsEl: tabsDiv, filter });
  return el;
}

function buildSection(section) {
  if (section.thing) return buildThings(section);
  const el = document.createElement("section");
  el.className = "read-block";
  el.id = `read-${section.name}`;
  el.dataset.section = section.name;
  const h2 = document.createElement("h2");
  h2.id = `read-${section.name}-title`;
  h2.tabIndex = -1;
  h2.textContent = section.label ?? section.name;
  el.setAttribute("aria-labelledby", h2.id);
  const blurb = document.createElement("div"); blurb.className = "section-blurb";
  const tabsDiv = document.createElement("div"); tabsDiv.className = "sec-tabs"; tabsDiv.setAttribute("role", "group"); tabsDiv.setAttribute("aria-label", "Filter"); tabsDiv.hidden = true;
  const prose = document.createElement("div"); prose.className = "prose"; prose.hidden = true;
  const cards = document.createElement("div"); cards.className = "grid";
  el.append(h2, blurb, tabsDiv, prose, cards);
  const c = { section, el, tiles: [], wantedColumns: 6, shownColumns: 0, tab: null, kind: null, tabStyle: "marks", sectionTabs: [], expanded: null, cardsEl: cards, tabsEl: tabsDiv };
  blocks.push(c);
  use(c);

  showBlurb(blurb, section.blurb);
  const photos = section.layout === "photos";
  cards.classList.toggle("photos", photos);
  tiles = section.items.map(photos ? buildPhoto : buildCard);
  wantedColumns = section.columns ?? (photos ? 4 : 6);
  showTabs(section);
  layColumns(true);
  if (section.layout === "profile") cards.replaceChildren(buildProfile(section));
  if (section.layout === "links") cards.replaceChildren(buildReel());
  prose.hidden = !section.body?.length;
  prose.replaceChildren(...(section.body ?? []).map(buildBlock));
  return el;
}

// --accent: the section in view's color in the current theme (its own color at
// midnight, its gray in light mode). Cards, the names row and focus rings use it.
function setAccent() {
  if (state.current) document.body.style.setProperty("--accent", textColor(state.current, SECTIONS));   // readable on the page
}
onThemeChange(setAccent);

const names = document.querySelector("#names");
let nameButtons = [], tabButtons = [];                              // { section, button } for the sections
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// The section in view: the last block whose top has passed the names row (the plain index's rule, js/boring.js)
function inView() {
  const shown = blocks.filter((c) => !c.el.hidden);
  if (page.single) return shown[0]?.section ?? null;
  const line = names.getBoundingClientRect().bottom + 24;
  let at = 0;
  shown.forEach((c, i) => { if (c.el.getBoundingClientRect().top <= line) at = i; });
  if (scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2) at = shown.length - 1;
  return shown[at]?.section ?? null;
}
function markNames(section) {
  const tab = section ? tabOf(section) : null;
  for (const n of nameButtons) {
    if (n.section === section) n.button.setAttribute("aria-current", "true"); else n.button.removeAttribute("aria-current");
    if (tab) n.button.hidden = tabOf(n.section) !== tab || tab.sections.length < 2;      // the second row shows the open tab's sections
  }
  for (const t of tabButtons) { if (t.tab === tab) t.button.setAttribute("aria-current", "true"); else t.button.removeAttribute("aria-current"); }
  if (section && !filtering) { state.current = section; setAccent(); }   // while H filters, scrolling the panel leaves the camera's framing alone
}
const urlFor = (section) => { const u = new URL(location.href); u.searchParams.set("open", section.name); u.hash = section.name; return u; };
// the old address of Links still lands there; a tab's name lands on its first section
const OLD_NAMES = { things: "links", ...Object.fromEntries(TABS.map((t) => [t.name, t.sections[0]])) };
const open_ = () => { const v = location.hash.slice(1) || new URLSearchParams(location.search).get("open"); return OLD_NAMES[v] ?? v; };
// Page mode (the looks panel, js/looks.js): "single" shows one tab at a time, the others hidden; otherwise every block is in one scrolling page
function layout(c) { for (const b of blocks) b.el.hidden = b.section.name === "photos" || (page.single ? b !== c : tabOf(b.section) !== tabOf(c.section)); }
addEventListener("pagemode", () => {
  const c = blocks.find((b) => b.section === state.current);
  if (!c) return;
  layout(c);
  still = true;
  scrollTo({ top: topOf(c), behavior: "instant" });
  if (!main.hidden) history.replaceState({ y: Math.round(scrollY) }, "", urlFor(c.section));
  requestAnimationFrame(() => requestAnimationFrame(() => { still = false; }));
});
// Scrolling only replaces the address; the history entry keeps the scroll position for Back and Forward
function replaceHere(force) {
  if (main.hidden || (popup.open && !force) || document.body.matches(".boring, .sphere-landing") || !state.current) return;
  history.replaceState({ y: Math.round(scrollY) }, "", urlFor(state.current));
}
let still = false, frame = 0;
function onScroll() {
  if (frame || main.hidden || document.body.classList.contains("boring")) return;
  frame = requestAnimationFrame(() => { frame = 0; markNames(inView()); if (!still) replaceHere(); });
}
addEventListener("scroll", onScroll, { passive: true });

const topOf = (c) => page.single ? 0 : blocks.find((b) => !b.el.hidden) === c ? 0 : Math.max(0, Math.round(c.el.getBoundingClientRect().top + scrollY - names.offsetHeight - 16));
// Move to a section: `push` adds a history entry (a jump); `write: false` leaves the address alone (the first landing)
function jump(section, { push = true, write = true } = {}) {
  if (section?.name === "photos") section = blocks.find((b) => b.section.name === "about")?.section ?? section;   // the photos card now sits on About
  const c = blocks.find((b) => b.section === section);
  if (!c) return;
  if (filtering && !inFilter) dropFilter();           // going anywhere on purpose ends the time filter
  if (!main.hidden) replaceHere();                 // the entry we leave keeps its position
  main.hidden = false;
  const was = scrollY;
  still = true;
  layout(c);
  scrollTo({ top: topOf(c), behavior: "instant" });
  markNames(section);
  const same = open_() === section.name && Math.abs(scrollY - was) < 4;
  if (write) history[push && !same ? "pushState" : "replaceState"]({ y: Math.round(scrollY) }, "", urlFor(section));
  requestAnimationFrame(() => requestAnimationFrame(() => { still = false; }));
  if (document.activeElement === document.body || document.activeElement === null) c.el.querySelector("h2").focus({ preventScroll: true });
}

// The time filter (js/timefilter.js): while H has peeled the sphere the one reading panel shows the Links block with exactly the
// links left, and the entry tab and scroll come back when the filter ends. No history entry and nothing stored.
let filtering = null, inFilter = false;              // filtering: { section, y } where the visit stood when the first peel came
function dropFilter() { filtering = null; blocks.find((b) => b.section.thing)?.filter(null); dispatchEvent(new Event("filter-cancel")); }
export function filterLinks(links) {
  const c = blocks.find((b) => b.section.thing);
  if (!c) return;
  inFilter = true;
  try {
    if (links) {
      filtering ??= { section: state.current, y: scrollY };
      c.filter(links);
      jump(c.section, { push: false, write: false });
      state.current = filtering.section;               // the camera stays framed on the entry's sphere; only the panel changes
      setAccent();
    } else if (filtering) {
      const { section, y } = filtering;
      filtering = null;
      c.filter(null);
      jump(section, { push: false, write: false });
      scrollTo({ top: y, behavior: "instant" });
    }
  } finally { inFilter = false; }
}

// The wall: the concentric arcs with no reading page over them
let wall = null;                                   // where the reading page was left: { y, focus }
export function goHome(keepPeel = false) {   // keepPeel: leaving an empty About by a click outside keeps the sphere out

  if (!document.body.classList.contains("sphere-navigation")) return;
  document.body.classList.add("sphere-landing");
  if (!keepPeel) dispatchEvent(new Event("filter-cancel"));   // Home shows the whole sphere again
  const url = new URL(location.href);
  url.searchParams.delete("open");
  url.hash = "";
  history.pushState({ sphereLanding: true }, "", url);
  scrollTo({ top: 0, behavior: "instant" });
}
function backToReading() {
  if (!main.hidden) return;
  main.hidden = false;
  scrollTo({ top: wall?.y ?? 0, behavior: "instant" });
  const f = wall?.focus;
  (f && f.isConnected && f !== document.body ? f : nameButtons.find((n) => n.section === state.current)?.button)?.focus({ preventScroll: true });
}

// The plain index covers the page; coming back puts the reading position back
let before = 0;
addEventListener("boring-on", () => { before = scrollY; });
addEventListener("boring-off", () => requestAnimationFrame(() => { if (!main.hidden) scrollTo({ top: before, behavior: "instant" }); }));

addEventListener("popstate", (e) => {
  if (filtering) dropFilter();
  if (popup.open) { if (!e.state?.card) closePopup(); return; }   // Back closes an open card
  if (document.body.classList.contains("sphere-navigation")) {
    const landing = e.state?.sphereLanding || !open_();
    document.body.classList.toggle("sphere-landing", !!landing);
    if (landing) { scrollTo({ top: 0, behavior: "instant" }); return; }
  }
  const section = blocks.map((b) => b.section).find((s) => s.name === open_()) ?? SECTIONS.find((s) => s.name === "about");
  if (!section) return;
  main.hidden = false;
  still = true;
  const target = blocks.find((b) => b.section === section);
  layout(target);
  scrollTo({ top: typeof e.state?.y === "number" ? e.state.y : topOf(target), behavior: "instant" });
  markNames(inView() ?? section);
  requestAnimationFrame(() => requestAnimationFrame(() => { still = false; }));
});

// The first landing (a load, or a Back from another page): the address's section, or the position
// the history entry kept. Images and fonts move the blocks after the first paint, so the target is
// held until the visitor scrolls, presses or taps, or four seconds pass.
export function land(section, asked) {
  const c = blocks.find((b) => b.section === section);
  const kept = history.state?.y;
  jump(section, { push: false, write: asked && typeof kept !== "number" });
  const target = () => typeof kept === "number" ? kept : topOf(c);
  const go = () => { still = true; layout(c); scrollTo({ top: target(), behavior: "instant" }); markNames(inView() ?? section); requestAnimationFrame(() => { still = false; }); };
  go();
  const watch = new ResizeObserver(go);
  watch.observe(pageEl);
  const stop = () => watch.disconnect();
  for (const type of ["wheel", "touchstart", "keydown", "pointerdown"]) addEventListener(type, stop, { once: true, passive: true });
  setTimeout(stop, 4000);
}

// Where a section opens from: every way in (the names row, ⌘K, the wall's lines) jumps
export function openSection(section, from, opts) {
  jump(section, opts);
  document.body.classList.remove("sphere-landing", "cloud-landing");
}
// the section a names-row button stands for
export function sectionFromMenu(element) {
  const button = element.closest?.("#names button");
  return nameButtons.find((n) => n.button === button)?.section ?? null;
}
// The names row: the section labels, then the two views of the look picker (main.js passes the picker)
export function initNames(looks) {
  names.replaceChildren();
  const top = document.createElement("div"), sub = document.createElement("div");
  top.className = "names-tabs"; sub.className = "names-sub";
  names.append(top, sub);
  tabButtons = TABS.map((tab, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = tab.label;
    button.style.setProperty("--dot", DOTS[i % DOTS.length]);
    button.addEventListener("click", () => jump(readingSections().find((s) => s.name === tab.sections[0])));
    top.append(button);
    return { tab, button };
  });
  nameButtons = readingSections().filter((s) => s.name !== "photos").map((section) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = section.label ?? section.name;
    button.classList.add("no-dot");
    button.addEventListener("click", () => jump(section));
    sub.append(button);
    return { section, button };
  });
  markNames(state.current ?? inView());
}


// ---------- Columns ----------
// Cards and photos are dealt into columns left to right (1st in column 1,
// 2nd in column 2, ...), and each column stacks its own at their natural
// heights, like anandmaj.com/books. Narrow screens use 3 columns.

let tiles = [];                                    // the block's cards or photos, in order
let wantedColumns = 6, shownColumns = 0;
const narrow = matchMedia("(max-width: 800px)");

const phone = matchMedia("(max-width: 560px)");    // phones: two columns, so titles don't wrap to five lines

function layColumns(force) {
  const n = phone.matches ? (cx?.section.name === "thoughts" ? 1 : Math.min(2, wantedColumns)) : narrow.matches ? Math.min(3, wantedColumns) : wantedColumns;
  if (n === shownColumns && !force) return;
  if (cx?.section.layout === "links" || cx?.section.layout === "profile") return;   // a list of links, not columns of cards
  shownColumns = n;
  const shown = tiles.filter((tile) =>
    (!tab || tile.dataset.tab === tab) && (!kind || tile.dataset.kind === kind));

  // One band of columns; tile k goes to column k % n
  const band = (list, offset) => {
    const row = document.createElement("div");
    row.className = "columns";
    const columns = Array.from({ length: n }, () => {
      const column = document.createElement("div");
      column.className = "column";
      return column;
    });
    list.forEach((tile, k) => columns[(offset + k) % n].appendChild(tile));
    row.append(...columns);
    return row;
  };

  // Shelves: every tab at once, each under its own heading
  if (tabStyle === "shelves" && sectionTabs.length) {
    cardsEl.replaceChildren(...sectionTabs.flatMap((name) => {
      const group = shown.filter((tile) => tile.dataset.tab === name);
      const head = document.createElement("h3");
      head.className = "shelf-head";
      head.id = shelfId(name);
      head.append(name);
      const count = document.createElement("span");
      count.className = "shelf-count";
      count.textContent = group.length;
      head.appendChild(count);
      return [head, group.length ? band(group, 0) : emptyNote()];
    }));
    return;
  }

  // An enlarged photo opens in a full-width row after its own row, as on
  // anandmaj.com/artwork: the columns stop there and carry on below it.
  const at = expanded ? shown.indexOf(expanded.photo) : -1;
  if (at < 0) {
    cardsEl.replaceChildren(shown.length || !tiles.length ? band(shown, 0) : emptyNote());
    return;
  }
  const cut = (Math.floor(at / n) + 1) * n;
  const parts = [band(shown.slice(0, cut), 0), expanded.block];
  if (cut < shown.length) parts.push(band(shown.slice(cut), cut));
  cardsEl.replaceChildren(...parts);
}
const layAll = () => { for (const c of blocks) { use(c); layColumns(); } };
narrow.addEventListener("change", layAll);
phone.addEventListener("change", layAll);


// ---------- Tabs ----------
// A section with `tabs` gets filters above its cards. Each card names its tab
// with `tab`, and can name a `kind` (anime: "film"). Three looks, chosen with
// `tabStyle` in content.js. To preview one without editing, add it to the
// address: ?tabs=index
//   "marks"    radio marks in a row, like huang-tiffany.github.io:
//              ○ ALL ○ 1D ○ 2D ...  (projects)
//   "index"    plain underlined tabs, one at a time, with a small
//              all · anime · films filter across from them when the section has `kinds`
//   "shelves"  nothing hidden: every tab is a shelf with its own heading;
//              the row above jumps to them

const TAB_STYLES = ["marks", "index", "shelves"];
let tab = null;                                    // the chosen tab, or null for all
let kind = null;                                   // the chosen kind (index only), or null for all
let tabStyle = "marks";
let sectionTabs = [];

const shelfId = (name) => `shelf-${String(name).replace(/\W+/g, "-")}`;
const countIn = (name) => tiles.filter((tile) => tile.dataset.tab === name).length;

function emptyNote() {
  const p = document.createElement("p");
  p.className = "empty-note";
  p.textContent = "nothing here yet.";
  return p;
}

// A row of buttons, one per choice; pressing one runs `pick` and marks it
function choiceRow(choices, label, isChosen, pick, className) {
  const row = document.createElement("div");
  row.className = className;
  const own = cx;                                  // the block these buttons belong to
  const buttons = choices.map((choice) => {
    const b = document.createElement("button");
    b.type = "button";
    label(b, choice);
    b.addEventListener("click", (e) => {
      if (e.detail > 0) b.blur();                  // keep the spacebar for the music
      use(own);
      pick(choice);
      mark();
    });
    return b;
  });
  const mark = () => buttons.forEach((b, k) => b.setAttribute("aria-pressed", String(isChosen(choices[k]))));
  mark();
  row.append(...buttons);
  return row;
}

function showTabs(section) {
  sectionTabs = section.tabs ?? [];
  const asked = new URLSearchParams(location.search).get("tabs");
  tabStyle = TAB_STYLES.includes(asked) ? asked : (section.tabStyle ?? "marks");
  kind = section.defaultKind ?? null;
  // index shows one tab at a time, starting with the first that has cards
  tab = tabStyle === "index" ? (sectionTabs.find(countIn) ?? sectionTabs[0] ?? null) : null;

  tabsEl.hidden = !sectionTabs.length;
  tabsEl.className = sectionTabs.length ? `tabs-${tabStyle}` : "";
  if (!sectionTabs.length) { tabsEl.replaceChildren(); return; }

  if (tabStyle === "marks") {
    tabsEl.replaceChildren(choiceRow([null, ...sectionTabs],
      (b, name) => { b.textContent = name ?? "ALL"; },
      (name) => name === tab,
      (name) => { tab = name; layColumns(true); },
      "tab-row"));
    return;
  }

  if (tabStyle === "index") {
    const rows = [choiceRow(sectionTabs,
      (b, name) => { b.textContent = name; },
      (name) => name === tab,
      (name) => { tab = name; layColumns(true); },
      "tab-years")];
    const kinds = section.kinds ?? [];
    if (kinds.length > 1) {
      rows.push(choiceRow([null, ...kinds.map((k) => k.name)],
        (b, name) => { b.textContent = name === null ? "all" : kinds.find((k) => k.name === name).label; },
        (name) => name === kind,
        (name) => { kind = name; layColumns(true); },
        "tab-kinds"));
    }
    tabsEl.replaceChildren(...rows);
    return;
  }

  // shelves: the row is a set of jump links, nothing is filtered
  const row = document.createElement("div");
  row.className = "tab-jumps";
  for (const name of sectionTabs) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = name;
    b.addEventListener("click", (e) => {
      if (e.detail > 0) b.blur();
      document.getElementById(shelfId(name))?.scrollIntoView({ behavior: REDUCED_MOTION ? "auto" : "smooth", block: "start" });
    });
    row.appendChild(b);
  }
  tabsEl.replaceChildren(row);
}


// ---------- A section's blurb ----------

// A string is one line. { lines, label, list } is several lines, then a
// lead-in line and a short bulleted list (see photos in content.js).
function showBlurb(blurbEl, blurb = "") {
  blurbEl.replaceChildren();
  if (typeof blurb === "string") { blurbEl.textContent = blurb; return; }
  if (Array.isArray(blurb)) {                      // strings, { mark } words, { text, href } links, "\n" breaks
    for (const part of blurb) {
      if (part === "\n") { blurbEl.appendChild(document.createElement("br")); continue; }
      if (typeof part === "string") { blurbEl.append(part); continue; }
      const el = document.createElement(part.href ? "a" : "mark");
      el.textContent = part.mark ?? part.text;      // textContent, never innerHTML
      if (part.href) el.href = part.href;
      if (part.blank) { el.target = "_blank"; el.rel = "noopener"; }
      blurbEl.appendChild(el);
    }
    return;
  }
  for (const line of blurb.lines ?? []) {
    const p = document.createElement("p");
    p.textContent = line;                          // textContent, never innerHTML
    blurbEl.appendChild(p);
  }
  if (blurb.label) {
    const p = document.createElement("p");
    p.className = "blurb-label";
    p.textContent = blurb.label;
    blurbEl.appendChild(p);
  }
  if (blurb.list) {
    const ul = document.createElement("ul");
    for (const text of blurb.list) {
      const li = document.createElement("li");
      li.textContent = text;
      ul.appendChild(li);
    }
    blurbEl.appendChild(ul);
  }
}

// ---------- Written text (a section's `body`) ----------

// Make one block of text. See the about section in content.js for the shapes.
function buildBlock(block, index) {
  const el = document.createElement("section");
  el.className = "prose-block";

  // text is a string, or a list of strings and { text, href } links
  const fill = (parent, text) => {
    for (const part of [].concat(text)) {
      if (typeof part === "string") {
        parent.append(part);
      } else if (part.mark) {
        const m = document.createElement("mark"); m.className = "fav"; m.textContent = part.mark; parent.appendChild(m);
      } else {
        const a = document.createElement("a");
        a.href = part.href;
        a.textContent = part.text;                 // textContent, never innerHTML
        if (part.blank) { a.target = "_blank"; a.rel = "noopener"; }
        parent.appendChild(a);
      }
    }
  };
  const para = (text) => {
    const p = document.createElement("p");
    fill(p, text);
    el.appendChild(p);
  };
  const list = (tag, lines) => {                   // each line: text, or a link, or a mix (like para)
    const ul = document.createElement(tag);
    for (const text of lines) {
      const li = document.createElement("li");
      fill(li, text);
      ul.appendChild(li);
    }
    el.appendChild(ul);
  };

  if (block.lead) para(block.lead);                // e.g. "Feranno", a plain first line
  if (block.text) para(block.text);
  if (block.label) para(block.label);              // e.g. "here are some things i like:"
  if (block.list) list("ul", block.list);          // one bullet per line
  if (block.inline) list("ul", [block.inline.join(", ")]);   // one bullet, items separated by commas
  if (block.numbered) list("ol", block.numbered);
  if (block.heading) {                             // a small label over a group, e.g. "Writing"
    const h = document.createElement("p");
    h.className = "prose-heading";
    h.textContent = block.heading;
    el.appendChild(h);
  }
  if (block.collections) {                         // a link, with a quieter line under it
    for (const item of block.collections) {
      const p = document.createElement("p");
      p.className = "collection";
      fill(p, { text: item.text, href: item.href });
      const sub = document.createElement("p");
      sub.className = "margin-list-sub";
      sub.textContent = item.sub;
      el.append(p, sub);
    }
  }
  if (block.links) el.appendChild(buildMarginList()); // lists draft "thoughts"
  if (block.image) {                               // a picture, the full width of the text
    const img = document.createElement("img");
    img.className = "prose-image";
    img.src = block.image;
    img.alt = block.alt ?? "";
    img.loading = "lazy";
    el.appendChild(img);
  }

  animate(el, [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }],
    { duration: 500, delay: 200 + index * 90, easing: "ease-out", fill: "backwards" });

  return el;
}


// ---------- Lists (js/lists.js) ----------
// Two of the three list drafts render inside the site; the third is its own
// page, lists/index.html. Which one shows is LISTS_DRAFT in js/lists.js.

// A link that opens in a new tab, its text set safely
function outLink(link, className) {
  const a = document.createElement("a");
  a.href = link.url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.className = className;
  a.textContent = link.title;
  return a;
}

// Draft "thoughts": a few picks in the thoughts panel, right under the text.
// Only links marked `margin: true` in js/lists.js; the full list is on its
// own page (lists/index.html), which the lead-in links to.
// One row per link:   Mar 2026   Title (a link)
//                                Channel · 12 min
function buildMarginList() {
  const links = newestFirst().filter((link) => link.margin);
  const wrap = document.createElement("div");
  wrap.className = "margin-list";

  const lead = document.createElement("p");
  const page = document.createElement("a");
  page.href = "lists/";
  page.textContent = "Lists";
  lead.appendChild(page);
  const sub = document.createElement("p");         // a quieter line under it
  sub.className = "margin-list-sub";
  sub.textContent = "Things I like";
  wrap.append(lead, sub);

  const rows = document.createElement("ol");
  rows.className = "margin-list-rows";
  for (const link of links) {
    const row = document.createElement("li");
    const date = document.createElement("span");
    date.className = "margin-list-date";
    date.textContent = formatMonth(dateOf(link));
    const meta = document.createElement("span");
    meta.className = "margin-list-meta";
    meta.textContent = [link.by, formatMinutes(link.seconds)].filter(Boolean).join(" · ");
    row.append(date, outLink(link, "margin-list-link"), meta);
    rows.appendChild(row);
  }
  if (links.length) wrap.appendChild(rows);         // no picks: just the link to the page
  return wrap;
}

export function openProjectPage(url, title = "beyond-tinygpu") {
  const dialog = document.createElement("dialog");
  dialog.className = "project-page-dialog";
  dialog.setAttribute("aria-label", title);
  const frame = document.createElement("iframe");
  frame.title = title;
  const page = new URL(url, location.href);
  page.search = new URL(import.meta.url).search;   // the site tag, so a new page version is not held back by the 10-minute cache
  frame.src = page.href;
  dialog.append(frame);
  document.body.append(dialog);
  frame.addEventListener("load", () => {
    const doc = frame.contentDocument;
    if (!doc) return;
    const theme = getComputedStyle(document.documentElement);
    for (const name of ["--text", "--soft", "--muted", "--accent", "--line"]) doc.documentElement.style.setProperty(name, theme.getPropertyValue(name));
    if (document.documentElement.dataset.theme === "light") doc.documentElement.dataset.theme = "light";
    doc.documentElement.classList.add("embedded-project");
    doc.querySelector(".back")?.addEventListener("click", (event) => { event.preventDefault(); dialog.close(); });
    doc.addEventListener("keydown", (event) => { if (event.key === "Escape") dialog.close(); });
  });
  dialog.addEventListener("close", () => dialog.remove(), { once: true });
  dialog.showModal();
}

// Projects page in the ekzhang.com/projects format: a dark contents band,
// then one light section per project, text on the left and the picture on the right.
function buildProfile(section) {
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  };
  const page = el("div", "profile");
  [...section.items].sort((a, b) => (b.sortDate ?? "").localeCompare(a.sortDate ?? "")).forEach((item, i) => {   // newest first
    const id = `project-${i}`;
    const sec = el("section", "profile-item");
    sec.id = id;
    const head = el("h3", "", item.title);
    const when = item.date ? item.date.replace(/ \d+, /, " ") : new Date(item.sortDate + "T12:00").toLocaleDateString("en-US", { month: "long", year: "numeric" });
    if (!item.hideDate) head.appendChild(el("small", "", when));
    sec.appendChild(head);

    const grid = el("div", "profile-grid");
    const text = el("div");
    if (item.subtitle) text.appendChild(el("p", "profile-lead", item.subtitle));
    // All other words come from projects/text/<name>.txt, written by Feranno. A blank file shows a marked gap.
    const body = el("div", "profile-text");
    text.appendChild(body);
    loadProjectText(item.text, body);
    const links = el("p", "profile-links");
    links.appendChild(el("strong", "", "Links: "));
    const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
    const open = el("a", "", item.noteHref ? (item.linkText ?? (item.keepTitleCase ? item.title : cap(item.title))) : "Documentation");
    if (item.noteHref) {
      open.href = item.noteHref;
      if (item.title === "beyond-tinygpu") open.addEventListener("click", (e) => { if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) { e.preventDefault(); openProjectPage(item.noteHref); } });
    }
    else { open.href = "#"; open.addEventListener("click", (e) => { e.preventDefault(); openPopup(item, img); }); }
    links.appendChild(open);
    for (const l of [item.link ?? []].flat()) {
      const host = new URL(l.href).hostname.replace(/^www\./, "");
      const x = el("a", "", host === "github.com" ? "GitHub" : host);
      x.href = l.href; x.target = "_blank"; x.rel = "noopener noreferrer";
      links.append(", ", x);
    }
    text.appendChild(links);
    grid.appendChild(text);

    const img = el("img");
    if (item.image) setThumb(img, item.image);
    img.alt = item.title;
    img.loading = "lazy";
    img.addEventListener("click", () => item.title === "beyond-tinygpu" ? openProjectPage(item.noteHref) : item.noteHref ? (location.href = item.noteHref) : openPopup(item, img));
    grid.appendChild(img);
    sec.appendChild(grid);
    page.appendChild(sec);
  });
  return page;
}

// Reads projects/text/<name>.txt: an optional "Link text: …" line, then paragraphs separated by blank lines.
async function loadProjectText(name, body) {
  let raw = "";
  try { raw = await (await fetch(`projects/text/${name}.txt`, { cache: "no-cache" })).text(); } catch {}
  const paras = raw.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean).filter((p) => {
    const m = p.match(/^Link text:(.*)$/i);
    if (m) return false;   // the old link-text line is not shown; links are named by destination
    return true;
  });
  for (const p of paras) { const e = document.createElement("p"); e.textContent = p; body.appendChild(e); }
  if (!paras.length) {
    const e = document.createElement("p");
    e.className = "profile-empty";
    e.textContent = `[write this in projects/text/${name}.txt]`;
    body.appendChild(e);
  }
}

// Draft "sphere": its own section, one row per link with its thumbnail
function buildReel(links = newestFirst(), asNode = false) {
  const list = document.createElement("ol");
  list.className = "reel";
  links.forEach((link, index) => {
    const row = document.createElement("li");
    const a = outLink(link, "reel-item");
    a.textContent = "";                            // rebuilt below with picture + text
    if (asNode) {                                  // opens as a node on the wall (js/screens.js), never another site
      a.removeAttribute("href"); a.removeAttribute("target"); a.removeAttribute("rel");
      a.setAttribute("role", "button"); a.tabIndex = 0;
      const go = () => { dispatchEvent(new CustomEvent("arc-link-list", { detail: "lists/" + link.title })); };
      a.addEventListener("click", go);
      a.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
    }

    const thumb = document.createElement("span");
    thumb.className = "reel-thumb";
    const src = previewImage(link);
    if (src) {
      const img = document.createElement("img");
      img.src = src;
      img.alt = "";                                // the title beside it names it
      img.loading = "lazy";
      thumb.appendChild(img);
    }
    if (link.seconds) {
      const length = document.createElement("span");
      length.className = "reel-length";
      length.textContent = formatLength(link.seconds);
      thumb.appendChild(length);
    }

    const text = document.createElement("span");
    text.className = "reel-text";
    const title = document.createElement("span");
    title.className = "reel-title";
    title.textContent = link.title;
    const meta = document.createElement("span");
    meta.className = "reel-meta";
    meta.textContent = `${link.by} · ${formatDate(dateOf(link))}`;
    text.append(title, meta);

    a.append(thumb, text);
    row.appendChild(a);
    list.appendChild(row);
    animate(row, [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }],
      { duration: 500, delay: cascade(index), easing: "ease-out", fill: "backwards" });
  });
  return list;
}


// ---------- Cards ----------

// When card `index` starts fading in. The first few follow one another; the
// rest come together, so a long section (fiction has 65 cards) is all there
// within a second instead of trickling in for four.
const cascade = (index) => 120 + Math.min(index, 8) * 40;

// Make one card. `raw` is plain text or a { title, image, note } object.
// `index` sets the stagger, so the cards cascade in one after another.
// The small copy of an image for the grids (tools/make-thumbs.py writes
// thumbs/<path>.webp). If it's missing, the <img> falls back to the original.
export function thumbOf(src) {
  return /\.(jpe?g|png|webp)$/i.test(src) ? "thumbs/" + src.replace(/\.[^.]+$/, ".webp") : src;
}
// The detail view's copy: at most 1600 x 1000 px (tools/make-thumbs.py), not the
// multi-megabyte original. Photos keep their originals; so do the lightbox and percolate.
function mediumOf(src) {
  return /\.(jpe?g|png|webp)$/i.test(src) && !src.startsWith("photos/")
    ? "medium/" + src.replace(/\.[^.]+$/, ".webp") : src;
}
// Load src's detail copy into an Image, or the original if the copy is missing
async function loadMedium(src) {
  const img = new Image();
  img.src = mediumOf(src);
  if (await img.decode().then(() => true, () => false)) return img;
  img.src = src;
  await img.decode().catch(() => {});
  return img;
}
function setThumb(img, src) {
  const small = thumbOf(src);
  img.src = small;
  if (small !== src) img.addEventListener("error", () => { img.src = src; }, { once: true });
}

function buildCard(raw, index) {
  const item = typeof raw === "string" ? { title: raw } : raw;   // treat both shapes the same

  // A card that is only a link to a page I wrote is a real link: it shows its address and opens in a new tab
  const link = Boolean(item.noteHref && !item.note);
  const card = document.createElement(link ? "a" : "button");   // a button, so keyboards can reach it too
  if (link) { card.href = item.noteHref; card.target = "_blank"; card.rel = "noopener";
    if (item.title === "beyond-tinygpu") card.addEventListener("click", (e) => { if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) { e.preventDefault(); openProjectPage(item.noteHref); } });
  }
  else card.type = "button";
  card.className = item.wide ? "card wide" : "card";

  // the poster at its own shape (or a plain colored one), the title under it
  const frame = document.createElement("div");
  frame.className = item.image ? "card-frame" : "card-frame blank";
  if (item.image) {
    const img = document.createElement("img");
    setThumb(img, item.image);
    img.alt = "";                                  // decorative: the title text right below names it
    img.loading = "lazy";                          // download only when it's about to be visible
    frame.appendChild(img);
  }
  card.appendChild(frame);

  const label = document.createElement("span");
  label.textContent = item.title;                  // textContent, never innerHTML (safe from XSS)
  card.appendChild(label);
  if (item.by || item.words) {                     // "Aleczandxr · 13 min", as the lists rows show it
    const meta = document.createElement("small");
    meta.className = "card-meta";
    meta.textContent = [item.by, item.words ? formatMinutes(item.words / WORDS_PER_MINUTE * 60) : ""].filter(Boolean).join(" · ");
    card.appendChild(meta);
  }
  card.dataset.tab = item.tab ?? "";
  // Its kind: the section's first kind unless the card names another (anime: "film")
  const kinds = cx?.section.kinds ?? [];
  card.dataset.kind = item.kind ?? kinds[0]?.name ?? "";

  // Its tab in brackets under the title, like Tiffany's tags, unless the
  // section turns tab tags off (anime does). Kinds ("film") are never printed.
  const tagText = cx?.section.tabTags === false ? null : item.tab;
  if (tagText) {
    const tag = document.createElement("small");
    tag.className = "card-tag";
    tag.textContent = `( ${tagText} )`;
    card.appendChild(tag);
  }

  if (!link) card.addEventListener("click", () => openPopup(item, frame));

  animate(card, [{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }],
    { duration: 500, delay: cascade(index), easing: "ease-out", fill: "backwards" });

  return card;
}


// One photo in a "photos" section: shown at its own shape with its caption.
// Hovering zooms it a little (CSS). Clicking or tapping opens it large in a
// full-width row after its own row (see expandPhoto).
function buildPhoto(item, index) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "photo";
  button.setAttribute("aria-expanded", "false");
  button.append(...photoParts(item));
  if (item.percolate) {
    // percolates in place on each click (js/percolate.js); no larger copy, no caption
    const stages = [{ image: item.image, caption: item.caption }, ...item.percolate];
    const next = percolate(button.querySelector(".photo-frame"), document.createElement("span"), stages);
    button.addEventListener("click", (e) => next(e));
  } else button.addEventListener("click", () => expandPhoto(button, item));

  animate(button, [{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }],
    { duration: 500, delay: cascade(index), easing: "ease-out", fill: "backwards" });

  return button;
}

// The picture in its rounded frame, and the caption under it
function photoParts(item, large = false) {
  const frame = document.createElement("div");
  frame.className = "photo-frame";
  const img = document.createElement("img");
  if (large) img.src = item.image; else setThumb(img, item.image);
  img.alt = "";                                    // the caption names it
  frame.appendChild(img);
  const caption = document.createElement("span");
  caption.textContent = item.caption ?? "";
  return item.percolate && !large ? [frame] : [frame, caption];
}


// ---------- Enlarged photo ----------
// As on anandmaj.com/artwork: the clicked photo's spot stays empty (so nothing
// jumps), and a large copy opens in a full-width row after its row, pushing
// the photos below down. It grows out of the small one. Clicking the large
// one closes it; clicking another photo moves it there.

let expanded = null;                               // { photo, item, block } or null

function expandPhoto(photo, item) {
  use(ctxOf(photo));
  const wasOpen = expanded?.photo === photo;
  if (expanded) unmark(expanded.photo);
  expanded = null;
  if (wasOpen) { layColumns(true); return; }
  dispatchEvent(new CustomEvent("thing-opened", { detail: item }));

  const block = document.createElement("button");
  block.type = "button";
  block.className = "photo-expanded";
  block.setAttribute("aria-label", `Close: ${item.caption ?? "photo"}`);
  block.append(...photoParts(item, true));
  if (item.percolate) {
    // Clicks on the large copy percolate the next picture through it
    // (js/percolate.js); once it is back to the photo, the next click closes it
    const stages = [{ image: item.image, caption: item.caption }, ...item.percolate];
    const next = percolate(block.querySelector(".photo-frame"), block.querySelector("span"), stages);
    let clicks = 0;
    block.setAttribute("aria-label", `${item.caption}: click for the next picture`);
    block.addEventListener("click", (e) => {
      if (clicks++ < stages.length) { next(e); return; }
      use(ctxOf(photo)); collapsePhoto(); photo.focus();
    });
  } else {
    block.addEventListener("click", () => { use(ctxOf(photo)); collapsePhoto(); photo.focus(); });
  }

  const from = photo.querySelector(".photo-frame").getBoundingClientRect();
  photo.classList.add("is-open");
  photo.setAttribute("aria-expanded", "true");
  expanded = { photo, item, block };
  layColumns(true);

  // Grow from where the small photo was (the "FLIP" trick: measure both, then animate the difference)
  const frame = block.querySelector(".photo-frame");
  const to = frame.getBoundingClientRect();
  animate(frame, [
    { transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width})` },
    { transform: "none" },
  ], { duration: 500, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)" });
  animate(block.querySelector("span"), [{ opacity: 0 }, { opacity: 1 }],
    { duration: 300, delay: 250, easing: "ease-out", fill: "backwards" });

  block.scrollIntoView({ block: "nearest", behavior: REDUCED_MOTION ? "auto" : "smooth" });
}

function unmark(photo) {
  photo.classList.remove("is-open");
  photo.setAttribute("aria-expanded", "false");
}

function collapsePhoto() {
  if (!expanded) return;
  unmark(expanded.photo);
  expanded = null;
  layColumns(true);
}


// ---------- Detail view (full poster + notes) ----------
// Opening: the poster grows out of the card you clicked, the background dims,
// then the text fades in on the right. Closing reverses it: the poster shrinks
// back into its card. Every poster opens at the same height, whatever the size
// of its image file.

const popupText = popup.querySelector(".detail-text");
const popupBack = document.querySelector("#popup-close");
const OPEN_MS = 600;
const CLOSE_MS = 420;
const EASE_OUT = "cubic-bezier(0.2, 0.7, 0.2, 1)";      // fast start, long gentle landing
const EASE_IN_OUT = "cubic-bezier(0.4, 0, 0.2, 1)";
const CLEAR = "transparent";
// The dialog's dimmed background: --overlay in style.css, which depends on the theme
const dim = () => getComputedStyle(document.documentElement).getPropertyValue("--overlay").trim();

let openedFrom = null;           // the card the open poster came from
let closing = false;

// A note is plain text split into paragraphs by "\n\n" (see content.js).
// A paragraph starting with "## " is a subheading, "**words**" anywhere is
// bold, and a single "\n" breaks the line. Also:
//   "[[toc]]" on its own     a table of contents built from the "## " headings
//   "[text](https://…)"      a link
//   "[3]"                    a citation, linked to the reference paragraph "[3] …"
const noteId = (s) => "note-" + s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function noteInline(el, text, citations = {}) {
  const re = /\*\*(.+?)\*\*|\[([^\]]+)\]\((https?:[^()\s]*(?:\([^()\s]*\)[^()\s]*)*)\)|\[(\d+)\]/gs;
  let last = 0, m;
  while ((m = re.exec(text))) {
    el.append(text.slice(last, m.index));
    last = re.lastIndex;
    if (m[1] !== undefined) {
      const b = document.createElement("strong");
      b.textContent = m[1];
      el.append(b);
    } else if (m[2] !== undefined) {
      const a = document.createElement("a");
      a.href = m[3];
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = m[2];
      el.append(a);
    } else {
      const a = document.createElement("a");
      a.href = "#note-ref-" + m[4];
      a.className = "note-cite";
      a.textContent = citations[m[4]] ?? `[${m[4]}]`;
      el.append(a);
    }
  }
  el.append(text.slice(last));
}

function noteBlocks(note, citations = {}, referenceUrls = {}) {
  if (!note) return [];
  const paras = note.split("\n\n");
  const headings = paras.filter((p) => p.startsWith("## ")).map((p) => p.slice(3));
  return paras.map((para) => {
    if (para.startsWith("## ")) {
      const h = document.createElement("h4");
      h.className = "note-heading";
      h.id = noteId(para.slice(3));
      h.textContent = para.slice(3);
      return h;
    }
    if (para === "[[toc]]") {
      const nav = document.createElement("div");       // not <nav>: the site menu styles every nav
      nav.className = "note-toc";
      nav.setAttribute("role", "navigation");
      nav.setAttribute("aria-label", "Contents");
      const title = document.createElement("p");
      title.className = "note-toc-title";
      title.textContent = "Contents";
      const ol = document.createElement("ol");
      for (const text of headings) {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = "#" + noteId(text);
        a.textContent = text;
        li.append(a);
        ol.append(li);
      }
      nav.append(title, ol);
      return nav;
    }
    const p = document.createElement("p");
    const ref = para.match(/^\[(\d+)\] /);           // a reference: "[1] Author. Title."
    if (ref) {
      p.id = "note-ref-" + ref[1];
      p.className = "note-ref";
      p.append(ref[0]);
      noteInline(p, para.slice(ref[0].length));
      if (referenceUrls[ref[1]]) {
        const url = document.createElement("small");
        url.className = "note-ref-url";
        url.textContent = referenceUrls[ref[1]];
        p.append(url);
        if (ref[1] === "1") p.querySelector("a")?.style.setProperty("font-style", "italic");
      }
    } else {
      noteInline(p, para, citations);
    }
    return p;
  });
}

// Contents and citation links scroll inside the dialog instead of changing the URL
popupNote.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#note-"]');
  if (!a) return;
  e.preventDefault();
  popupNote.querySelector("#" + CSS.escape(a.getAttribute("href").slice(1)))
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
});

// ---------- Slides: one picture at a time in the poster's place ----------
// A card with `slides: [{ src, caption }]` (content.js) shows them in the
// detail view one at a time: ‹ › buttons, dots, swiping, or the ← → keys.
// The poster <img> itself changes, so opening and closing still grow out of
// and shrink back into the card. The first slide is the card's own image.
const slideBar = document.createElement("div");
slideBar.className = "slide-bar";
slideBar.hidden = true;
const slidePrev = document.createElement("button");
const slideNext = document.createElement("button");
const slideCaption = document.createElement("span");
const slideDots = document.createElement("div");
slidePrev.type = slideNext.type = "button";
slidePrev.className = "slide-arrow"; slideNext.className = "slide-arrow";
slidePrev.textContent = "‹"; slideNext.textContent = "›";
slidePrev.setAttribute("aria-label", "Previous picture");
slideNext.setAttribute("aria-label", "Next picture");
slideCaption.className = "slide-caption";
slideCaption.setAttribute("aria-live", "polite");
slideDots.className = "slide-dots";
const slideRow = document.createElement("div");
slideRow.className = "slide-row";
slideRow.append(slidePrev, slideCaption, slideNext);
slideBar.append(slideRow, slideDots);
popupFrame.insertAdjacentElement("afterend", slideBar);   // under the picture or a video slide
// A slide's own text (`text` in content.js, written like a note) goes under the bar
const slideText = document.createElement("div");
slideText.className = "slide-text";
slideText.hidden = true;
slideBar.insertAdjacentElement("afterend", slideText);
// A floorplan slide (`floorplan` in content.js) puts its clock stepper here (js/floorplan.js)
const slideStepper = document.createElement("div");
slideStepper.className = "fp";
slideStepper.hidden = true;
slideText.insertAdjacentElement("afterend", slideStepper);
let closeFloorplan = null;
function dropFloorplan() { closeFloorplan?.(); closeFloorplan = null; }

let slides = null, slideAt = 0, sliding = false;

function showSlides(item) {
  slides = item.slides?.length ? item.slides : null;
  slideAt = 0;
  dropFloorplan();
  slideBar.hidden = !slides;
  popup.querySelector(".detail").classList.toggle("has-slides", Boolean(slides));
  if (!slides) {
    slideText.hidden = true;
    popup.querySelector(".detail").classList.remove("has-slide-text");
    return;
  }
  slideDots.replaceChildren(...slides.map((slide, k) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", slide.caption);
    dot.addEventListener("click", () => goSlide(k));
    return dot;
  }));
  markSlide();
  drawFirstSlide();
}

function markSlide() {
  slideCaption.textContent = slides[slideAt].caption;
  const text = slides[slideAt].text;
  slideText.hidden = !text;
  slideText.replaceChildren(...noteBlocks(text));
  popup.querySelector(".detail").classList.toggle("has-slide-text", Boolean(text || slides[slideAt].floorplan));
  [...slideDots.children].forEach((dot, k) => dot.setAttribute("aria-current", String(k === slideAt)));
  popupImg.alt = `${popupTitle.textContent}: ${slides[slideAt].caption}`;
}

// Waits for a slide animation, but never longer than its own duration and a little more:
// where the browser holds back frames, .finished can stay pending and the slide would never change.
const settled = (finished, ms) => Promise.race([finished, new Promise((done) => setTimeout(done, ms + 120))]);

// Slide to picture k: the old one slides out to one side, the new one in from the other.
// A slide can also be a video ({ video, poster, caption }): it plays in the
// video frame, at the same height as the pictures, and stops when you slide on.
async function goSlide(k, dir) {
  if (!slides || sliding) return;
  k = (k + slides.length) % slides.length;
  if (k === slideAt) return;
  dir = dir ?? (k > slideAt ? 1 : -1);
  sliding = true;
  dropFloorplan();
  const slide = slides[k];
  const leaving = popupFrame.hidden ? popupImg : popupFrame;
  let next = null;
  // A floorplan slide draws its own picture (js/floorplan.js, loaded on first use)
  if (slide.floorplan && !slide.src) {
    slide.src = await import("./floorplan.js").then((fp) => fp.render(slide.floorplan)).catch(() => slide.still);
  }
  if (!slide.video) {
    next = await loadMedium(slide.src);
  }
  if (!REDUCED_MOTION) {
    await settled(leaving.animate([{ transform: "none", opacity: 1 }, { transform: `translateX(${-40 * dir}px)`, opacity: 0 }],
      { duration: 180, easing: "ease-in", fill: "forwards" }).finished.catch(() => {}), 180);
  }
  for (const run of leaving.getAnimations()) run.cancel();
  slideAt = k;
  let entering;
  if (slide.video) {
    popupImg.hidden = true;
    popupFrame.hidden = popupVideo.hidden = false;
    popupVideo.poster = slide.poster ?? "";
    popupVideo.src = slide.video;
    popupVideo.setAttribute("aria-label", slide.caption);
    fitSlideVideo();
    entering = popupFrame;
  } else {
    stopSlideVideo();
    popupImg.hidden = false;
    popupImg.src = next.src;
    await popupImg.decode().catch(() => {});
    fitPoster();
    entering = popupImg;
  }
  markSlide();
  if (!REDUCED_MOTION) {
    await settled(entering.animate([{ transform: `translateX(${40 * dir}px)`, opacity: 0 }, { transform: "none", opacity: 1 }],
      { duration: 260, easing: EASE_OUT }).finished.catch(() => {}), 260);
  }
  for (const run of entering.getAnimations()) run.cancel();
  sliding = false;
  attachFloorplan(slide);
}

// A floorplan slide's stepper or animation, over the picture once it's on screen
function attachFloorplan(slide) {
  if (!slide.floorplan || slides?.[slideAt] !== slide || !popup.open) return;
  const run = posterRun;
  import("./floorplan.js").then(async (fp) => {
    const close = await fp.attach(popupImg, slideStepper, slide.floorplan);
    if (run === posterRun && slides?.[slideAt] === slide && !sliding) closeFloorplan = close; else close();
  });
}

// When the first slide is drawn (a floorplan), the card's picture opens the popup and the
// drawing takes its place once it's ready and the popup has settled.
let shown = 0;                                     // counts openings, so a late drawing stays out of the next one
async function drawFirstSlide() {
  const first = slides?.[0], run = ++shown;
  if (!first?.floorplan) return;
  first.src ??= await import("./floorplan.js").then((fp) => fp.render(first.floorplan)).catch(() => null);
  if (!first.src) return;
  await new Promise((done) => setTimeout(done, 650));
  if (run !== shown || slides?.[0] !== first || slideAt !== 0 || sliding || !popup.open) return;
  posterRun++;                                     // the card picture's late original stays out
  popupImg.src = first.src;
  await popupImg.decode().catch(() => {});
  fitPoster();
  attachFloorplan(first);
}

function stopSlideVideo() {
  if (popupFrame.hidden) return;
  popupVideo.pause();
  popupVideo.removeAttribute("src");
  popupVideo.load();
  popupFrame.hidden = popupVideo.hidden = true;
}

// A video slide gets the posters' height (fitPoster), at its own shape (16:9 unless it says)
function fitSlideVideo() {
  if (!slides || popupFrame.hidden) return;
  const phone = matchMedia("(max-width: 800px)").matches;
  const maxHeight = phone
    ? Math.min(innerHeight * 0.5, PHONE_POSTER_HEIGHT)
    : Math.min(innerHeight * 0.68, POSTER_HEIGHT);
  const ratio = slides[slideAt].ratio ?? 16 / 9;
  const width = Math.min(popupFrame.parentElement.clientWidth, maxHeight * ratio);
  popupVideo.style.width = `${Math.round(width)}px`;
  popupVideo.style.height = `${Math.round(width / ratio)}px`;
}
addEventListener("resize", fitSlideVideo);

slidePrev.addEventListener("click", () => goSlide(slideAt - 1, -1));
slideNext.addEventListener("click", () => goSlide(slideAt + 1, 1));
// Swipe on the picture (touch, pen or mouse drag)
let swipeX = null;
popupImg.addEventListener("pointerdown", (e) => { if (slides) swipeX = e.clientX; });
popupImg.addEventListener("pointerup", (e) => {
  if (swipeX === null) return;
  const dx = e.clientX - swipeX;
  swipeX = null;
  if (Math.abs(dx) > 40) goSlide(slideAt + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
});
popupImg.addEventListener("dragstart", (e) => { if (slides) e.preventDefault(); });

// The detail view on its own, for boring mode's rows (js/boring.js)
export function openItem(item) { return openPopup(item); }

// The open card, for the keys (js/keys.js): slides and scrolling
export const cardView = {
  isOpen: () => popup.open,
  slide: (by) => { if (popup.open && slides) goSlide(slideAt + by, by); },
  scroll: (by) => { if (popup.open) popupText.scrollBy({ top: by }); },
  close: () => closePopup(),
};

// `scroll: 2` in content.js: the mouse wheel or trackpad moves the detail view
// that many times as far, easing there so that wheel notches don't jump.
let scrollTimes = 1, glide = null;                // glide: { el, at, to, last } while moving
popup.addEventListener("wheel", (e) => {
  if (scrollTimes === 1 || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
  let el = e.target;
  while (el !== popup && !(el.scrollHeight > el.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(el).overflowY))) el = el.parentElement;
  if (el === popup) {                             // over the picture: scroll the text beside it
    el = popup.querySelector(".detail-text");
    if (!el || el.scrollHeight <= el.clientHeight + 1 || !/auto|scroll/.test(getComputedStyle(el).overflowY)) return;
  }
  e.preventDefault();
  const px = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? el.clientHeight : 1) * scrollTimes;
  const moving = glide?.el === el;
  if (!moving) glide = { el, at: el.scrollTop, to: el.scrollTop, last: performance.now() };
  glide.to = Math.max(0, Math.min(el.scrollHeight - el.clientHeight, glide.to + px));
  if (REDUCED_MOTION) { el.scrollTop = glide.to; glide = null; return; }
  if (!moving) requestAnimationFrame(glideOn);
}, { passive: false });
function glideOn(now) {
  if (!glide) return;
  const g = glide;
  g.at += (g.to - g.at) * (1 - Math.exp(-Math.max(0, now - g.last) / 30));
  g.last = now;
  const there = Math.abs(g.to - g.at) < 0.5;
  g.el.scrollTop = there ? g.to : g.at;
  if (there) glide = null; else requestAnimationFrame(glideOn);
}

async function openPopup(item, card) {
  scrollTimes = item.scroll ?? 1;
  glide = null;
  dispatchEvent(new CustomEvent("thing-opened", { detail: item }));
  if (item.noteHref && !item.note) { location.href = item.noteHref; return; }   // a card that is only a link to a page I wrote
  popupTitle.textContent = item.title;
  popupNote.replaceChildren(...noteBlocks(item.note, item.citations, item.referenceUrls)); // empty if there's no note
  if (item.note && item.noteHref) {               // a note can link to something I wrote
    const a = document.createElement("a");
    a.href = item.noteHref;
    a.textContent = item.note;
    popupNote.replaceChildren(a);
  }
  for (const link of [item.link ?? []].flat()) {  // a long note can end with a link, or a list of them
    const p = document.createElement("p");
    const a = document.createElement("a");
    a.href = link.href;
    a.textContent = link.text;
    p.appendChild(a);
    if (link.note) p.append("\n" + link.note);    // what it is, on the line below
    popupNote.appendChild(p);
  }

  if (item.date) {                                // "Date: November 30, 2026", like Lilian Weng's posts
    const d = document.createElement("p");
    d.className = "note-date";
    d.textContent = "Date: " + item.date;
    popupNote.prepend(d);
  }

  popupSubtitle.hidden = !item.subtitle;
  popupSubtitle.textContent = item.subtitle ?? "";

  // Facts: label/value pairs
  popupFacts.hidden = !item.facts?.length;
  popupFacts.replaceChildren(...(item.facts ?? []).flatMap(([label, value]) => {
    const dt = document.createElement("dt");
    dt.textContent = label;
    const dd = document.createElement("dd");
    dd.textContent = value;
    return [dt, dd];
  }));

  // Gallery: thumbnails that open the lightbox
  popupGallery.hidden = !item.gallery?.length;
  popupGallery.replaceChildren(...(item.gallery ?? []).map(buildThumb));
  popupPdfs.hidden = !item.pdfs?.length;          // PDF links sit below the gallery
  popupPdfs.replaceChildren(...(item.pdfs ?? []).map((f) => {
    const a = document.createElement("a");
    a.href = f.href;
    a.textContent = f.text;
    return a;
  }));

  // Video takes the poster's place when there is one
  const hasVideo = Boolean(item.video);
  popupVideo.hidden = !hasVideo;
  popupFrame.hidden = !hasVideo;

  // SAP-1: boxes over the video and the clock stepper under it
  const hasDiagram = item.diagram === "sap1" && hasVideo;
  popup.querySelector(".detail").classList.toggle("has-diagram", hasDiagram);
  popupDiagram.hidden = !hasDiagram;
  popupOverlay.hidden = !hasDiagram;
  if (hasDiagram) {
    // Fetched on first use, so visitors who never open it don't download it.
    // If the popup closes (or another opens) before it arrives, it is dropped.
    const run = ++diagramRun;
    import("./sap1.js").then(({ initSap1 }) => {
      if (run === diagramRun) closeDiagram = initSap1(popupDiagram, popupOverlay, popupVideo);
    });
  }
  // A page of its own (`embed`): it plays at the card's full width, the text underneath
  const hasEmbed = Boolean(item.embed) && !hasVideo;
  popup.querySelector(".detail").classList.toggle("has-embed", hasEmbed);
  popupEmbed.hidden = popupEmbedOpen.hidden = !hasEmbed;
  if (hasEmbed) {
    loadProjectText(item.text, popupNote);         // the headline, above the page, from the same text file as the projects page
    popupEmbedOpen.href = item.embed;
    popupEmbed.title = item.title;
    // replace, never assign src: a new src adds a history entry of its own, and Back would step inside the card
    try { popupEmbed.contentWindow.location.replace(new URL(item.embed, location.href).href); } catch { popupEmbed.src = item.embed; }
    popupEmbed.onload = () => {                    // Escape inside it still closes the card
      try { popupEmbed.contentWindow.addEventListener("keydown", (e) => { if (e.key === "Escape") closePopup(); }); } catch {}
      popupEmbed.focus();                          // so its arrow keys work straight away
    };
  }
  popupImg.hidden = hasVideo || hasEmbed || !item.image;
  popupVideo.style.width = popupVideo.style.height = "";   // a video slide's size (fitSlideVideo)
  if (hasVideo) {
    popupVideo.poster = item.poster ?? "";
    popupVideo.src = item.video;
    popupVideo.setAttribute("aria-label", item.title);
  } else {
    popupVideo.removeAttribute("src");
    popupVideo.load();                             // drop any earlier video
  }
  if (!hasVideo && item.image) popupImg.alt = item.title;
  showSlides(hasVideo ? {} : item);

  closing = false;
  openedFrom = card ?? null;
  const media = hasVideo ? popupFrame : hasEmbed ? popupEmbed : (item.image ? popupImg : null);

  // Size the poster before showing it, so it never flashes at the wrong size.
  // It starts as the card's small copy, which the card already loaded, so this
  // is nearly instant; the full-size original replaces it once it arrives.
  if (media === popupImg) {
    popupImg.style.visibility = "hidden";
    popupImg.style.width = popupImg.style.height = "";
    await startPoster(item.image);
  }

  popup.showModal();
  if (!history.state?.card) { replaceHere(true); history.pushState({ card: true, y: Math.round(scrollY) }, ""); }   // Back closes the card and lands where it was
  fitPoster();
  fitEmbed();
  setupHover(item);
  popupImg.style.visibility = "";
  if (openedFrom) openedFrom.style.visibility = "hidden";   // the card "lifts out" of the grid

  popIn(media);

}

// The detail view opens on the card's small copy (thumbs/…webp, see thumbOf)
// instead of waiting for the original to download, then swaps the original in
// once it has arrived and decoded. Both have the same shape, and fitPoster()
// sets the size in pixels, so the swap only sharpens the picture. A late
// original is dropped if the view closed, or moved on to another card or slide.
let posterRun = 0;
async function startPoster(src) {
  const run = ++posterRun;
  const small = thumbOf(src);
  popupImg.src = small;
  const ready = await popupImg.decode().then(() => true, () => false);
  if (small === src) return;
  if (!ready) {                                    // no small copy: wait for the detail copy, as before
    popupImg.src = (await loadMedium(src)).src;
    await popupImg.decode().catch(() => {});
    return;
  }
  loadMedium(src).then((full) => {
    if (run === posterRun && popupImg.getAttribute("src") === small) popupImg.src = full.src;
  });
}

// Every poster gets the same height, scaled up or down from its file, and never
// wider than its column: 500px (like anandmaj's book covers), less on short
// screens so it always fits; on phones, half the screen height (at most 420px).
const POSTER_HEIGHT = 500;
const PHONE_POSTER_HEIGHT = 420;

function fitPoster() {
  if (popupImg.hidden || !popupImg.naturalWidth) return;
  const phone = matchMedia("(max-width: 800px)").matches;
  const maxHeight = phone
    ? Math.min(innerHeight * 0.5, PHONE_POSTER_HEIGHT)
    : Math.min(innerHeight * 0.68, POSTER_HEIGHT);
  const maxWidth = popupImg.parentElement.clientWidth;
  const ratio = popupImg.naturalWidth / popupImg.naturalHeight;
  let height = maxHeight;
  let width = height * ratio;
  if (width > maxWidth) {                          // a wide image: fit the column instead
    width = maxWidth;
    height = width / ratio;
  }
  popupImg.style.width = `${Math.round(width)}px`;
  popupImg.style.height = `${Math.round(height)}px`;
}

// An embedded page: 16:9, as wide as the card allows, short enough to leave the
// title in view below it
function fitEmbed() {
  if (popupEmbed.hidden) return;
  const width = Math.min(popupEmbed.parentElement.clientWidth, (innerHeight - 200) * 16 / 9);
  popupEmbed.style.width = `${Math.round(width)}px`;
  popupEmbed.style.height = `${Math.round(width * 9 / 16)}px`;
  popupEmbedOpen.style.width = popupEmbed.style.width;   // its right edge lines up with the page's
}

// The transform that makes `media` sit exactly over `rect` (the card):
// same center, same width. One scale for both axes, so the poster never stretches.
function overCard(media, rect) {
  const to = media.getBoundingClientRect();
  const dx = rect.left + rect.width / 2 - (to.left + to.width / 2);
  const dy = rect.top + rect.height / 2 - (to.top + to.height / 2);
  return `translate(${dx}px, ${dy}px) scale(${rect.width / to.width})`;
}

// Is the card still on screen, so it makes sense to fly to or from it?
function cardRect() {
  const rect = openedFrom?.getBoundingClientRect();
  const onScreen = rect && rect.width && rect.bottom > 0 && rect.top < innerHeight;
  return onScreen ? rect : null;
}

function popIn(media) {
  animate(popup, [{ backgroundColor: CLEAR }, { backgroundColor: dim() }],
    { duration: OPEN_MS * 0.6, easing: "ease-out" });

  const rect = cardRect();
  if (media && rect && media === popupImg) {
    // Grow out of the card: start exactly over it, end at full size
    animate(media, [{ transform: overCard(media, rect) }, { transform: "none" }],
      { duration: OPEN_MS, easing: EASE_OUT });
  } else if (media) {
    // A video (its size isn't known yet) or no card to grow from: rise and grow in place
    animate(media, [{ opacity: 0, transform: "translateY(20px) scale(0.94)" }, { opacity: 1, transform: "none" }],
      { duration: OPEN_MS, easing: EASE_OUT });
  }

  // Text, back button and stepper follow once the poster is mostly there
  for (const el of [popupText, popupBack, popupDiagram, slideBar]) {
    animate(el, [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }],
      { duration: 500, delay: OPEN_MS * 0.45, easing: "ease-out", fill: "backwards" });
  }
}

// Close with the reverse motion: text fades, poster shrinks back into its card
// ---------- Hover: a poster with `hover: [{ image, caption, href }]` in ----------
// content.js percolates (js/percolate.js) through those pictures, one after
// another, while the pointer is on it, and back to the poster when it leaves,
// e.g. the CPU vs GPU cover → the H100 module → the GH100 chip → one SM.
// A layer the size of the poster sits over it to hold the canvas; a credit
// line under it names (and links) the picture showing.
const HOVER_DWELL = 1800;         // ms each picture stays, once whole, before the next seeps in
const hoverLayer = document.createElement("div");
hoverLayer.className = "poster-hover";
hoverLayer.hidden = true;
const hoverCredit = document.createElement("a");
hoverCredit.className = "poster-credit";
hoverCredit.target = "_blank";
hoverCredit.rel = "noopener";
hoverCredit.hidden = true;
popupImg.parentElement.append(hoverLayer, hoverCredit);
let hoverTurn = null, hoverStages = [], hoverAt = 0, hoverTimer = 0, hoverPt = null;
function placeHover() {
  hoverLayer.style.left = popupImg.offsetLeft + "px";
  hoverLayer.style.top = popupImg.offsetTop + "px";
  hoverLayer.style.width = popupImg.offsetWidth + "px";
  hoverLayer.style.height = popupImg.offsetHeight + "px";
  hoverCredit.style.left = popupImg.offsetLeft + "px";
  hoverCredit.style.width = popupImg.offsetWidth + "px";
  hoverCredit.style.top = popupImg.offsetTop + popupImg.offsetHeight + "px";   // touching, so the pointer can reach it
}
function showStage(i) {
  hoverAt = i;
  const whole = hoverTurn({ detail: 1, ...hoverPt }, i);   // spread from the pointer
  const s = hoverStages[i];
  hoverCredit.hidden = !s.href;
  hoverCredit.textContent = s.caption ?? "";
  if (s.href) hoverCredit.href = s.href;
  return whole;
}
function setupHover(item) {
  clearTimeout(hoverTimer);
  hoverRun++;
  hoverLayer.replaceChildren();
  hoverCredit.hidden = true;
  hoverTurn = null;
  hoverAt = 0;
  const extra = Array.isArray(item.hover) ? item.hover : item.hover ? [{ image: item.hover }] : [];
  hoverLayer.hidden = !(extra.length && item.image && !item.video);
  if (hoverLayer.hidden) return;
  placeHover();
  hoverStages = [{ image: item.image, caption: item.title }, ...extra];
  hoverTurn = percolate(hoverLayer, document.createElement("span"), hoverStages);
  tapHint();
}
// Touch screens have no hover: a tap plays the pictures, another tap turns them back
const touch = matchMedia("(hover: none)");
function tapHint() {
  if (!touch.matches || hoverAt) return;
  hoverCredit.hidden = false;
  hoverCredit.removeAttribute("href");
  hoverCredit.textContent = "tap the picture";
}
hoverLayer.addEventListener("pointerup", (e) => {
  if (!hoverTurn || e.pointerType === "mouse") return;
  hoverPt = { clientX: e.clientX, clientY: e.clientY };
  clearTimeout(hoverTimer);
  hoverRun++;
  if (hoverAt) { showStage(0).then(tapHint); tapHint(); }
  else hoverAdvance();
});
// Each picture stays HOVER_DWELL after it has fully seeped in, then the next starts
let hoverRun = 0;
function hoverAdvance() {
  if (hoverAt >= hoverStages.length - 1) return;   // stays on the last picture
  const run = hoverRun;
  showStage(hoverAt + 1).then(() => {
    if (run === hoverRun) hoverTimer = setTimeout(hoverAdvance, HOVER_DWELL);
  });
}
hoverLayer.addEventListener("pointerenter", (e) => {
  if (!hoverTurn || e.pointerType !== "mouse") return;
  hoverPt = { clientX: e.clientX, clientY: e.clientY };
  clearTimeout(hoverTimer);
  hoverRun++;
  hoverAdvance();
});
hoverLayer.addEventListener("pointermove", (e) => { hoverPt = { clientX: e.clientX, clientY: e.clientY }; });
// Leaving turns it back, unless the pointer went down onto the credit to click it
function hoverBack(e) {
  if (!hoverTurn || e.pointerType !== "mouse" || e.relatedTarget === hoverLayer || e.relatedTarget === hoverCredit) return;
  clearTimeout(hoverTimer);
  hoverRun++;
  hoverPt = { clientX: e.clientX, clientY: e.clientY };
  if (hoverAt) showStage(0);
}
hoverLayer.addEventListener("pointerleave", hoverBack);
hoverCredit.addEventListener("pointerenter", () => clearTimeout(hoverTimer));
hoverCredit.addEventListener("pointerleave", hoverBack);
new ResizeObserver(() => { if (!hoverLayer.hidden) placeHover(); }).observe(popupImg);

function closePopup() {
  clearTimeout(hoverTimer);
  hoverRun++;
  hoverLayer.hidden = true;
  hoverCredit.hidden = true;
  if (!popup.open || closing) return;
  const media = !popupImg.hidden ? popupImg : (!popupFrame.hidden ? popupFrame : (!popupEmbed.hidden ? popupEmbed : null));
  const rect = cardRect();
  if (REDUCED_MOTION) { popup.close(); return; }

  closing = true;
  const fill = "forwards";                         // hold the end state until the dialog closes
  const runs = [
    popup.animate([{ backgroundColor: dim() }, { backgroundColor: CLEAR }], { duration: CLOSE_MS, easing: EASE_IN_OUT, fill }),
    popupText.animate([{ opacity: 1 }, { opacity: 0 }], { duration: CLOSE_MS * 0.5, fill }),
    popupBack.animate([{ opacity: 1 }, { opacity: 0 }], { duration: CLOSE_MS * 0.5, fill }),
    popupDiagram.animate([{ opacity: 1 }, { opacity: 0 }], { duration: CLOSE_MS * 0.5, fill }),
    slideBar.animate([{ opacity: 1 }, { opacity: 0 }], { duration: CLOSE_MS * 0.5, fill }),
  ];
  if (media && rect && media === popupImg) {
    runs.push(media.animate([{ transform: "none" }, { transform: overCard(media, rect) }],
      { duration: CLOSE_MS, easing: EASE_IN_OUT, fill }));
  } else if (media) {
    runs.push(media.animate([{ opacity: 1 }, { opacity: 0, transform: "scale(0.94)" }],
      { duration: CLOSE_MS, easing: EASE_IN_OUT, fill }));
  }
  Promise.all(runs.map((run) => run.finished)).then(() => popup.close(), () => popup.close());
}

// Runs however the dialog closed: put everything back for next time
function resetPopup() {
  closing = false;
  if (history.state?.card) history.back();         // the card's own history entry goes with it
  for (const el of [popup, popupImg, popupFrame, popupDiagram, popupText, popupBack, slideBar]) {
    for (const run of el.getAnimations()) run.cancel();
  }
  if (openedFrom) openedFrom.style.visibility = "";
  openedFrom = null;
  popupVideo.pause();                              // stop playing once hidden
  popupEmbed.removeAttribute("src");               // and unload an embedded page (its WebGL stops with it)
  popupEmbed.hidden = true;
  for (const run of popupEmbed.getAnimations()) run.cancel();
  diagramRun++;
  posterRun++;                                     // a late original stays out
  closeDiagram?.();
  closeDiagram = null;
  dropFloorplan();
}

// One gallery thumbnail
function buildThumb({ src, caption }) {
  const li = document.createElement("li");
  const button = document.createElement("button");
  button.type = "button";
  button.setAttribute("aria-label", `Enlarge: ${caption}`);
  const img = document.createElement("img");
  setThumb(img, src);                              // the small copy; the lightbox shows the original
  img.alt = "";                                    // the caption below names it
  img.loading = "lazy";
  const label = document.createElement("span");
  label.textContent = caption;
  button.append(img, label);
  button.addEventListener("click", () => openLightbox(src, caption));
  li.appendChild(button);
  return li;
}

function openLightbox(src, caption) {
  lightboxImg.src = src;
  lightboxImg.alt = caption;
  lightboxCaption.textContent = caption;
  lightbox.showModal();
}


// ---------- Helpers ----------

// element.animate(), unless the visitor prefers reduced motion
function animate(element, keyframes, options) {
  if (!REDUCED_MOTION) element.animate(keyframes, options);
}


// ---------- Setup (called once from main.js) ----------


export function initPanel() {
  // One block per section, in reading order
  history.scrollRestoration = "manual";            // the entries keep the position themselves (replaceHere)
  pageEl.replaceChildren(...readingSections().map(buildSection));
  // The photos card sits below the description on About; its own block stays hidden
  const aboutBlock = blocks.find((b) => b.section.name === "about"), photoBlock = blocks.find((b) => b.section.name === "photos");
  if (aboutBlock && photoBlock) aboutBlock.el.append(photoBlock.cardsEl);
  use(blocks[0]);

  // Ways to close things: the wall's back button returns to the reading page
  popupBack.addEventListener("click", closePopup);
  popup.addEventListener("click", (e) => {
    // clicked empty space (not the poster, text, or back button) → close
    if (e.target === popup || e.target.classList.contains("detail") ||
        e.target.classList.contains("detail-poster")) closePopup();
  });
  popup.addEventListener("cancel", (e) => {        // Escape: animate out instead of vanishing
    e.preventDefault();
    closePopup();
  });
  popup.addEventListener("close", resetPopup);
  addEventListener("resize", () => { if (popup.open && !closing) { fitPoster(); fitEmbed(); } });

  // Lightbox: back button, or click anywhere except the image
  document.querySelector("#lightbox-close").addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (e) => {
    if (e.target !== lightboxImg) lightbox.close();
  });
}
