// ================================================================
// TRAIL: what the visitor has opened, in order, kept in this browser.
// The log [{ id, at }] feeds the mycelium tab's fold (js/views.js) and the
// world lines' "unopened" filter. The old unordered set ("worldlines-seen")
// is read once and kept as the start of the log, with no order or time.
// ================================================================

import { state } from "./state.js";
import { idOfItem } from "./views.js";

const LOG_KEY = "trail-log", OLD_KEY = "worldlines-seen";
const read = (key) => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };

export const log = (() => {
  const kept = read(LOG_KEY);
  if (Array.isArray(kept)) return kept;
  const old = (read(OLD_KEY) ?? []).map((id) => ({ id, at: 0 }));
  try { if (old.length) localStorage.setItem(LOG_KEY, JSON.stringify(old)); } catch {}
  return old;
})();
export const opened = new Set(log.map((e) => e.id));

addEventListener("thing-opened", (e) => {
  if (!state.current) return;
  const id = idOfItem(state.current.name, e.detail ?? {});
  log.push({ id, at: Date.now() });
  opened.add(id);
  try { localStorage.setItem(LOG_KEY, JSON.stringify(log)); } catch {}
  dispatchEvent(new Event("trail-changed"));
});
