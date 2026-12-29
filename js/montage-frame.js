// True inside the opening montage's copy of the site (js/montage.js loads index.html in an inert frame and drives it).
// The copy must leave no trace in the visitor's browser: js/trail.js and js/state.js write no storage when this is
// true, the copy's history calls below stay inside it, and js/montage.js starts no montage of its own.
export const inMontage = (() => {
  try { return window.top !== window && Boolean(window.frameElement?.dataset.montage); } catch { return false; }
})();

// The copy's own scripts move focus when a section opens (js/panel.js); in a frame that would take the keyboard
// from the visitor's page, so inside the copy focus() does nothing.
if (inMontage) HTMLElement.prototype.focus = () => {};

// A frame's history entries join the visitor's own tab history, so Back would step through the copy and the copy's
// card close (history.back, js/panel.js) would send the visitor's tab back. Inside the copy a push replaces the
// frame's current entry, and back and go do nothing.
if (inMontage) {
  history.pushState = (...args) => history.replaceState(...args);
  history.back = history.forward = history.go = () => {};
}

