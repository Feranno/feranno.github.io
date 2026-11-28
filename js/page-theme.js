// ================================================================
// PAGE THEME: the ☀ light / ☾ midnight switch for the plain pages
// (lists/, imagination/ and its drafts). Same pill, same labels and same
// rule as the home page (js/theme.js): pages open in midnight, and the
// label names the mode it switches TO.
//
// The choice is kept for this visit (sessionStorage, this tab only), so
// going from lists to imagination doesn't flip you back to midnight. A new
// visit starts in midnight again. ?theme=light in the address opens a page
// in light mode (handy for previews and links).
//
// Load it in <head> as a plain script (not a module, so it works opened from
// disk too), before the page's styles are applied, so there's no flash:
//   <script src="../js/page-theme.js"></script>
// Each page defines its light colors under :root[data-theme="light"].
// ================================================================
(() => {
  const KEY = "feranno-theme";
  const root = document.documentElement;
  let theme = "midnight";
  try { if (sessionStorage.getItem(KEY) === "light") theme = "light"; } catch {}
  const asked = new URLSearchParams(location.search).get("theme");   // ?theme=light to link or preview
  if (asked === "light" || asked === "midnight") theme = asked;

  function apply(next) {
    theme = next;
    if (theme === "light") root.dataset.theme = "light";
    else delete root.dataset.theme;
    try { sessionStorage.setItem(KEY, theme); } catch {}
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
      font: 13px var(--font-body, "Inter", sans-serif); cursor: pointer; transition: color 0.2s, border-color 0.2s; }
    #theme-toggle:hover { color: var(--text); border-color: var(--text); }
    body { transition: background-color 0.4s, color 0.4s; }
    @media (max-width: 640px) { #theme-toggle { top: 16px; right: 16px; } }`;

  function addButton() {
    const style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);
    const button = document.createElement("button");
    button.type = "button";
    button.id = "theme-toggle";
    button.addEventListener("click", () => apply(theme === "light" ? "midnight" : "light"));
    document.body.prepend(button);
    apply(theme);                                   // set its label
  }
  if (document.body) addButton();
  else document.addEventListener("DOMContentLoaded", addButton);
})();
