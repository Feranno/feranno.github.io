// ================================================================
// STATE: values that change while the page runs, shared by every file.
// ================================================================
//
// Modules can't reassign each other's variables, but they can all change
// properties on one shared object. So everything that changes lives here.

// Wire and fractal reading sections, from the outermost shell to the center.
export const shellSections = ["about", "projects", "resume", "books", "anime", "links", "thoughts"];

export const state = {
  current: null,          // the open section (null = home view)
  hovered: null,          // the section under the mouse or menu (null = none)
  mouse: { x: 0, y: 0 },  // mouse position, -1 to 1 on each axis
  pointerSeen: false,     // has the pointer moved over the page yet? (wonder peels by it)
  spin: { x: 0, y: 0 },   // extra rotation added by dragging
};

// Which grouping the lines draw (js/looks.js sets it), and which way the plain index lists (topDown, js/walk.js).
export const view = {
  key: "section",        
  topDown: false,        // the plain index lists leaves, trunk, roots (false), or trunk, leaves, roots (true) (js/walk.js flips it, js/boring.js lists by it)
};

// How the reading page is laid out: one tab at a time (single) or one scrolling page (js/looks.js sets it, js/panel.js reads it)
// The choice is kept in this browser; a visitor who has not chosen opens on the scrolling page.
const KEY = "page-mode-2";   // new key: an older saved "scroll" no longer keeps the page scrolling
const kept = (() => { try { return localStorage.getItem(KEY); } catch { return null; } })();
export const page = { single: kept === "single" || (kept !== "scroll" && typeof matchMedia === "function" && matchMedia("(max-width: 640px)").matches) };
export function setPageMode(single) {
  page.single = single;
  try { localStorage.setItem(KEY, single ? "single" : "scroll"); } catch {}
  dispatchEvent(new Event("pagemode"));
}
