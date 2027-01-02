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
  const pageScript = document.currentScript;
  let theme = document.currentScript?.dataset.default === "light" ? "light" : "midnight";   // this page's default
  try { const kept = sessionStorage.getItem(KEY); if (kept === "light" || kept === "midnight") theme = kept; } catch {}
  // The home page's palette pick (js/theme.js), kept for this visit: cell and light, plus the page colors of the others
  const BG = { cell: null, light: null, midnight: "#050c1c", forest: "#121a14", seaglass: "#071a24" };
  const LINK = { midnight: "#b6cbed", forest: "#e6c46a", seaglass: "#5fc0c8" };   // each palette's accent text color (js/theme.js)
  const DARK_BG = "#0b0d17";   // cell palette, or none picked: midnight
  let palette = null;
  try { const p = sessionStorage.getItem("feranno-palette"); if (p in BG) palette = p; } catch {}
  if (palette) theme = palette === "light" ? "light" : "midnight";
  const asked = new URLSearchParams(location.search).get("theme");   // ?theme=light to link or preview
  if (asked === "light" || asked === "midnight") theme = asked;

  function apply(next, chosen) {
    theme = next;
    if (theme === "light") root.dataset.theme = "light";
    else delete root.dataset.theme;
    if (chosen) { palette = theme === "light" ? "light" : "cell"; try { sessionStorage.setItem(KEY, theme); sessionStorage.setItem("feranno-palette", palette); } catch {} }
    const bg = theme === "light" ? null : (BG[palette] || DARK_BG);   // a dark theme always gets a dark page, never the white default under light text
    const link = theme === "light" ? null : LINK[palette];
    if (bg) { root.style.setProperty("--bg", bg); root.style.setProperty("--raised", `color-mix(in srgb, #fff 6%, ${bg})`); }
    else { root.style.removeProperty("--bg"); root.style.removeProperty("--raised"); }
    if (link) root.style.setProperty("--accent", link); else root.style.removeProperty("--accent");
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", bg || (theme === "light" ? "#ffffff" : "#0b0d17"));   // only a click is kept, not a page's default
    const button = document.querySelector("#theme-toggle");
    if (button) {
      button.textContent = theme === "light" ? "midnight" : "light";
      button.setAttribute("aria-label", theme === "light" ? "Switch to midnight mode" : "Switch to light mode");
    }
  }
  if (asked === "light" || asked === "midnight") palette = null;
  apply(theme);                                     // before first paint: no flash
  // The home page's grid and dots choices (js/looks.js, kept for this visit): no grid there, none here. No choice yet: phones grid, desktop none.
  try {
    const look = JSON.parse(sessionStorage.getItem("feranno-look"));
    const phone = innerWidth <= 640 || matchMedia("(pointer: coarse)").matches;
    if (!(look ? look.grid : phone)) root.dataset.grid = "none";
    if (look?.dots) root.dataset.dots = "on";   // the dots too: on there, on here; off until picked
  } catch {}

  const css = `
    #theme-toggle { position: fixed; top: 24px; right: 24px; z-index: 40; min-height: 44px; padding: 4px 12px;
      border: 0; background: transparent; color: var(--muted);
      font: 13px var(--font-body, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif); cursor: pointer; transition: color 0.2s; }
    #theme-toggle:hover { color: var(--text); }
    body { transition: background-color 0.4s, color 0.4s; }
    @media (max-width: 640px) { #theme-toggle { position: absolute; top: 16px; right: 16px; } }   /* phones: scrolls away, not over the content */`;

  function addButton() {
    if (document.currentScript?.dataset.toggle === "off" || pageScript?.dataset.toggle === "off") { apply(theme); return; }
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
  addEventListener("pageshow", (e) => {   // back/forward cache: take the palette kept in this tab again
    if (!e.persisted) return;
    try { const p = sessionStorage.getItem("feranno-palette"); if (p in BG) { palette = p; theme = p === "light" ? "light" : "midnight"; } } catch {}
    apply(theme);
  });
  if (document.body) addButton();
  else document.addEventListener("DOMContentLoaded", addButton);
})();
