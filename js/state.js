// ================================================================
// STATE: values that change while the page runs, shared by every file.
// ================================================================
//
// Modules can't reassign each other's variables, but they can all change
// properties on one shared object. So everything that changes lives here.

export const state = {
  current: null,          // the open section (null = home view)
  hovered: null,          // the section under the mouse or menu (null = none)
  mouse: { x: 0, y: 0 },  // mouse position, -1 to 1 on each axis
  pointerSeen: false,     // has the pointer moved over the page yet? (wonder peels by it)
  spin: { x: 0, y: 0 },   // extra rotation added by dragging
};

// Which grouping the lines draw (js/looks.js sets it; js/environment.js reads it every frame).
export const view = {
  key: "section",        // sections: one line per section; tone: one fork per tone step
  topDown: false,        // the walk's direction: leaves, trunk, roots (false), or trunk then leaves (true) (js/walk.js)
  level: null,           // the plain index level on screen: leaves, trunk or roots (js/boring.js)
};
