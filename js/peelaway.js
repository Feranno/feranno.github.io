// ================================================================
// PEELAWAY (prototype): h unravels the circle ring by ring, outward, while the
// text lifts away line by line; h again brings both back. Chrome (logo, look
// picker) stays. Variant by address: ?peel=ripple | unspool | exhale
// ================================================================
import { REDUCED_MOTION } from "./config.js";

// shellStep: ms between shells (center → out); rate: how fast a shell fades (1/s);
// swell, twist: how far it grows and turns; text: ms the line wave takes, rise px, blur px, dur ms
const VARIANTS = {
  ripple:  { shellStep: 110, rate: 3.0, swell: 0.35, twist: 0,   ringRate: 2.5, text: { wave: 900,  rise: 14, blur: 0, dur: 520 } },
  unspool: { shellStep: 150, rate: 2.2, swell: 0.12, twist: 1.1, ringRate: 2.0, text: { wave: 1100, rise: 26, blur: 3, dur: 640 } },
  exhale:  { shellStep: 60,  rate: 1.5, swell: 0.55, twist: 0,   ringRate: 1.3, text: { wave: 1300, rise: 6,  blur: 7, dur: 900 } },
};

export function initPeelAway(scene) {
  const asked = new URLSearchParams(location.search).get("peel");
  const V = VARIANTS[asked] ?? VARIANTS.ripple;
  const main = document.querySelector("main");
  const html = document.documentElement;
  let peeled = false, timers = [], wrapped = [];

  const R = (ms) => (REDUCED_MOTION ? 0 : ms);
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));

  // ---- text → line units ----
  const SKIP = "script,style,svg,canvas";
  const wrapWords = () => {
    const vh = innerHeight;
    const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
    const nodes = [];
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      if (!n.nodeValue.trim() || n.parentElement.closest(SKIP) || n.parentElement.closest(".pw")) continue;
      const r = document.createRange(); r.selectNodeContents(n);
      const b = r.getBoundingClientRect();
      if (b.bottom < -50 || b.top > vh + 50 || !b.width) continue;
      nodes.push(n);
    }
    for (const n of nodes) {
      const frag = document.createDocumentFragment();
      for (const part of n.nodeValue.split(/(\s+)/)) {
        if (!part) continue;
        if (/^\s+$/.test(part)) { frag.append(part); continue; }
        const s = document.createElement("span"); s.className = "pw"; s.textContent = part; frag.append(s);
      }
      wrapped.push({ node: n, frag });
      n.replaceWith(frag);
    }
    return [...main.querySelectorAll(".pw")];
  };
  const unwrap = () => {
    for (const s of main.querySelectorAll("span.pw")) s.replaceWith(document.createTextNode(s.textContent));
    for (const el of main.querySelectorAll("*")) el.normalize?.();
    main.normalize();
    for (const m of main.querySelectorAll(".pw")) m.classList.remove("pw");   // media units
    for (const m of main.querySelectorAll("[data-pwi]")) m.removeAttribute("data-pwi");
    wrapped = [];
  };
  const units = () => {
    const words = wrapWords();
    const media = [...main.querySelectorAll("img,video,iframe")].filter((m) => { const b = m.getBoundingClientRect(); return b.bottom > -50 && b.top < innerHeight + 50; });
    media.forEach((m) => m.classList.add("pw"));
    const all = [...words, ...media].map((el) => ({ el, r: el.getBoundingClientRect() }));
    all.sort((a, b) => a.r.top - b.r.top || a.r.left - b.r.left);
    // cluster into lines
    let line = -1, top = -1e9;
    for (const u of all) { if (u.r.top - top > 7) { line++; top = u.r.top; } u.line = line; }
    return { all, lines: line + 1 };
  };

  function setText(on) {
    const t = V.text;
    if (on) {                                         // peeling: wrap, delay by line, flip class
      const { all, lines } = units();
      const step = REDUCED_MOTION ? 0 : Math.min(70, t.wave / Math.max(lines, 1));
      main.style.setProperty("--pw-dur", `${R(t.dur)}ms`);
      main.style.setProperty("--pw-rise", `${t.rise}px`);
      main.style.setProperty("--pw-blur", `${t.blur}px`);
      for (const u of all) u.el.style.transitionDelay = `${u.line * step}ms`;
      void main.offsetWidth;
      main.classList.add("peeled");
      main.inert = true;
      const total = R(t.dur) + lines * step;
      later(() => { if (peeled) { main.classList.add("peeled-done"); } }, total);
    } else {
      main.classList.remove("peeled-done");
      const { all, lines } = { all: [...main.querySelectorAll(".pw")].map((el) => ({ el, r: el.getBoundingClientRect() })), lines: 0 };
      let line = -1, top = -1e9;
      all.sort((a, b) => a.r.top - b.r.top || a.r.left - b.r.left);
      for (const u of all) { if (u.r.top - top > 7) { line++; top = u.r.top; } u.line = line; }
      const n = line + 1;
      const step = REDUCED_MOTION ? 0 : Math.min(70, t.wave / Math.max(n, 1));
      for (const u of all) u.el.style.transitionDelay = `${u.line * step}ms`;
      void main.offsetWidth;
      main.classList.remove("peeled");
      main.inert = false;
      later(() => { if (!peeled) { for (const u of all) u.el.style.transitionDelay = ""; unwrap(); } }, R(t.dur) + n * step + 60);
    }
  }

  // ---- circle: shells center → out (spheres are listed outermost first), then the orbit dots ----
  function setCircle(on) {
    const n = scene.layers().length;
    scene.tune({ hold: true, rate: REDUCED_MOTION ? 99 : V.rate, swell: V.swell, twist: V.twist });
    scene.ringsRate(REDUCED_MOTION ? 99 : V.ringRate);
    const order = [...Array(n).keys()].reverse();    // innermost first
    (on ? order : order.slice().reverse()).forEach((i, k) => later(() => (on ? scene.peel(i) : scene.peelBack(i)), R(k * V.shellStep)));
    // orbit dots: last out, first back
    if (on) later(() => scene.setRings(false), R(n * V.shellStep));
    else scene.setRings(true);
  }

  function toggle() {
    timers.forEach(clearTimeout); timers = [];
    peeled = !peeled;
    if (peeled) html.classList.add("peelaway");
    setCircle(peeled);
    setText(peeled);
    if (!peeled) later(() => { html.classList.remove("peelaway"); scene.tune({ hold: false }); }, 2500);
  }

  addEventListener("keydown", (e) => {
    if (e.key.toLowerCase() !== "h" || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || e.repeat || e.isComposing) return;
    const t = e.target;
    if (t.closest?.("input, textarea, select, [contenteditable]")) return;            // typing (⌘K's field included)
    if (document.querySelector("dialog[open]")) return;                               // ⌘K, a card or an enlarged image is open
    if (main.hidden || document.body.matches(".boring") || scene.wonder?.()) return;   // wall, plain index, clouds: not this prototype
    toggle();
  });
}
