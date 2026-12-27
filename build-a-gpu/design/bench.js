/* The design bench on the guide's first page: spend gates, predict the run time, simulate it.
   Prices and limits are in model.js, run times in data.js, the simulator in ../sim.js. */
(() => {
const $ = (s) => document.querySelector(s), n = (x) => Math.round(x).toLocaleString("en-US"), BUDGET = 40000, { SETTINGS, OPTIONS, SPACE } = Chip;
const KINDS = { regs: "Registers", alu: "Arithmetic", control: "Control", cache: "Instruction cache", memory: "Memory access" };
const PARTS = [
  ["lanes", "Lanes", "ALUs with their own registers, all following one instruction", "lanes"],
  ["icache", "Cache lines", "instructions kept on the chip", "cache"],
  ["pipeline", "Overlap instructions", "start one before the last has finished", "pipeline"],
  ["cores", "Cores", "copies of everything above, each with its own control unit", "core"],
  ["warps", "Warps per core", "sets of registers that take turns with the ALUs", "warps"],
  ["dch", "Data channels", "loads and stores memory can handle at once", "memory"],
  ["coalesce", "Merge requests", "one trip for neighbouring bytes; needs 2 lanes", "coalescing"],
  ["pch", "Program channels", "instructions memory can send at once", "memory"],
];
const cycles = Object.fromEntries(Object.entries(CYCLES).map(([k, v]) => [k, v.split(" ").map((x) => parseInt(x, 36))])), areas = SPACE.map(Chip.area);
let chip = { ...Chip.START }, setting = "ball", shown = false; const runs = Object.fromEntries(Object.keys(SETTINGS).map((k) => [k, []]));

$("#setting").innerHTML = Object.entries(SETTINGS).map(([k, s]) => `<option value="${k}">${s.name}</option>`).join("");
$("#die").innerHTML = "<i></i>".repeat(BUDGET / 100);
$("#parts").innerHTML = PARTS.map(([k, t, d, step]) => `<fieldset class="part"><legend><a href="#${step}">${t}</a><small>${d}</small></legend><div class="seg">${OPTIONS[k].map((v, i) => `<label><input type="radio" name="${k}" value="${i}"><span>${v === false ? "Off" : v === true ? "On" : v}</span></label>`).join("")}</div></fieldset>`).join("");

const says = (c) => [`${c.lanes} lane${c.lanes > 1 ? "s" : ""}`, `${c.warps} warp${c.warps > 1 ? "s" : ""}`, `${c.cores} core${c.cores > 1 ? "s" : ""}`, c.icache ? `${c.icache}-line cache` : "", `${c.pch} program and ${c.dch} data channel${c.pch + c.dch > 2 ? "s" : ""}`, c.coalesce ? "merged requests" : "", c.pipeline ? "overlapped instructions" : ""].filter(Boolean).join(", ");

function draw() {
  if (chip.lanes === 1) chip.coalesce = false;
  for (const [k] of PARTS) document.querySelectorAll(`[name=${k}]`).forEach((r, i) => { r.checked = OPTIONS[k][i] === chip[k]; if (k === "coalesce") r.disabled = chip.lanes === 1; });
  const p = Chip.parts(chip), total = Chip.area(chip), over = total - BUDGET, cells = $("#die").children;
  // each square takes the part that covers its middle
  const ks = Object.keys(KINDS); let k = 0, end = p[ks[0]];
  for (let i = 0; i < cells.length; i++) { const at = i * 100 + 50; while (k < ks.length && at > end) end += p[ks[++k]] || 0; cells[i].style.background = k < ks.length ? `var(--${ks[k]})` : ""; }
  $("#die").setAttribute("aria-label", `The chip, one square per 100 gates. ${n(Math.min(total, BUDGET))} of ${n(BUDGET)} gates used.`);
  $("#key").innerHTML = ks.map((x) => `<li><i style="background:var(--${x})"></i><span>${KINDS[x]}</span><span>${n(p[x])}</span></li>`).join("") + `<li class="sum${over > 0 ? " over" : ""}"><span></span><span>${over > 0 ? "Over budget" : "Gates used"}</span><span>${n(total)}</span></li>`;
  $("#run").disabled = over > 0; $("#note").textContent = over > 0 ? `Remove ${n(over)} gates to run it.` : "";
  $("#out").classList.add("old");
}
function facts() { const s = SETTINGS[setting]; $("#facts").textContent = `${s.threads} thread${s.threads > 1 ? "s" : ""}, ${s.per} instructions and ${s.trips} trip${s.trips > 1 ? "s" : ""} to data memory each. A trip takes ${s.mem + 3} clocks.`; }

function go(e) {
  e.preventDefault(); if ($("#run").disabled) return;
  const r = Chip.run(GPUSim, setting, chip), g = parseInt($("#guess").value.replace(/\D/g, ""), 10) || 0, ls = Chip.limits(setting, chip, r.stat), top = Math.max(...ls.map((l) => l.v)), scale = Math.max(r.cycles, top);
  runs[setting].push({ chip: { ...chip }, area: Chip.area(chip), cycles: r.cycles, guess: g });
  const off = g ? Math.max(g, r.cycles) / Math.min(g, r.cycles) : 0, busy = r.busy * 100;
  $("#out").innerHTML = `<div class="big"><div><b>${n(r.cycles)}</b><span>clocks</span></div>${g ? `<div><b>${off < 1.005 ? "exact" : off < 2 ? Math.round(Math.abs(g / r.cycles - 1) * 100) + "% " + (g > r.cycles ? "high" : "low") : off.toFixed(1) + "× " + (g > r.cycles ? "high" : "low")}</b><span>your prediction</span></div>` : ""}<div><b>${busy.toFixed(busy < 10 ? 1 : 0)}%</b><span>ALU utilization</span></div></div>
    <h3>What limited it</h3>${ls.map((l) => `<div class="lim${l.v === top ? " top" : ""}"><span>${l.name}</span><div><i style="width:${l.v / scale * 100}%"></i></div><b>${n(l.v)}</b><small>${l.how}</small></div>`).join("")}`;
  $("#out").hidden = false; $("#out").classList.remove("old"); $("#guess").value = ""; table(); map();
}
function table() {
  const t = $("#runs"); t.hidden = !runs[setting].length;
  t.tBodies[0].innerHTML = runs[setting].map((r, i) => `<tr><td>${i + 1}</td><td>${says(r.chip)}</td><td>${n(r.area)}</td><td>${r.guess ? n(r.guess) : ""}</td><td>${n(r.cycles)}</td></tr>`).join("");
}

/* the map: gates across, clocks up, both on log scales */
const cv = $("#map"), g2 = cv.getContext("2d"); let pts = [];
const fastest = () => { let b = -1; cycles[setting].forEach((y, i) => { if (areas[i] <= BUDGET && (b < 0 || y < cycles[setting][b] || (y === cycles[setting][b] && areas[i] < areas[b]))) b = i; }); return b; };
function map(hover) {
  const W = cv.clientWidth, H = cv.clientHeight; if (!W) return;   // another step is open
  const d = devicePixelRatio || 1; if (cv.width !== W * d || cv.height !== H * d) { cv.width = W * d; cv.height = H * d; } g2.setTransform(d, 0, 0, d, 0, 0); g2.clearRect(0, 0, W, H);
  const L = 62, R = 16, T = 26, B = 46, ys = cycles[setting], X0 = 5000, X1 = 100000, Y0 = Math.min(...ys.filter((_, i) => areas[i] <= X1)) * .85, Y1 = Math.max(...ys) * 1.15;
  const x = (v) => L + Math.log(v / X0) / Math.log(X1 / X0) * (W - L - R), y = (v) => H - B - Math.log(v / Y0) / Math.log(Y1 / Y0) * (H - T - B);
  g2.font = "14px -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif"; g2.lineWidth = 1; g2.textBaseline = "middle";
  g2.textAlign = "right"; for (const v of [500, 1000, 2000, 5000, 10000, 20000, 50000, 100000, 200000]) if (v > Y0 && v < Y1) { g2.strokeStyle = "#e6dcd7"; g2.beginPath(); g2.moveTo(L, y(v) + .5); g2.lineTo(W - R, y(v) + .5); g2.stroke(); g2.fillStyle = "#6f6662"; g2.fillText(n(v), L - 8, y(v)); }
  g2.textAlign = "center"; for (const v of [5000, 10000, 20000, 40000, 100000]) g2.fillText(n(v), Math.min(x(v), W - 26), H - B + 16);
  g2.fillText("gates", L + (W - L - R) / 2, H - 10); g2.textAlign = "left"; g2.fillText("clocks", 2, 10);
  g2.strokeStyle = "#6f6662"; g2.beginPath(); g2.moveTo(x(BUDGET) + .5, T - 8); g2.lineTo(x(BUDGET) + .5, H - B); g2.stroke(); g2.textAlign = "right"; g2.fillText("budget", x(BUDGET) - 6, T - 8);
  pts = [];
  if (shown) { SPACE.forEach((c, i) => { if (areas[i] > X1) return; const p = { x: x(areas[i]), y: y(ys[i]), c, a: areas[i], v: ys[i] }; pts.push(p); g2.fillStyle = areas[i] <= BUDGET ? "rgba(74,111,181,.45)" : "rgba(111,102,98,.22)"; g2.beginPath(); g2.arc(p.x, p.y, 2.2, 0, 7); g2.fill(); }); }
  const mine = runs[setting]; g2.strokeStyle = "#393939"; g2.lineWidth = 2; g2.beginPath(); mine.forEach((r, i) => g2[i ? "lineTo" : "moveTo"](x(r.area), y(r.cycles))); g2.stroke();
  mine.forEach((r, i) => { const p = { x: x(r.area), y: y(r.cycles), c: r.chip, a: r.area, v: r.cycles, run: i + 1 }; pts.push(p); g2.fillStyle = "#f4edea"; g2.beginPath(); g2.arc(p.x, p.y, 8, 0, 7); g2.fill(); g2.fillStyle = "#393939"; g2.beginPath(); g2.arc(p.x, p.y, 6, 0, 7); g2.fill(); });
  if (shown) { const b = fastest(), bx = x(areas[b]), by = y(ys[b]); g2.strokeStyle = "#d0475e"; g2.lineWidth = 2; g2.beginPath(); g2.arc(bx, by, 10, 0, 7); g2.stroke(); g2.fillStyle = "#393939"; g2.textAlign = "right"; g2.fillText("fastest in budget", bx - 16, Math.min(by + 4, H - B - 10)); }
  if (hover) { g2.strokeStyle = "#393939"; g2.lineWidth = 2; g2.beginPath(); g2.arc(hover.x, hover.y, 7, 0, 7); g2.stroke(); }
}
const near = (e) => { const r = cv.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top; let b = null, bd = 24 ** 2; for (const p of pts) { const q = (p.x - mx) ** 2 + (p.y - my) ** 2 - (p.run ? 60 : 0); if (q < bd) { bd = q; b = p; } } return b; };
cv.addEventListener("pointermove", (e) => { const p = near(e), t = $("#tip"); map(p); cv.classList.toggle("on", !!p); t.hidden = !p; if (!p) return; t.innerHTML = `<b>${n(p.v)} clocks, ${n(p.a)} gates</b>${p.run ? `Run ${p.run}: ` : ""}${says(p.c)}`; t.style.left = Math.max(0, Math.min(p.x + 14, cv.clientWidth - 232)) + "px"; t.style.top = (p.y > cv.clientHeight / 2 ? p.y - t.offsetHeight - 14 : p.y + 14) + "px"; });
cv.addEventListener("pointerleave", () => { $("#tip").hidden = true; map(); });
const load = (c) => { chip = { ...c }; draw(); $("#bench").scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); };
cv.addEventListener("click", (e) => { const p = near(e); if (p) load(p.c); });
$("#show").addEventListener("click", () => { shown = !shown; $("#show").textContent = shown ? "Hide the other chips" : "Show every chip"; $("#best").hidden = !shown; map(); });
$("#best").addEventListener("click", () => load(SPACE[fastest()]));
$("#parts").addEventListener("change", (e) => { chip[e.target.name] = OPTIONS[e.target.name][+e.target.value]; draw(); });
$("#setting").addEventListener("change", (e) => { setting = e.target.value; $("#out").hidden = true; facts(); table(); map(); });
$("#go").addEventListener("submit", go); for (const e of ["resize", "hashchange"]) addEventListener(e, () => requestAnimationFrame(() => map())); document.fonts?.ready.then(() => map());
draw(); facts(); map();
})();
