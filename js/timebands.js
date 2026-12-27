// ================================================================
// TIME BANDS (the pure half of js/timefilter.js): H peels the home sphere's shells one at a time. Each press lifts the outer shell
// of the wire look and drops the saved links in the band that shell stands for, longest first:
//   no known length, over 60 min, over 30, over 15, over 5; what is left is five minutes or less.
// The sixth press brings the sphere back. The H keycap sits on the rim of the shell the next press lifts.
// The pure parts (bandOf, keptAfter) are tested in tests/timefilter.test.mjs; styles: css/style.css, "Time filter".
// ================================================================

// the upper edge of each band, in minutes, outermost shell first (unrounded, inclusive); the first band has no length
export const LIMITS = [60, 30, 15, 5];
export const PEELS = LIMITS.length + 1;                // presses that lift a shell; the next one restores

// 0: no known length; 1: over 60 min; 2: over 30; 3: over 15; 4: over 5; 5: five minutes or less
export function bandOf(minutes) {
  if (minutes == null || !(minutes > 0)) return 0;
  const i = LIMITS.findIndex((m) => minutes > m);
  return i === -1 ? LIMITS.length + 1 : i + 1;
}
// the records still on the sphere after `n` presses
export const keptAfter = (recs, n) => recs.filter((r) => bandOf(r.minutes) >= n);

