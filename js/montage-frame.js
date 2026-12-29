// True inside the opening montage's copy of the site (js/montage.js loads index.html in an inert frame and drives it).
// The copy must leave no trace in the visitor's browser: js/trail.js, js/state.js and js/page-theme.js write nothing
// when this is true, and js/main.js starts no montage of its own.
export const inMontage = (() => {
  try { return window.top !== window && Boolean(window.frameElement?.dataset.montage); } catch { return false; }
})();

// The copy's own scripts move focus when a section opens (js/panel.js); in a frame that would take the keyboard
// from the visitor's page, so inside the copy focus() does nothing.
if (inMontage) HTMLElement.prototype.focus = () => {};
