// ================================================================
// STATE: values that change while the page runs, shared by every file.
// ================================================================
//
// Modules can't reassign each other's variables, but they can all change
// properties on one shared object. So everything that changes lives here.

import { inMontage } from "./montage-frame.js";

// Wire and fractal reading sections, from the outermost shell to the center.
export const shellSections = ["about", "projects", "books", "anime", "thoughts"];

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

// The reading page always shows one tab at a time (js/panel.js, js/boring.js read it)
export const page = { single: true };
