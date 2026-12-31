// A project page opened inside the home page (beyond-tinygpu's project view,
// the fictional worlds card) wears the home page's palette from its first
// paint. Load it in <head> as a plain script, before <body>:
//   <script src="../../cache-tag.js"></script>
//   <script>cacheTag.script("../../js/embedded-palette.js");</script>
// It used to be copied in by the opener on the frame's load event, which
// comes after the page has painted: the page showed its own dark colors
// first, then switched. Opened on its own, the page keeps its own colors.
(() => {
  let host = null;
  try {
    const frame = window.frameElement;
    if (frame && (frame.closest(".project-page-dialog") || frame.classList.contains("detail-embed"))) host = parent.document.documentElement;
  } catch {}
  if (!host) return;
  const root = document.documentElement, theme = parent.getComputedStyle(host);
  for (const name of ["--text", "--soft", "--muted", "--accent", "--line"]) root.style.setProperty(name, theme.getPropertyValue(name));
  if (host.dataset.theme === "light") root.dataset.theme = "light";
  root.classList.add("embedded-project");
})();
