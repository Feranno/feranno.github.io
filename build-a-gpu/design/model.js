/* What a chip costs, which chips are possible, and the limits none of them can beat.
   Used by bench.js and by make-data.js. Cycle counts come from ../sim.js. */
const Chip = (() => {
  const SETTINGS = {
    ball:   { name: "Shade a ball", mem: 10, threads: 256, per: 25, trips: 1, kernel: "ball" },
    bright: { name: "Brighten an image", mem: 10, threads: 256, per: 7, trips: 2, kernel: "bright" },
    fast:   { name: "Shade a ball, memory answers in 1 clock", mem: 1, threads: 256, per: 25, trips: 1, kernel: "ball" },
    slow:   { name: "Shade a ball, memory answers in 40 clocks", mem: 40, threads: 256, per: 25, trips: 1, kernel: "ball" },
    single: { name: "One long calculation", mem: 10, threads: 1, per: 806, trips: 1, kernel: "single" },
  };
  const KERNELS = {
    ball: "MUL R0, %blockIdx, %blockDim\nADD R0, R0, %threadIdx\nCONST R1, #16\nDIV R2, R0, R1\nMUL R3, R2, R1\nSUB R3, R0, R3\nCONST R4, #7\nCONST R5, #8\nSUB R6, R3, R4\nSUB R7, R3, R5\nMUL R6, R6, R7\nSUB R8, R2, R4\nSUB R9, R2, R5\nMUL R8, R8, R9\nADD R6, R6, R8\nCONST R10, #43\nCONST R11, #0\nCMP R6, R10\nBRzp DONE\nCONST R11, #250\nCONST R12, #5\nMUL R6, R6, R12\nSUB R11, R11, R6\nDONE: STR R0, R11\nRET",
    bright: "MUL R0, %blockIdx, %blockDim\nADD R0, R0, %threadIdx\nLDR R1, R0\nCONST R2, #40\nADD R1, R1, R2\nSTR R0, R1\nRET",
    single: "CONST R0, #0\nCONST R1, #1\nCONST R2, #0\nCONST R3, #200\nLOOP: ADD R2, R2, R0\nADD R0, R0, R1\nCMP R0, R3\nBRn LOOP\nSTR R1, R2\nRET",
  };
  const IMAGE = Array.from({ length: 256 }, (_, i) => (i % 16) * 8 + (i >> 4) * 5);
  const OPTIONS = { cores: [1, 2, 4], lanes: [1, 2, 4, 8], warps: [1, 2, 4, 8], icache: [0, 16, 32], pch: [1, 2, 4], dch: [1, 2, 4], coalesce: [false, true], pipeline: [false, true] };
  const START = { cores: 1, lanes: 1, warps: 1, icache: 0, pch: 1, dch: 1, coalesce: false, pipeline: false };

  const SPACE = [], INDEX = {}, key = (c) => Object.keys(OPTIONS).map((k) => +c[k]).join();
  (function walk(ks, c) {
    if (!ks.length) { if (c.coalesce && c.lanes === 1) return; INDEX[key(c)] = SPACE.length; SPACE.push(c); return; }
    OPTIONS[ks[0]].forEach((v) => walk(ks.slice(1), { ...c, [ks[0]]: v }));
  })(Object.keys(OPTIONS), {});

  /* Prices in logic gates. A flip-flop is 6 gates, choosing between two wires is 3, so a stored
     bit that can keep its value is 9. Adding one bit is 5. */
  const BIT = 9, MUX = 3, ADD = 5;
  function parts(c) {
    const slots = c.cores * c.warps, threads = slots * c.lanes;
    const alu = 8 * (ADD + 1) + (36 + 28 * ADD) + 64 * (ADD + 1 + MUX) + 24 * MUX + 8 * BIT;   // add and subtract, multiply, divide, choose, result
    const regs = 14 * 8 * BIT + 2 * 8 * 15 * MUX + 2 * 8 * BIT;                                  // 14 stored registers, two read ports, two outputs
    const pc = 11 * BIT + 16 + 8 * MUX + (c.lanes > 1 ? 8 * BIT + 8 * (ADD + 1 + MUX) + 15 : 0);  // next address; with several lanes, one each
    const ctl = 82 * BIT + 60 + (c.pipeline ? 200 : 0);                                          // fetcher, stage, decoded instruction
    const line = c.icache ? (16 + 8 - Math.log2(c.icache) + 1) * (BIT + MUX) : 0;
    const data = c.dch * (32 * BIT + 55 * threads) + threads * (10 * BIT + 24 * (c.dch - 1));
    const prog = c.pch * (22 * BIT + 30 * slots) + slots * (17 * BIT + 48 * (c.pch - 1));
    const merge = c.coalesce ? 430 * c.dch + c.cores * (11 * c.lanes * (c.lanes - 1) / 2 + 150 * c.lanes) : 0;
    return { alu: alu * c.cores * c.lanes, regs: regs * threads, cache: line * c.icache * c.cores,
      control: ctl * slots + 400 + pc * threads, memory: 344 * threads + data + prog + merge };
  }
  const area = (c) => Math.round(Object.values(parts(c)).reduce((a, b) => a + b, 0));

  function run(sim, setting, c) {
    const s = SETTINGS[setting];
    return sim.run(KERNELS[s.kernel], { ...c, skipWait: c.pipeline, diverge: true, threads: s.threads, lat: s.mem, data: s.kernel === "bright" ? IMAGE : [], max: 400000 });
  }
  /* The fewest clocks each resource needs, from the counts in a finished run. */
  function limits(setting, c, st) {
    const s = SETTINGS[setting], trip = s.mem + 3, blocks = Math.ceil(s.threads / c.lanes), n = (x) => Math.round(x).toLocaleString("en-US");
    const warps = Math.min(c.cores * c.warps, blocks), cores = Math.min(c.cores, blocks), reqs = st.reads + st.writes;
    const turns = blocks * s.trips * Math.ceil(reqs / (blocks * s.trips) / c.dch);   // lanes sharing a channel go one after another
    const own = c.pipeline ? 4 : 7, get = c.pipeline ? s.mem : trip, each = c.pipeline ? 1 : 4, p = (k, w) => `${n(k)} ${w}${k === 1 ? "" : "s"}`;
    return [
      { name: "Waiting", v: (st.instr * own + st.fetches * get + turns * trip) / warps, how: `(${n(st.instr)} instructions × ${own} + ${n(st.fetches)} fetches × ${get} + ${p(turns, "data trip")} × ${trip}) ÷ ${p(warps, "warp")}` },
      { name: "Program memory", v: st.fetches * trip / c.pch, how: `${n(st.fetches)} fetches × ${trip} ÷ ${p(c.pch, "channel")}` },
      { name: "Data memory", v: reqs * trip / c.dch, how: `${p(reqs, "request")} × ${trip} ÷ ${p(c.dch, "channel")}` },
      { name: "Decoder", v: st.instr * each / cores, how: `${n(st.instr)} instructions × ${each} ÷ ${p(cores, "core")}` },
    ];
  }
  return { SETTINGS, KERNELS, OPTIONS, START, SPACE, INDEX, key, parts, area, run, limits };
})();
if (typeof module !== "undefined") module.exports = Chip;
