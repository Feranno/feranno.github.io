// ================================================================
// PAGE THEME: the ☀ light / ☾ midnight switch for the plain pages
// (lists/, imagination/ and its drafts). Same pill, same labels and same
// label rule as the home page (js/theme.js): the label names the mode it
// switches TO. Pages open in midnight, unless their script tag says
// data-default="light" (lists/ and imagination/ do).
//
// The choice is kept for this visit (sessionStorage, this tab only), so
// going from lists to imagination doesn't flip you back. A new visit starts
// on each page's default again. ?theme=light or ?theme=midnight in the
// address opens a page in that mode (handy for previews and links).
//
// Load it in <head> as a plain script (not a module, so it works opened from
// disk too), before the page's styles are applied, so there's no flash:
//   <script src="../js/page-theme.js"></script>
//   <script src="../js/page-theme.js" data-default="light"></script>   (opens in light)
// Each page defines its light colors under :root[data-theme="light"].
// ================================================================
(() => {
  const KEY = "feranno-theme";
  const root = document.documentElement;
  let theme = document.currentScript?.dataset.default === "light" ? "light" : "midnight";   // this page's default
  try { const kept = sessionStorage.getItem(KEY); if (kept === "light" || kept === "midnight") theme = kept; } catch {}
  const asked = new URLSearchParams(location.search).get("theme");   // ?theme=light to link or preview
  if (asked === "light" || asked === "midnight") theme = asked;

  function apply(next, chosen) {
    theme = next;
    if (theme === "light") root.dataset.theme = "light";
    else delete root.dataset.theme;
    if (chosen) try { sessionStorage.setItem(KEY, theme); } catch {}   // only a click is kept, not a page's default
    const button = document.querySelector("#theme-toggle");
    if (button) {
      button.textContent = theme === "light" ? "☾ midnight" : "☀ light";
      button.setAttribute("aria-label", theme === "light" ? "Switch to midnight mode" : "Switch to light mode");
    }
  }
  apply(theme);                                     // before first paint: no flash

  const css = `
    #theme-toggle { position: fixed; top: 24px; right: 24px; z-index: 40; padding: 4px 12px;
      border: 1px solid var(--line); border-radius: 999px; background: var(--bg); color: var(--muted);
      font: 13px var(--font-body, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif); cursor: pointer; transition: color 0.2s, border-color 0.2s; }
    #theme-toggle:hover { color: var(--text); border-color: var(--text); }
    body { transition: background-color 0.4s, color 0.4s; }
    @media (max-width: 640px) { #theme-toggle { position: absolute; top: 16px; right: 16px; } }   /* phones: scrolls away, not over the content */`;

  function addButton() {
    const style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);
    const button = document.createElement("button");
    button.type = "button";
    button.id = "theme-toggle";
    button.addEventListener("click", () => apply(theme === "light" ? "midnight" : "light", true));
    document.body.prepend(button);
    apply(theme);                                   // set its label
  }
  if (document.body) addButton();
  else document.addEventListener("DOMContentLoaded", addButton);
})();
