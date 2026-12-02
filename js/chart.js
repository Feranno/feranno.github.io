// ================================================================
// CHART: the background as a sea chart of your visit (the "chart" setting
// of the grid dial, js/grid.js; drawn by js/environment.js).
//
// Each section is an island around the spheres. Until you've been there it's
// only a soft patch of fog. Land on it (open the section) and its coast is
// inked in; the more of it you take in, the more contour rings it has:
//   sighted   a card or photo that stays on screen for a moment while you read
//   opened    a card you open, or a photo you enlarge (counts twice)
// so reading through a section charts it without opening everything.
// Your route this visit draws itself as a line between islands; earlier
// visits stay on the chart, fainter (all kept in this browser).
//
// Rewards (the words are yours, in js/content.js, CHART):
//   an island's note   drifts out beside it once it's half charted
//   the hidden island  rises at the top of the sea once every island is
//                      landed on and enough is charted; pressing it opens
//                      what's there
// While it shows, the orbit rings draw in and wonder's particles fold back
// into spheres, so the islands and routes are the only marks on the sea.
// Bottom-right: how much of the site you've charted, and a compass (the FL
// mark) whose marker points to where to go next. Press it to sail there.
// ?chart=reveal raises the hidden island at once, to see it.
// Styles: css/style.css, "Environments".
// ================================================================

import { sectionColor } from "./theme.js";
import { SECTIONS, CHART } from "./content.js";
import { openSection, openItem, tileItem } from "./panel.js";
import { state } from "./state.js";

const LOG_KEY = "chart-log";
const SIGHT_MS = 1500;                            // on screen this long = sighted
const NOTE_AT = CHART.noteAt ?? 0.5;              // an island's share charted before its note comes out
const TREASURE_AT = CHART.treasureAt ?? 0.45;     // the site's share charted (every island landed) before the hidden island rises
const REVEAL = new URLSearchParams(location.search).get("chart") === "reveal";

function readLog() {
  try {
    const l = JSON.parse(localStorage.getItem(LOG_KEY));
    if (l?.islands) {
      for (const k in l.things) if (l.things[k] > 2) l.things[k] = 2;   // the first version kept times
      return { treasure: 0, notes: {}, ...l };
    }
  } catch {}
  return { islands: {}, things: {}, voyages: [], notes: {}, treasure: 0 };
}
const writeLog = (log) => { try { localStorage.setItem(LOG_KEY, JSON.stringify(log)); } catch {} };
const idOf = (section, item) => section.name + "/" + (item?.title ?? item?.caption ?? item?.image ?? "");

// a seeded random per island, so each keeps its coastline from visit to visit
const seeded = (str) => {
  let h = 2166136261;
  for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296;
};

export function chart(env) {
  const { ctx, scene } = env;
  // a quiet sea: the spheres stay, the orbit rings draw in, and wonder's
  // particles fold back into spheres (pressing "wonder" still brings them out)
  scene?.holdRings?.(true);
  if (scene?.wonder?.()) document.querySelector(".motto-hint")?.click();
  const log = readLog();
  const route = [];                                // this visit's landings
  const legs = [];                                 // this visit's route, each leg drawing itself from when it began
  const past = log.voyages.slice(-6);
  log.voyages.push(route);
  if (log.voyages.length > 12) log.voyages.splice(0, log.voyages.length - 12);
  let t = 0;

  const island = (section, k, angleDeg) => {
    const r = seeded(section ? section.name : "hidden");
    return {
      section,
      angle: (angleDeg + (r() - 0.5) * 14) * Math.PI / 180,
      reach: 0.9 + r() * 0.14,
      shape: [r() * 6.3, r() * 6.3, r() * 6.3, 0.12 + r() * 0.1, 0.06 + r() * 0.07, 0.03 + r() * 0.05],
      size: section ? 22 + Math.min(14, section.items.length * 0.6) : 26,
      x: 0, y: 0, hover: 0, land: 0, inked: 0, noteShown: -1,
    };
  };
  // two arcs of three, right and left of the spheres, clear of the corners' words
  const islands = SECTIONS.map((s, k) => island(s, k, [-42, 0, 42, 138, 180, 222][k % 6]));
  const hidden = island(null, 0, -90);
  hidden.rise = log.treasure || REVEAL ? 1 : 0;

  function place() {
    const cx = env.W / 2, cy = env.H / 2;
    const rx = Math.max(env.W * 0.4, Math.min(env.W / 2 - 60, env.H * 0.5)), ry = env.H * 0.42;
    for (const is of islands) { is.x = cx + Math.cos(is.angle) * rx * is.reach; is.y = cy + Math.sin(is.angle) * ry * is.reach; }
    hidden.x = cx; hidden.y = Math.max(52, env.H * 0.075);
  }
  place();

  // ---- how much is charted: landing counts 1, each thing ½ sighted or 1 opened
  const worth = (is) => 1 + is.section.items.length;
  const gotIn = (is) => {
    if (!log.islands[is.section.name]) return 0;
    let n = 1;
    const prefix = is.section.name + "/";
    for (const id in log.things) if (id.startsWith(prefix)) n += log.things[id] / 2;
    return Math.min(n, worth(is));
  };
  const shareOf = (is) => gotIn(is) / worth(is);
  const overall = () => islands.reduce((n, is) => n + gotIn(is), 0) / islands.reduce((n, is) => n + worth(is), 0);
  const ringsOf = (is) => (log.islands[is.section.name] ? 1 + Math.round(shareOf(is) * 4) : 0);

  // ---- the counter and the compass, bottom-right
  const dial = document.createElement("button");
  dial.type = "button";
  dial.className = "env-readout chart-dial";
  dial.innerHTML = `<svg class="chart-compass" viewBox="-15 -15 30 30" aria-hidden="true">
      <circle r="12.5"/>
      <g class="chart-mark" transform="scale(0.15) translate(-48 -25)"><path d="M6 42V8H13"/><path d="M18 8V42H90"/><path d="M6 20H30"/></g>
      <path class="chart-marker" d="M0 -14.5 L2.2 -10.5 L-2.2 -10.5Z"/>
    </svg><span class="chart-count"></span>`;
  const count = dial.querySelector(".chart-count");
  const marker = dial.querySelector(".chart-marker");
  document.body.append(dial);
  let shown = "", rolling = 0, target = null, bearing = 0;
  const pct = () => (overall() * 100).toFixed(1);

  function nextPlace() {
    if (hidden.rise > 0.5 && !log.treasure) return hidden;            // the treasure, once it's up
    const here = islands.find((is) => is.section === (state.current ?? null)) ??
      islands.find((is) => is.section.name === route.at(-1));
    const from = here ?? { x: env.W / 2, y: env.H / 2 };
    const fog = islands.filter((is) => !log.islands[is.section.name]);
    if (fog.length) return fog.sort((a, b) => Math.hypot(a.x - from.x, a.y - from.y) - Math.hypot(b.x - from.x, b.y - from.y))[0];
    // everywhere landed: the island with the most still to take in
    const left = islands.filter((is) => is !== here && shareOf(is) < 1).sort((a, b) => shareOf(a) - shareOf(b));
    return left[0] ?? null;
  }
  const sail = (is) => (is === hidden ? openTreasure() : openSection(is.section));
  dial.addEventListener("click", () => { if (target) sail(target); });

  function openTreasure() {
    if (!log.treasure) { log.treasure = Date.now(); writeLog(log); }
    hidden.land = 1;
    openItem({ title: CHART.treasure?.title ?? "", note: CHART.treasure?.note ?? "" });
  }

  // ---- landing, sighting, opening
  function land(section) {
    if (!section) return;
    if (!log.islands[section.name]) log.islands[section.name] = Date.now();
    const from = route.at(-1);
    if (from !== section.name) {
      if (from) legs.push({ a: from, b: section.name, t0: t });
      route.push(section.name);
    }
    const is = islands.find((i) => i.section === section);
    if (is) is.land = 1;
    writeLog(log);
  }
  function take(section, item, weight) {
    if (!section || !item) return;
    const id = idOf(section, item);
    if ((log.things[id] ?? 0) >= weight) return;
    log.things[id] = weight;
    writeLog(log);
  }
  const onSection = (e) => land(e.detail);
  const onThing = (e) => take(state.current, e.detail, 2);
  addEventListener("section-opened", onSection);
  addEventListener("thing-opened", onThing);
  if (state.current) land(state.current);

  // sighted: a card or photo at least 60% on screen for SIGHT_MS
  const watching = new Map();                      // element → since when
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.intersectionRatio >= 0.6) { if (!watching.has(e.target)) watching.set(e.target, performance.now()); }
      else watching.delete(e.target);
    }
  }, { threshold: [0, 0.6, 1] });
  const cards = document.querySelector("#cards");
  // (cards sit inside column wrappers, so look for them anywhere under #cards)
  const watchTiles = () => { io.disconnect(); watching.clear(); for (const el of cards?.querySelectorAll(".card, .photo") ?? []) io.observe(el); };
  const mo = new MutationObserver(watchTiles);
  if (cards) { mo.observe(cards, { childList: true, subtree: true }); watchTiles(); }

  // ---- shapes
  const coast = (is, a, k) => {
    const [p1, p2, p3, a2, a3, a5] = is.shape;
    const s = 1 - k * 0.19 + 0.02 * Math.sin(t * 0.45 + k * 1.3);
    return is.size * s * (1 + a2 * Math.sin(2 * a + p1) + a3 * Math.sin(3 * a + p2) + a5 * Math.sin(5 * a + p3 + t * 0.04));
  };
  // ring k of an island, drawn to `part` of the way round (0..1), from its own starting angle
  function ring(is, k, part, scale = 1) {
    const steps = Math.max(2, Math.round(80 * part)), from = is.shape[0];
    ctx.beginPath();
    for (let s = 0; s <= steps; s++) {
      const th = from + (s / 80) * Math.PI * 2, r = coast(is, th, k) * scale;
      const x = is.x + Math.cos(th) * r, y = is.y + Math.sin(th) * r;
      s ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.stroke();
  }
  const at = (name) => islands.find((is) => is.section.name === name);
  // a leg of a route, bowed out away from the spheres, drawn to `part`
  function leg(a, b, bend, part = 1) {
    const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, cx = env.W / 2, cy = env.H / 2;
    const out = Math.hypot(mx - cx, my - cy) || 1;
    const qx = mx + (mx - cx) / out * bend, qy = my + (my - cy) / out * bend;
    const steps = Math.max(1, Math.round(40 * part));
    ctx.moveTo(a.x, a.y);
    for (let s = 1; s <= steps; s++) {
      const u = s / 40, v = 1 - u;
      ctx.lineTo(v * v * a.x + 2 * v * u * qx + u * u * b.x, v * v * a.y + 2 * v * u * qy + u * u * b.y);
    }
  }
  const wrap = (text, width) => {
    const words = text.split(/\s+/), lines = [];
    let line = "";
    for (const w of words) {
      const next = line ? line + " " + w : w;
      if (ctx.measureText(next).width > width && line) { lines.push(line); line = w; } else line = next;
    }
    if (line) lines.push(line);
    return lines;
  };

  // ---- pointing and pressing
  const hit = (x, y) => {
    if (hidden.rise > 0.5 && Math.hypot(x - hidden.x, y - hidden.y) < hidden.size * 1.4 + 6) return () => sail(hidden);
    for (const is of islands) if (Math.hypot(x - is.x, y - is.y) < is.size * 1.35 + 6) return () => sail(is);
    return null;
  };
  let over = null;
  const overWhich = (x, y) => (hidden.rise > 0.5 && Math.hypot(x - hidden.x, y - hidden.y) < hidden.size * 1.4 + 6)
    ? hidden : islands.find((is) => Math.hypot(x - is.x, y - is.y) < is.size * 1.35 + 6) ?? null;
  const onMove = (e) => {
    const onUI = e.target.closest?.("header, nav, main, dialog, button, a, .palette-menu");
    over = onUI ? null : overWhich(e.clientX, e.clientY);
    document.documentElement.classList.toggle("over-island", !!over && !state.hovered);
  };
  addEventListener("pointermove", onMove);

  let fade = 1;
  return {
    hit,
    resize: place,
    end() {
      scene?.holdRings?.(false);
      dial.remove();
      io.disconnect(); mo.disconnect();
      removeEventListener("section-opened", onSection);
      removeEventListener("thing-opened", onThing);
      removeEventListener("pointermove", onMove);
      document.documentElement.classList.remove("over-island");
      if (!route.length) log.voyages.splice(log.voyages.indexOf(route), 1);
      writeLog(log);
    },
    step(dt) {
      t += dt;
      fade += ((env.sectionOpen() ? 0.22 : 1) - fade) * (1 - Math.exp(-3 * dt));

      // what's been on screen long enough
      if (state.current && !document.querySelector("dialog[open]")) {
        const now = performance.now();
        for (const [el, since] of watching) {
          if (now - since < SIGHT_MS) continue;
          take(state.current, tileItem.get(el), 1);
          watching.delete(el);
        }
      }

      for (const is of [...islands, hidden]) {
        is.hover += ((over === is ? 1 : 0) - is.hover) * (1 - Math.exp(-8 * dt));
        is.land = Math.max(0, is.land - dt / 1.8);
      }
      // ink follows what's charted, a ring and a half a second
      for (const is of islands) {
        const want = ringsOf(is);
        is.inked += Math.sign(want - is.inked) * Math.min(Math.abs(want - is.inked), dt * 1.5);
        // its note comes out at NOTE_AT, once
        if (shareOf(is) >= NOTE_AT && CHART.notes?.[is.section.name]) {
          if (!log.notes[is.section.name]) { log.notes[is.section.name] = Date.now(); is.noteShown = t; writeLog(log); }
        }
      }
      // the hidden island rises once every island is landed and enough is charted
      const ready = REVEAL || log.treasure || (islands.every((is) => log.islands[is.section.name]) && overall() >= TREASURE_AT);
      if (ready && hidden.rise === 0) hidden.riseFrom = t;
      if (ready) hidden.rise = Math.min(1, hidden.rise + dt / 3);

      // the counter rolls its digits when the number changes
      const p = pct();
      if (p !== shown) { shown = p; rolling = 0.5; }
      if (rolling > 0) {
        rolling -= dt;
        count.textContent = `${rolling > 0 ? p.replace(/\d/g, () => Math.floor(Math.random() * 10)) : p}% charted`;
      }
      // the compass marker turns toward where to go next
      const next = nextPlace();
      if (next !== target) {
        target = next;
        const name = target === hidden ? "somewhere new" : target?.section.label ?? target?.section.name;
        dial.title = target ? `Sail to ${name}` : "Everything charted";
        dial.setAttribute("aria-label", `${p}% charted. ${dial.title}.`);
        dial.classList.toggle("done", !target);
        dial.classList.toggle("treasure", target === hidden);
      }
      if (target) {
        const r = dial.querySelector("svg").getBoundingClientRect();
        let want = Math.atan2(target.y - (r.top + r.height / 2), target.x - (r.left + r.width / 2)) + Math.PI / 2;
        want = bearing + ((((want - bearing) % (Math.PI * 2)) + Math.PI * 3) % (Math.PI * 2) - Math.PI);   // the short way round
        bearing += (want - bearing) * (1 - Math.exp(-5 * dt));
        marker.setAttribute("transform", `rotate(${bearing * 180 / Math.PI})`);
      }
    },
    draw() {
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // earlier visits: hairlines, faint and still
      ctx.lineWidth = 0.8;
      past.forEach((voyage, v) => {
        ctx.strokeStyle = env.ink((0.05 + 0.04 * (v + 1) / past.length) * fade);
        ctx.beginPath();
        for (let k = 1; k < voyage.length; k++) { const a = at(voyage[k - 1]), b = at(voyage[k]); if (a && b) leg(a, b, 70 + 16 * v); }
        ctx.stroke();
      });
      // this visit: each leg inks itself from where you left to where you landed
      ctx.lineWidth = 1;
      ctx.strokeStyle = env.ink(0.42 * fade);
      ctx.beginPath();
      for (const l of legs) { const a = at(l.a), b = at(l.b); if (a && b) leg(a, b, 44, Math.min(1, (t - l.t0) / 1.4)); }
      ctx.stroke();

      ctx.textAlign = "center";
      for (const is of islands) {
        const here = state.current === is.section;
        const a = here ? 1 : fade;
        const seen = !!log.islands[is.section.name];
        const hex = sectionColor(is.section, SECTIONS);
        const lift = 1 + 0.06 * is.hover;
        if (!seen || is.inked < 1) {
          // fog: a soft patch, nothing drawn
          const g = ctx.createRadialGradient(is.x, is.y, 0, is.x, is.y, is.size * 1.7);
          const f = (0.07 + 0.08 * is.hover) * a * (1 - Math.min(1, is.inked));
          g.addColorStop(0, env.ink(f)); g.addColorStop(1, env.ink(0));
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.arc(is.x, is.y, is.size * 1.7, 0, Math.PI * 2); ctx.fill();
        }
        // contour rings, each inked round in turn
        for (let k = 0; k < Math.ceil(is.inked); k++) {
          const part = Math.min(1, is.inked - k);
          ctx.strokeStyle = env.rgba(hex, (0.6 - k * 0.08 + 0.3 * is.hover + 0.35 * is.land) * a);
          ctx.lineWidth = k === 0 ? 1.1 : 0.8;
          ring(is, k, part, lift);
        }
        // a ring spreading from a fresh landing
        if (is.land > 0) {
          ctx.strokeStyle = env.rgba(hex, 0.35 * is.land);
          ctx.lineWidth = 0.8;
          ctx.beginPath(); ctx.arc(is.x, is.y, is.size * (1.25 + (1 - is.land) * 1.2), 0, Math.PI * 2); ctx.stroke();
        }
        // its name in atlas italics, and its depth (how much is there) under it
        const nameA = (seen ? 0.55 : 0.12) + 0.45 * is.hover;
        const y0 = is.y + is.size * 1.3 + 18;
        ctx.font = "italic 14px Spectral, Times, serif";
        ctx.fillStyle = env.ink(nameA * a);
        ctx.fillText(seen || is.hover > 0.05 ? (is.section.label ?? is.section.name).toLowerCase() : "", is.x, y0);
        if (is.section.items.length) {
          ctx.font = "10px Inter, system-ui, sans-serif";
          ctx.fillStyle = env.ink((0.12 + 0.35 * is.hover) * a);
          ctx.fillText(String(is.section.items.length), is.x, y0 + 14);
        }
        // its note: drifts out when it's earned, then shows when you point at it
        const note = CHART.notes?.[is.section.name];
        if (note && log.notes[is.section.name]) {
          const fresh = is.noteShown >= 0 ? Math.max(0, 1 - (t - is.noteShown) / 7) : 0;
          const rise = is.noteShown >= 0 ? Math.min(1, (t - is.noteShown) / 1.2) : 1;
          const na = Math.max(fresh, is.hover) * a;
          if (na > 0.01) {
            // the title in italics, then its line in plain text, a little fainter
            const { title, text } = typeof note === "string" ? { title: note } : note;
            const drift = (1 - rise) * 10;
            let y = y0 + 36 + drift;
            ctx.font = "italic 14px Spectral, Times, serif";
            ctx.fillStyle = env.ink(0.85 * na);
            for (const line of wrap(title ?? "", 220)) { ctx.fillText(line, is.x, y); y += 18; }
            if (text) {
              y += 4;
              ctx.font = "12px Spectral, Times, serif";
              ctx.fillStyle = env.ink(0.55 * na);
              for (const line of wrap(text, 220)) { ctx.fillText(line, is.x, y); y += 16; }
            }
          }
        }
      }

      // the hidden island
      if (hidden.rise > 0) {
        const ease = 1 - (1 - hidden.rise) ** 3;
        const a = (env.sectionOpen() ? 0.35 : 1) * ease;
        const glow = ctx.createRadialGradient(hidden.x, hidden.y, 0, hidden.x, hidden.y, hidden.size * 2.4);
        glow.addColorStop(0, env.ink(0.1 * a * (0.7 + 0.3 * Math.sin(t * 1.3))));
        glow.addColorStop(1, env.ink(0));
        ctx.fillStyle = glow;
        ctx.beginPath(); ctx.arc(hidden.x, hidden.y, hidden.size * 2.4, 0, Math.PI * 2); ctx.fill();
        const rings = 5 * hidden.rise;
        for (let k = 0; k < Math.ceil(rings); k++) {
          ctx.strokeStyle = env.ink((0.75 - k * 0.1 + 0.2 * hidden.hover) * a);
          ctx.lineWidth = k === 0 ? 1.1 : 0.8;
          ring(hidden, k, Math.min(1, rings - k), (1 + 0.06 * hidden.hover) * (0.6 + 0.4 * ease));
        }
        if (hidden.land > 0) {
          ctx.strokeStyle = env.ink(0.4 * hidden.land);
          ctx.beginPath(); ctx.arc(hidden.x, hidden.y, hidden.size * (1.3 + (1 - hidden.land) * 1.4), 0, Math.PI * 2); ctx.stroke();
        }
        ctx.font = "italic 14px Spectral, Times, serif";
        ctx.fillStyle = env.ink((0.35 + 0.5 * hidden.hover) * a);
        ctx.fillText(log.treasure ? (CHART.treasure?.name ?? "") : "?", hidden.x, hidden.y + hidden.size * 1.3 + 18);
      }
    },
  };
}
