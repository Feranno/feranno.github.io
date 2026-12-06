const fs = require("fs");
// Usage, from build-a-gpu/: node measure.js sim.js   (writes results.json, prints every clock count)
const GPUSim = new Function(fs.readFileSync(process.argv[2] || __dirname + "/sim.js", "utf8") + ";return GPUSim")();
const PRE = `MUL R0, %blockIdx, %blockDim   ; R0 = the first thread of my block: block number × 4
ADD R0, R0, %threadIdx         ; R0 = which thread I am, i (0, 1, 2 ...)
`;
// Test data. A 16 × 16 picture that gets brighter to the right and down,
// an 8 × 8 grid of weights from 0 to 4, and 8 inputs.
const img = Array.from({ length: 256 }, (_, i) => Math.min(255, (i % 16) * 12 + (i >> 4) * 5));
const W = Array.from({ length: 64 }, (_, i) => ((i >> 3) * (i & 7) + 2 * (i >> 3) + (i & 7)) % 5), X = [1, 2, 3, 1, 2, 3, 1, 2];
const K = {
  brighten: { threads: 255, data: img, layout: "Pixels 0 to 255 are in data memory. Thread i changes pixel i in place.", src: PRE + `LDR R1, R0              ; R1 = how bright pixel i is now (0 black, 255 white)
CONST R2, 40            ; R2 = how much to add
CONST R3, 215           ; R3 = 255 - 40, the brightest pixel that can take 40 more
CMP R1, R3              ; compare the pixel with 215
BRp FULL                ; brighter than 215? Adding 40 would pass 255, so go to FULL
ADD R1, R1, R2          ; R1 = pixel + 40
STR R0, R1              ; write it back to pixel i
RET                     ; this thread is done
FULL: CONST R1, 255     ; R1 = white
STR R0, R1              ; write white to pixel i
RET                     ; this thread is done` },
  threshold: { threads: 255, data: img, layout: "Pixels 0 to 255 are in data memory. Thread i changes pixel i in place.", src: PRE + `LDR R1, R0              ; R1 = how bright pixel i is
CONST R2, 128           ; R2 = halfway between black and white
CONST R3, 0             ; R3 = the answer: black, unless the pixel is bright
CMP R1, R2              ; compare the pixel with 128
BRn DARK                ; darker than 128? Keep black and skip to DARK
CONST R3, 255           ; otherwise the answer is white
DARK: STR R0, R3        ; write the answer to pixel i
RET                     ; this thread is done` },
  ball: { threads: 255, data: [], layout: "Data memory starts empty. Thread i writes pixel i: row i ÷ 16, column i mod 16.", src: PRE + `CONST R1, 16            ; 16 pixels in a row
DIV R2, R0, R1          ; R2 = my row: i ÷ 16
MUL R3, R2, R1          ; R3 = row × 16, the first pixel of my row
SUB R3, R0, R3          ; R3 = my column: i - row × 16
CONST R4, 7
CONST R5, 8             ; the centre is between 7 and 8
SUB R6, R3, R4          ; column - 7
SUB R7, R3, R5          ; column - 8
MUL R6, R6, R7          ; (column - 7) × (column - 8): 0 in the middle, 56 at the edge
SUB R8, R2, R4          ; row - 7
SUB R9, R2, R5          ; row - 8
MUL R8, R8, R9          ; the same for the row
ADD R6, R6, R8          ; R6 = how far from the centre
CONST R10, 43           ; R10 = the ball's edge
CONST R11, 0            ; R11 = the answer: black, unless inside the ball
CMP R6, R10             ; compare the distance with the edge
BRzp DONE               ; 43 or more? Outside the ball: stay black, skip to DONE
CONST R11, 250          ; inside: start almost white
CONST R12, 5
MUL R6, R6, R12         ; 5 × distance
SUB R11, R11, R6        ; R11 = 250 - 5 × distance, dimmer towards the edge
DONE: STR R0, R11       ; write the answer to pixel i
RET                     ; this thread is done` },
  vecadd: { threads: 8, data: [0,1,2,3,4,5,6,7,10,20,30,40,50,60,70,80], layout: "A is at addresses 0 to 7, B at 8 to 15. Thread i writes C[i] at address 16 + i.", src: PRE + `CONST R1, 8             ; B starts 8 addresses after A
ADD R2, R0, R1          ; R2 = the address of B[i]
LDR R3, R0              ; R3 = A[i] (A starts at address 0)
LDR R4, R2              ; R4 = B[i]
ADD R3, R3, R4          ; R3 = A[i] + B[i]
ADD R2, R2, R1          ; R2 = the address of C[i], 8 after B[i]
STR R2, R3              ; C[i] = A[i] + B[i]
RET                     ; this thread is done` },
  matvec: { threads: 8, data: [...W, ...X], layout: "Weights row by row at addresses 0 to 63, inputs at 64 to 71. Thread i works out output i and writes it at 72 + i.", src: PRE + `CONST R1, 8             ; 8 weights in a row, and 8 inputs
MUL R2, R0, R1          ; R2 = the address of my row's first weight: i × 8
CONST R3, 64            ; R3 = the address of the first input
CONST R4, 0             ; R4 = the running total
CONST R5, 0             ; R5 = how many pairs are done
CONST R6, 1
LOOP: LDR R7, R2        ; R7 = the next weight in my row
LDR R8, R3              ; R8 = the next input
MUL R7, R7, R8          ; weight × input
ADD R4, R4, R7          ; add it to the total
ADD R2, R2, R6          ; move to the next weight
ADD R3, R3, R6          ; move to the next input
ADD R5, R5, R6          ; one more pair done
CMP R5, R1              ; compare pairs done with 8
BRn LOOP                ; fewer than 8? Go round again
CONST R9, 72            ; outputs start at address 72
ADD R9, R9, R0          ; R9 = the address of output i
STR R9, R4              ; output i = the total
RET                     ; this thread is done` },
};
const base = { cores: 2, lanes: 4, dch: 4, pch: 1, lat: 10 };
const steps = [
  ["one ALU", { cores: 1, lanes: 1, dch: 1, diverge: true }],
  ["your GPU", {}],
  ["+ each lane its own branch", { diverge: true }],
  ["+ instruction cache", { diverge: true, icache: 32 }],
  ["+ merged memory trips", { diverge: true, icache: 32, coalesce: true }],
  ["+ overlap instructions", { diverge: true, icache: 32, coalesce: true, pipeline: true, skipWait: true }],
  ["+ 2 warps", { diverge: true, icache: 32, coalesce: true, pipeline: true, skipWait: true, warps: 2 }],
  ["+ 4 warps", { diverge: true, icache: 32, coalesce: true, pipeline: true, skipWait: true, warps: 4 }],
];
const out = {};
for (const [k, kern] of Object.entries(K)) {
  const ref = GPUSim.run(kern.src, { ...base, threads: kern.threads, data: kern.data, cores: 1, lanes: 1, dch: 1, diverge: true });
  out[k] = { instr: kern.src.split("\n").filter((l) => l.replace(/;.*/, "").trim()).length, rows: [] };
  for (const [name, o] of steps) {
    const r = GPUSim.run(kern.src, { ...base, threads: kern.threads, data: kern.data, ...o });
    let wrong = 0; for (let i = 0; i < 256; i++) if (r.mem[i] !== ref.mem[i]) wrong++;
    const tot = ["math", "fetch", "memory", "control", "idle"].reduce((a, s) => a + r.stat[s], 0);
    if (name === "your GPU") out[k].base = [...r.mem];
    out[k].rows.push({ name, cycles: r.cycles, done: r.done, busy: +(r.busy * 100).toFixed(1), wrong,
      share: Object.fromEntries(["math", "fetch", "memory", "control", "idle"].map((s) => [s, Math.round(r.stat[s] / tot * 100)])),
      fetches: r.stat.fetches, reads: r.stat.reads, writes: r.stat.writes });
  }
  if (k === "matvec") out[k].y = [...ref.mem.slice(72, 80)];
  if (k === "vecadd") out[k].y = [...ref.mem.slice(16, 24)];
  out[k].ref = [...ref.mem]; out[k].input = [...(kern.data.length ? kern.data : [])]; out[k].src = kern.src; out[k].layout = kern.layout; out[k].threads = kern.threads;
}
fs.writeFileSync("results.json", JSON.stringify(out));
for (const [k, v] of Object.entries(out)) { console.log("==", k, v.instr, "instructions", v.y || ""); v.rows.forEach((r) => console.log(r.name.padEnd(28), String(r.cycles).padStart(7), r.done ? "" : "NOT DONE", "busy", r.busy + "%", "wrong", r.wrong, JSON.stringify(r.share), "f/r/w", r.fetches, r.reads, r.writes)); }
