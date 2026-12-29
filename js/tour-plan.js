// ================================================================
// TOUR PLAN: the guided tour's route as plain data and pure functions (no imports, so tests/tour.test.mjs loads it under node;
// js/tour.js plays it). The tour never plays by itself: the visitor starts it from its entry, beside the montage's replay entry.
// Words live in js/tour-text.js, never here; `name` only labels a step's empty caption slot (see placeholder).
//
// A beat: `page` is the page it shows (home = the site root, lists/, imagination/); `ring` is where the ring sits; `do` is
// what the tour presses on that page when the beat opens (a press whose target is missing is skipped, never an error).
// A beat on another page is reached by `via`: the control on the page before it that leads there gets the ring and is followed
// (its own address, in this tab), and the tour picks up again when that page loads. Going Back to another page loads it.
// Targets: { find: CSS selector, text?: exact label, has?: text it contains }; an array lists targets in order of preference.
// A phone has no Links section and no ⌘K, so its route leaves out the Links beats and its lookup beat is a tap on the search icon.
// ================================================================

const nav = (text) => ({ find: ".site-nav button", text });
const tab = (block, text) => ({ find: `#read-${block} button`, text });
const crumb = { find: ".peel-h" };

export const BEATS = [
  { id: "projects", name: "Projects", page: "home", ring: nav("Projects"), do: [{ click: nav("Projects") }] },
  { id: "links", name: "Links", page: "home", desktopOnly: true, ring: nav("Links"), do: [{ click: nav("Links") }] },
  { id: "year", name: "2017", page: "home", desktopOnly: true, ring: tab("links", "2017"), do: [{ click: tab("links", "2017") }] },
  // the pager's buttons are the only ones labelled with one digit
  { id: "page2", name: "page 2", page: "home", desktopOnly: true, ring: { find: "#read-links button", text: "2" }, do: [{ click: { find: "#read-links button", text: "2" } }] },
  { id: "open", name: "open a link", page: "home", desktopOnly: true, ring: { find: ".link-row[role=button]" }, do: [{ click: { find: ".link-row[role=button]" } }] },
  { id: "close", name: "close with the X", page: "home", desktopOnly: true, keepScreens: true, ring: { find: ".ys-closeall" }, do: [{ click: { find: ".ys-closeall" }, after: 1800 }] },
  // the lookup is really used: it opens, types "conan", and Enter opens the video it finds (as a screen in the corner)
  { id: "lookup", name: "⌘K lookup", namePhone: "search", page: "home", ring: [{ find: ".keys-palette[open] input" }, { find: "#search-hint" }], do: [{ click: { find: "#search-hint" } }, { type: "conan" }, { wait: 900 }, { enter: true, after: 1800 }] },
  // the video's own buttons, one step each, so each caption can say why
  { id: "enlarge", name: "enlarge the video", page: "home", keepScreens: true, ring: { find: ".yui-screen.chosen .ys-big" }, do: [{ click: { find: ".yui-screen.chosen .ys-big[aria-pressed=false]" }, after: 900 }] },
  { id: "sound", name: "sound on", page: "home", keepScreens: true, ring: { find: ".yui-screen.chosen .ys-snd" }, do: [{ click: { find: ".yui-screen.chosen .ys-snd[aria-pressed=false]" }, after: 900 }] },
  { id: "closevideo", name: "close the video", page: "home", keepScreens: true, ring: { find: ".yui-screen.chosen .ys-x" }, do: [{ click: { find: ".yui-screen.chosen .ys-x" }, after: 1800 }] },
  { id: "thoughts", name: "Thoughts", page: "home", ring: nav("Thoughts"), do: [{ click: nav("Thoughts") }] },
  // Fiction's 2026 tab holds the "imagination" card; the next step follows it to its own page
  { id: "fiction", name: "Fiction", page: "home", ring: { find: "#read-anime a.card", has: "imagination" }, do: [{ click: nav("Fiction") }, { click: tab("anime", "2026") }] },
  // the page opens (the tour rings the card for a moment first), then the tour picks Field among its views
  { id: "imagination", name: "Imagination", page: "imagination", ring: { find: ".views" },
    via: { ring: { find: "#read-anime a.card", has: "imagination" } }, do: [{ wait: 800 }, { click: { find: ".views button", text: "Field" }, after: 1400 }] },
  // the link at the top of Imagination goes to Lists
  { id: "lists", name: "Lists", page: "lists", ring: { find: "h1" }, via: { ring: { find: "header a.home" } }, do: [] },
  // Lists' "← home" ring; the tour then loads the site's plain address, the home a first visit sees
  { id: "home", name: "home", page: "home", plain: true, ring: [crumb, { find: "header .logo, header a, header svg" }], via: { ring: { find: "a.home" } }, do: [] },
];

// The route for a desktop or a phone, beats in order
export const route = (phone) => BEATS.filter((b) => !(phone && b.desktopOnly));

// Which page of the route an address is: the site root (or its index.html), lists/ or imagination/; anything else is none
export const pageOf = (path, root = "/") => {
  if (!path.startsWith(root)) return null;
  const rest = path.slice(root.length).replace(/index\.html$/, "");
  return rest === "" ? "home" : rest === "lists/" ? "lists" : rest === "imagination/" ? "imagination" : null;
};

// Where a page lives, from the site root
export const pathOf = (page) => ({ home: "", lists: "lists/", imagination: "imagination/" })[page];

// The words an empty caption slot shows: a muted marker naming its step, so the tour can be followed before the words exist
export const placeholder = (beat, i, n, phone = false) => `[caption · step ${i + 1} of ${n}: ${nameOf(beat, phone)}]`;

// A step's name on a desktop or a phone (a phone's lookup is the search icon, with no ⌘K)
export const nameOf = (beat, phone) => (phone && beat.namePhone) || beat.name;

// A phone or a coarse pointer gets the phone route
export const isPhone = (vw, coarse) => vw <= 640 || coarse;

// The beat after pressing Next or Back at index i of n; null past either end (Next past the last ends the tour)
export const step = (i, n, dir) => { const j = i + dir; return j < 0 ? 0 : j >= n ? null : j; };
