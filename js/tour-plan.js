// ================================================================
// TOUR PLAN: the guided tour's route as plain data and pure functions (no imports, so tests/tour.test.mjs loads it under node;
// js/tour.js plays it). From the plan the captain approved (FEGI-347): the real page, a ring on each live control, the visitor
// presses Next each beat. Words live in js/tour-text.js, never here.
//
// A beat: `ring` is where the ring sits, `do` what the tour does on the live page when the beat opens (a step whose target
// is missing is skipped, never an error). Targets: { find: CSS selector, text?: exact label, has?: text it contains }.
// A phone has no Links section and no ⌘K, so its route leaves out the Links beats and its lookup beat is a tap on the search icon.
// "Lists" is not a beat: the Lists collection is hidden on the live site (js/content.js, 2026-12-10), so there is no live control to ring.
// ================================================================

const nav = (text) => ({ find: ".site-nav button", text });
const tab = (block, text) => ({ find: `#read-${block} button`, text });

export const BEATS = [
  { id: "projects", ring: nav("Projects"), do: [{ click: nav("Projects") }] },
  { id: "links", desktopOnly: true, ring: nav("Links"), do: [{ click: nav("Links") }] },
  { id: "year", desktopOnly: true, ring: tab("links", "2017"), do: [{ click: tab("links", "2017") }] },
  // the pager's buttons are the only ones labelled with one digit
  { id: "page2", desktopOnly: true, ring: { find: "#read-links button", text: "2" }, do: [{ click: { find: "#read-links button", text: "2" } }] },
  { id: "open", desktopOnly: true, ring: { find: ".link-row[role=button]" }, do: [{ click: { find: ".link-row[role=button]" } }] },
  { id: "close", desktopOnly: true, ring: { find: ".ys-closeall" }, do: [{ click: { find: ".ys-closeall" }, after: 1800 }] },
  { id: "lookup", ring: [{ find: ".keys-palette[open] input" }, { find: "#search-hint" }], do: [{ click: { find: "#search-hint" } }, { type: "thoughts" }] },
  { id: "thoughts", ring: nav("Thoughts"), do: [{ enter: true }, { click: nav("Thoughts") }] },
  { id: "fiction", ring: nav("Fiction"), do: [{ click: nav("Fiction") }, { click: tab("anime", "2026") }] },
  { id: "imagination", ring: { find: "#read-anime .card", has: "imagination" }, do: [] },
  // Home: a phone's "Feranno L." closes the open tab; the desktop page opens on About, which is where the visit began
  { id: "home", ring: { find: ".peel-h" }, ringDesktop: nav("About"), do: [{ click: { find: ".peel-h" } }], doDesktop: [{ click: nav("About") }] },
];

// The route for a desktop or a phone, beats in order
export const route = (phone) => BEATS.filter((b) => !(phone && b.desktopOnly)).map((b) => (phone ? b : { ...b, ring: b.ringDesktop ?? b.ring, do: b.doDesktop ?? b.do }));

// A phone or a coarse pointer gets the replay entry and no autoplay
export const isPhone = (vw, coarse) => vw <= 640 || coarse;

// The beat after pressing Next or Back at index i of n; null past either end (Next past the last ends the tour)
export const step = (i, n, dir) => { const j = i + dir; return j < 0 ? 0 : j >= n ? null : j; };
