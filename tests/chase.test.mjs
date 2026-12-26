// Run: node tests/chase.test.mjs   (the chase of js/chase.js on the real content: one fork per section)
import assert from "node:assert/strict";
import * as C from "../js/chase.js";
import { SECTIONS } from "../js/content.js";
import { records, cardsOf } from "../js/views.js";

// The forks as the sections view builds them (js/environment.js bySection): one per section, in order
const cards = cardsOf(records());
const forks = SECTIONS.map((s) => ({ ids: cards.filter((r) => r.section === s.name).map((r) => r.id) }));
const G = C.geometry(forks);
assert.equal(G.K, SECTIONS.length);
assert.equal(G.lights.length, cards.length, "one light per card");

const [WALK, STEP, ROPE, LADDER, HOOK] = ["walk", "step", "rope", "ladder", "hook"].map((k) => C.KINDS.indexOf(k));
const HOURS6 = 6 * 3600;

// Step a world for seconds at dt, calling look(before, after) with copies of
// the lights and figures either side of every step
function watch(G, w, seconds, dt, look) {
  const copy = () => structuredClone({ lights: w.lights, keeper: w.keeper, maw: w.maw, tools: w.tools, stats: w.stats });
  let before = copy();
  for (let i = 0, n = Math.floor(seconds / dt); i < n; i++) {
    C.step(G, w, dt);
    const after = copy();
    look(before, after);
    before = after;
  }
}

// ---- crossings. Captain: "it can get a rope, or bring a ladder, but it cannot
// fly"; "the bad guy is a bit stronger and equipped". Approved reach: her rope
// only goes down, her ladder spans 100 px either way, his hook 150 px either
// way. 14 px is the trunk: forks closer than that are drawn as one line, and a
// figure steps across. (No two of the six forks are 170 px apart, so the
// rope's reach never binds, and she never needs a second rope or ladder at once.)
const offered = { keeper: C.ways(G, "keeper"), maw: C.ways(G, "maw") };
const key = (e) => [e.a, e.b, e.type].join();
{
  const { keeper, maw } = offered, gearless = (e) => e.type === WALK || e.type === STEP;
  for (const e of [...keeper, ...maw]) if (gearless(e)) assert.ok(e.d < 14, `a way of ${e.d.toFixed(1)} px without gear`);
  assert.ok(keeper.every((e) => e.type !== HOOK) && maw.every((e) => e.type !== ROPE && e.type !== LADDER), "she has no hook; he has no rope or ladder");
  assert.ok(keeper.filter((e) => e.type === ROPE).every((e) => G.nodes[e.b].y > G.nodes[e.a].y), "her rope only goes down");
  const reach = (list, type, most) => {
    const have = new Set(list.filter((e) => e.type === type).map(key));
    assert.ok(list.filter((e) => e.type === type).every((e) => e.d <= most), `a ${C.KINDS[type]} beyond ${most} px`);
    // both ways across every gap within reach, and none beyond it; some gaps are beyond it
    for (const g of G.gaps) for (const [a, b] of [[g.a, g.b], [g.b, g.a]]) assert.equal(have.has([a, b, type].join()), g.d <= most);
    assert.ok(G.gaps.some((g) => g.d > most), `some forks are more than ${most} px apart`);
  };
  reach(keeper, LADDER, 100);
  reach(maw, HOOK, 150);
}
{
  const w = C.make(G, 733), used = { keeper: new Set(), maw: new Set() }, can = { keeper: new Set(offered.keeper.map(key)), maw: new Set(offered.maw.map(key)) };
  watch(G, w, HOURS6, C.AWAY_STEP, (_, now) => {
    for (const who of ["keeper", "maw"]) {
      const a = now[who], e = a.st === "walk" && a.began ? a.path[a.pi] : null;
      if (!e) continue;
      used[who].add(e.type);
      assert.ok(can[who].has(key(e)), `${who} took a way not offered`);
    }
  });
  assert.ok(used.keeper.has(ROPE) && used.keeper.has(LADDER), "she used both her rope and her ladder");
  assert.ok(used.maw.has(HOOK), "he used his hook");
  console.log("crossings ok", w.stats);
}

// ---- lights. Captain: "one that steals the light, and one that puts it back";
// "it examines it for a while then puts it back"; "examining it and growing it,
// and finding the best version of it". Approved: at most 10% of lights dark at
// once (the captain's pick, so that growth shows), a relit light comes back one
// level lower, a studied one goes back one level higher, 3 is the best, and a
// catch returns a held light unchanged. The captain's ceiling, then the lowest
// one offered (5%), where lights at their best are common enough that lifting
// one would show.
for (const dark of [C.SETTINGS.dark, 5]) {
  const Gd = C.geometry(forks, { ...C.SETTINGS, dark }), w = C.make(Gd, 99);
  const ceiling = Math.floor(cards.length * dark / 100);
  const seen = { up: 0, down: 0, best: 0, catchHolding: 0 };
  let looking = 0;
  watch(Gd, w, HOURS6, C.AWAY_STEP, (was, now) => {
    assert.ok(now.lights.filter((l) => l.state === "eaten").length <= ceiling, `more than ${ceiling} lights dark`);
    // a catch that interrupts her (she did not finish relighting or putting back in the same step)
    const caught = now.stats.caught > was.stats.caught && now.stats.relit === was.stats.relit && now.stats.grown === was.stats.grown;
    now.lights.forEach((l, i) => {
      const p = was.lights[i];
      assert.ok([0, 1, 2, 3].includes(l.level), `level ${l.level}`);
      if (l.state === "eaten" && p.state === "lit") assert.equal(was.maw.st, "eat", "only he puts a light out");
      if (l.state === "lit" && p.state === "eaten") { assert.equal(was.keeper.st, "relight"); assert.equal(l.level, Math.max(0, p.level - 1)); seen.down++; }
      if (l.level > p.level) { assert.equal(l.level, p.level + 1); assert.equal(was.keeper.st, "put"); assert.equal(was.keeper.hold, i); seen.up++; }
      if (l.level === 3 && p.level < 3) seen.best++;
      if (caught && was.keeper.hold === i) { assert.deepEqual([l.level, l.state, l.held], [p.level, p.state, false], "a catch puts her light back as it was"); seen.catchHolding++; }
    });
    if (now.keeper.st === "lift" && was.keeper.st !== "lift") assert.ok(now.lights[now.keeper.hold].level < 3, "she never lifts a light at its best");
    if (now.keeper.st === "look") looking += C.AWAY_STEP;
    else if (was.keeper.st === "look") {
      if (now.keeper.st === "put") assert.ok(Math.abs(looking - C.SETTINGS.examine) <= C.AWAY_STEP, `studied ${looking} s`);
      looking = 0;
    }
  });
  assert.ok(seen.up && seen.down, "lights grew and were relit");
  assert.ok(seen.catchHolding, "he caught her holding a light");
  assert.ok(seen.best, "a light reached its best");
  console.log("lights ok at", dark + "%", seen, w.stats);
}

// ---- saving. Approved: one world per browser, saved and replayed on return.
// A world restored from its checkpoint goes on exactly as the one that never stopped.
{
  const a = C.make(G, 1);
  C.run(G, a, 1800, C.AWAY_STEP);
  const b = C.restore(G, JSON.parse(JSON.stringify(C.save(G, a, 0))));
  C.run(G, a, 1800, C.AWAY_STEP);
  C.run(G, b, 1800, C.AWAY_STEP);
  assert.deepEqual(C.save(G, b, 0), C.save(G, a, 0));
  console.log("replay ok at", a.time, "s");
}

// Approved: lights come back by card id; a removed card's growth never moves to
// another card, and a new card starts lit at level 0. The figures start again
// when the cards change.
{
  const w = C.make(G, 5);
  C.run(G, w, 1800, C.AWAY_STEP);
  const saved = JSON.parse(JSON.stringify(C.save(G, w, 0)));
  const stateOf = (l) => JSON.stringify([l.level, l.state]);
  // remove the first card whose light differs from the next one's, so a shift would show
  const differs = (ids) => ids.findIndex((id, i) => i + 1 < ids.length && JSON.stringify(saved.lights[id].slice(0, 2)) !== JSON.stringify(saved.lights[ids[i + 1]].slice(0, 2)));
  const k = forks.findIndex((f) => differs(f.ids) >= 0), at = k >= 0 ? differs(forks[k].ids) : -1;
  assert.ok(at >= 0, "lights differ after half an hour");
  const removed = forks[k].ids[at];
  const changed = forks.map((f, i) => ({ ids: i === k ? [...f.ids.filter((id) => id !== removed), "new/card"] : f.ids }));
  const G2 = C.geometry(changed), w2 = C.restore(G2, saved);
  G2.lights.forEach((l, i) => {
    if (l.id === "new/card") assert.equal(stateOf(w2.lights[i]), JSON.stringify([0, "lit"]));
    else assert.equal(stateOf(w2.lights[i]), JSON.stringify(saved.lights[l.id].slice(0, 2)), l.id);
  });
  assert.ok(!G2.lights.some((l) => l.id === removed));
  assert.deepEqual([w2.keeper.node, w2.maw.node, w2.tools], [G2.home, G2.mawHome, []], "figures start again");
  assert.equal(C.restore(G, { v: C.VERSION + 1, time: 1, wall: 0 }), null, "another version's checkpoint is not ours");
  console.log("restore by id ok");
}
console.log("ok");
