// ================================================================
// VIEWS: the views as operations over the site's content.
// records() flattens every card (js/content.js) and every saved link
// (js/lists.js) into one list; the views of the look picker (js/looks.js)
// arrange it:
//   sections          one line per section (js/environment.js reads the cards)
//   tone              groupBy(records, "tone")   one fork per step in TONES; a card or link
//                     says `tone: "comedic" | "mixed" | "serious"`, and none has one until Feranno tags it
//   concentric arcs   orderBy(trunk cards, "date"), then rings(…)
// levelOf(record) puts a record on its level of the tree the look picker walks: leaf, trunk or root.
// No page, no storage: tests/views.test.mjs runs them on the real content.
// ================================================================

import { SECTIONS } from "./content.js";
import { LINKS, kindOf, lengthOf, dateOf } from "./lists.js";

export const KEYS = ["section", "tone"];
export const TONES = ["comedic", "mixed", "serious"];
export const idOfItem = (section, item) => section + "/" + (item.title ?? item.caption ?? "");

// "2026-11-26" | "2026-03" | "2010" | "2026" → 2026; anything else → null
const yearOf = (date) => { const y = Number(String(date ?? "").slice(0, 4)); return y >= 1000 ? y : null; };

// Every card and link as { id, section, title, kind, when, date, year, minutes, item | url }
export function records(sections = SECTIONS, links = LINKS) {
  const out = [];
  for (const s of sections) {
    const own = s.kinds?.[0]?.name ?? s.name;
    for (const item of s.items ?? []) {
      if (!item || typeof item !== "object" || !(item.title ?? item.caption)) continue;
      const date = item.sortDate ?? (/^\d{4}$/.test(item.tab ?? "") ? item.tab : null);
      const year = yearOf(date);
      out.push({
        id: idOfItem(s.name, item), section: s.name, title: item.title ?? item.caption,
        kind: item.kind ?? own, date, year, minutes: null, item, tone: TONES.includes(item.tone) ? item.tone : null,
        when: year ? (year >= 2026 ? "2026" : "past") : item.tab === "past" ? "past" : "undated",
      });
    }
  }
  for (const link of links) {
    const date = dateOf(link), year = yearOf(date), seconds = lengthOf(link);
    out.push({
      id: "lists/" + link.title, section: "lists", title: link.title, kind: kindOf(link), tone: TONES.includes(link.tone) ? link.tone : null,
      date, year, minutes: seconds ? seconds / 60 : null, url: link.url, by: link.by,
      when: year >= 2026 ? "2026" : "past",
    });
  }
  return out;
}

// The tree: what Feranno builds is the leaves, what Feranno consumes is the trunk (the
// curated books, anime, films and series cards) and the roots (the saved links).
// Branches are the sections that group the leaves, so a record is never one.
const TRUNK_KINDS = ["books", "anime", "film", "series"];
export const levelOf = (r) => !r.item ? "root" : TRUNK_KINDS.includes(r.kind) ? "trunk" : "leaf";
// most comedic first: comedic, mixed, serious, then what has no tone yet; ties keep their order
export const byTone = (recs) => [...recs].sort((a, b) => (a.tone ? TONES.indexOf(a.tone) : TONES.length) - (b.tone ? TONES.indexOf(b.tone) : TONES.length));
// The walk (js/walk.js) goes level by level through the plain index. Bottom up: leaves, trunk, roots.
// Top down is the trunk first, then the leaves (the branches are the leaves' section headings), as Feranno put it; the roots stay last on the page.
// The flip reorders the page itself (js/boring.js), so either way the walk goes down the page.
export const walkOrder = (topDown) => topDown ? ["trunk", "leaves", "roots"] : ["leaves", "trunk", "roots"];
export const stepFrom = (order, level, by) => order.includes(level) ? order[order.indexOf(level) + by] ?? null : null;
export const cardsOf = (recs) => recs.filter((r) => r.item);

// tone: [[group, records], …] in first-seen order; records with no value in the key are left out
export function groupBy(recs, key) {
  if (!KEYS.includes(key)) throw new Error("groupBy: unknown key " + key);
  const groups = new Map();
  for (const r of recs) if (r[key] != null) (groups.get(r[key]) ?? groups.set(r[key], []).get(r[key])).push(r);
  return [...groups];
}

// concentric arcs: the rings. date: newest first; minutes: shortest first. Records with no value come last.
export function orderBy(recs, by) {
  const value = by === "minutes" ? (r) => r.minutes : (r) => r.date;
  const sign = by === "minutes" ? 1 : -1;
  return recs.filter((r) => value(r) != null).sort((a, b) => sign * (value(a) < value(b) ? -1 : value(a) > value(b) ? 1 : 0))
    .concat(recs.filter((r) => value(r) == null));
}
// ring name by year (2015 on), else "earlier"; by minutes, five buckets
export const RING_FROM = 2015;
export const ringOf = (r, by) => by === "minutes"
  ? (r.minutes == null ? "none" : r.minutes <= 5 ? "≤5" : r.minutes <= 15 ? "≤15" : r.minutes <= 30 ? "≤30" : r.minutes <= 60 ? "≤60" : ">60")
  : r.year && r.year >= RING_FROM ? String(r.year) : "earlier";
export function rings(recs, by) {
  const order = by === "minutes" ? ["none", "≤5", "≤15", "≤30", "≤60", ">60"] : ["earlier", ...Array.from({ length: 2026 - RING_FROM + 1 }, (_, i) => String(RING_FROM + i))];
  const groups = new Map(order.map((n) => [n, []]));
  for (const r of recs) groups.get(ringOf(r, by)).push(r);
  return [...groups].filter(([, rs]) => rs.length);
}

// The saved links in five groups by what they are for (labels as the captain read them on the plan card; the
// counts come from the links). Every link has one kind (kindOf, js/lists.js), and each kind sits in one group.
export const GROUPS = [
  { id: "essays", label: "Anime and film essays", kinds: ["essays", "craft"] },
  { id: "music", label: "Music", kinds: ["music"] },
  { id: "clips", label: "Scenes and voice clips", kinds: ["scenes", "voices"] },
  { id: "life", label: "Life advice", kinds: ["life"] },
  { id: "learning", label: "Learning resources", kinds: ["learning"] },
];
// [[group, links oldest first], …]: the links without a date come last
export function groupsOf(recs) {
  const roots = recs.filter((r) => levelOf(r) === "root");
  return GROUPS.map((g) => [g, orderBy(roots.filter((r) => g.kinds.includes(r.kind)), "date").reverse().filter((r) => r.date != null).concat(roots.filter((r) => g.kinds.includes(r.kind) && r.date == null))]);
}
// where a date sits on the wall's years ruler: 0 at the start of YEAR_FROM, 1 at the end of YEAR_TO (a link with no year sits at the start)
export const YEAR_FROM = 2009, YEAR_TO = 2027;
export function yearPos(date) {
  const m = String(date ?? "").match(/^(\d{4})(?:-(\d\d))?/);
  if (!m) return 0;
  return Math.max(0, Math.min(1, (+m[1] + ((+m[2] || 7) - 1) / 12 - YEAR_FROM) / (YEAR_TO - YEAR_FROM)));
}

// Things I like has two views of the saved links (the toggle in its section, js/panel.js). "year": earlier, then 2015 to 2026,
// newest link first inside a year. "function": the five groups above. The wall's rings stay the five groups either way.
export const thingsView = { by: "function" };
export function thingsGroups(recs, by = thingsView.by) {
  if (by === "function") return groupsOf(recs);
  const roots = recs.filter((r) => levelOf(r) === "root");
  return rings(orderBy(roots, "date"), "date").map(([name, rs]) => [{ id: name, label: name }, rs]);
}
