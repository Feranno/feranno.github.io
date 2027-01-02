// Site nav: About, Projects, Books, Fiction and Thoughts, with their section colors.
// The section in view is lit by aria-current; a press jumps there like the names row does.
import { state } from "./state.js";
import { openSection, readingSections } from "./panel.js";

const NAV = [["about", "#a77ac4"], ["projects", "#e0605a"], ["books", "#e8a838"], ["anime", "#4fae7b"], ["thoughts", "#5b8fd9"]];

export function initSiteNav() {
  const nav = document.createElement("div");
  nav.className = "site-nav";
  nav.setAttribute("role", "navigation"); nav.setAttribute("aria-label", "Sections");
  const buttons = NAV.map(([name, color]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.style.setProperty("--dot", color);
    b.textContent = readingSections().find((s) => s.name === name).label;
    b.setAttribute("aria-label", b.textContent);   // phones draw this label in the text-only bottom bar
    b.addEventListener("click", () => openSection(readingSections().find((s) => s.name === name)));
    nav.append(b);
    return [name, b];
  });
  document.querySelector("header").append(nav);        // below the logo and the breadcrumb
  const main = document.querySelector("main");
  const clipReading = () => {
    const phone = matchMedia("(max-width: 640px)").matches && !document.body.classList.contains("boring");
    const cut = phone ? Math.max(0, main.getBoundingClientRect().bottom - nav.getBoundingClientRect().top) : 0;
    main.style.setProperty("--nav-clip", `${cut}px`);
  };
  addEventListener("scroll", clipReading, { passive: true });
  addEventListener("resize", clipReading);
  new ResizeObserver(clipReading).observe(main);
  addEventListener("boring-on", clipReading);
  addEventListener("boring-off", clipReading);
  clipReading();
  (function tick() {
    requestAnimationFrame(tick);
    const landing = document.body.matches(".sphere-landing, .cloud-landing");
    const sec = landing ? null : state.current;
    const label = sec ? (sec.label ?? sec.name) : "";
    const title = label ? `${label.toLowerCase()} / feranno liu` : "feranno liu";   // tab title: "blog / feranno liu", the landing "feranno liu"
    if (document.title !== title) document.title = title;
    for (const [name, b] of buttons) { if (!landing && state.current?.name === name) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); }
  })();
}
