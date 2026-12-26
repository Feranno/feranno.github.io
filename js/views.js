// ================================================================
// VIEWS: the shapes as operations over the site's content.
// records() flattens every card (js/content.js) and every saved link
// (js/lists.js) into one list; each shape of the look picker (js/looks.js)
// owns one pure function over it and returns a new view:
//   trunk and forks   groupBy(records, key)       key: section, when, kind
//   world lines       unopened(records, opened)   what you haven't opened; pick one
//   concentric arcs   orderBy(records, by)        by: date, minutes; fitBudget(…)
//   one thought       join(item, records)         what else names it
//   mycelium          fold(log)                   the trail of what you opened
// No page, no storage: tests/views.test.mjs runs them on the real content.
// ================================================================

import { SECTIONS } from "./content.js";
import { LINKS, kindOf, lengthOf, dateOf } from "./lists.js";

export const KEYS = ["section", "when", "kind"];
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
        kind: item.kind ?? own, date, year, minutes: null, item,
        when: year ? (year >= 2026 ? "2026" : "past") : item.tab === "past" ? "past" : "undated",
      });
    }
  }
  for (const link of links) {
    const date = dateOf(link), year = yearOf(date), seconds = lengthOf(link);
    out.push({
      id: "lists/" + link.title, section: "lists", title: link.title, kind: kindOf(link),
      date, year, minutes: seconds ? seconds / 60 : null, url: link.url, by: link.by,
      when: year >= 2026 ? "2026" : "past",
    });
  }
  return out;
}
export const cardsOf = (recs) => recs.filter((r) => r.item);

// trunk and forks: [[group, records], …] in first-seen order (when: past before 2026)
export function groupBy(recs, key) {
  if (!KEYS.includes(key)) throw new Error("groupBy: unknown key " + key);
  const groups = new Map();
  for (const r of recs) (groups.get(r[key]) ?? groups.set(r[key], []).get(r[key])).push(r);
  const order = (g) => key === "when" ? ["past", "2026", "undated"].indexOf(g[0]) : 0;
  return [...groups].sort((a, b) => order(a) - order(b));
}

// world lines: cards you haven't opened, then a pick among them (rand: 0 to 1)
export const unopened = (recs, opened) => cardsOf(recs).filter((r) => !opened.has(r.id));
export const pick = (recs, rand = Math.random()) => recs.length ? recs[Math.min(recs.length - 1, Math.floor(rand * recs.length))] : null;

// concentric arcs: the rings, then what fits a time budget.
// date: newest first; minutes: shortest first. Records with no value come last.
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
// the first records, in the order given, whose minutes add up to at most `budget`
export function fitBudget(ordered, budget) {
  let left = budget; const out = [];
  for (const r of ordered) if (r.minutes && r.minutes <= left) { out.push(r); left -= r.minutes; }
  return out;
}

// one thought: records (not the item) that name it. A card can say `about: [title or url, …]`
const norm = (s) => String(s).toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
export function join(root, recs) {
  const name = norm(root.title);
  const about = (root.item?.about ?? []).map(norm);
  return recs.filter((r) => r !== root && r.id !== root.id && (
    (r.url || r.item) && (name.length > 2 && (" " + norm(r.title) + " ").includes(" " + name + " ") ||
      about.some((a) => a === norm(r.title) || (r.url && a === norm(r.url))))));
}
// cards that join anything, for the root picker
export const joined = (recs) => cardsOf(recs).filter((r) => join(r, recs).length);

// mycelium: the log [{ id, at }] folded into edges between neighbours; weight = times that pair came up
export function fold(log) {
  const edges = new Map(), seen = new Map();
  log.forEach((e, i) => {
    seen.set(e.id, (seen.get(e.id) ?? 0) + 1);
    const prev = log[i - 1];
    if (!prev || prev.id === e.id) return;
    const key = [prev.id, e.id].sort().join("\n");
    edges.set(key, (edges.get(key) ?? 0) + 1);
  });
  return { nodes: [...seen].map(([id, count]) => ({ id, count })),
    edges: [...edges].map(([k, weight]) => ({ a: k.split("\n")[0], b: k.split("\n")[1], weight })) };
}
