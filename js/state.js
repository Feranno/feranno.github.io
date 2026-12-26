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

// What the visitor chose in the shape tabs' controls (js/shapes.js); js/environment.js reads it
// every frame, and "view-changed" says it moved.
export const view = {
  key: "section",        // trunk and forks: group by section, when or kind
  unopenedOnly: false,   // world lines: show only what's still dark
  root: null,            // one thought: the id of the card at the root
  by: "date",            // concentric arcs: rings by date or minutes
  budget: 30,            // concentric arcs: minutes to fit
  only: null,            // the ids a result list picked out (lit on the lines), or null
};
