/* Simulates every chip in every setting and writes data.js. Run: node make-data.js (about 7 minutes on 8 cores). */
const { Worker, isMainThread, workerData, parentPort } = require("worker_threads");
const fs = require("fs"), path = require("path"), vm = require("vm"), os = require("os");
const Chip = require("./model.js"), ctx = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(__dirname, "../sim.js"), "utf8") + ";globalThis.sim = GPUSim", ctx);
const sim = ctx.sim, names = Object.keys(Chip.SETTINGS), LIMIT = +process.env.ONLY || Chip.SPACE.length;
if (isMainThread) {
  const N = Math.max(1, os.cpus().length - 1), out = Object.fromEntries(names.map((n) => [n, []])); let left = N, wrong = 0;
  for (let k = 0; k < N; k++) new Worker(__filename, { workerData: { k, N } })
    .on("message", ([s, i, cycles, ok]) => { out[s][i] = cycles; if (!ok) wrong++; })
    .on("exit", () => {
      if (--left) return;
      console.log(`${LIMIT} chips × ${names.length} settings, ${wrong} wrong results`);
      const text = "const CYCLES = " + JSON.stringify(Object.fromEntries(names.map((n) => [n, out[n].map((c) => c.toString(36)).join(" ")]))) + ";\n";
      if (!process.env.ONLY) fs.writeFileSync(path.join(__dirname, "data.js"), text); else fs.writeFileSync(process.env.OUT, text);
    });
} else {
  const hex = (r) => Buffer.from(r.mem).toString("hex"), ref = Object.fromEntries(names.map((n) => [n, hex(Chip.run(sim, n, Chip.START))]));
  for (let i = workerData.k; i < LIMIT; i += workerData.N) for (const n of names) {
    const r = Chip.run(sim, n, Chip.SPACE[i]); parentPort.postMessage([n, i, r.cycles, r.done && hex(r) === ref[n]]);
  }
}
