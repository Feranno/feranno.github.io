// ================================================================
// RIDDLE: "collect fallacies" in the Thoughts panel (js/content.js) opens the
// riddle right under it: the question and a small answer box, in the
// panel's own type and colors. The right answer dissolves the whole screen,
// from the answer outward, into the page behind it (DEST), then goes there.
//
// The dissolve is percolate, the same as riddle/index.html (which stays as
// an address of its own for old links): blocks give way at random from the
// answer, each flickering through the light tones of the page behind before
// it opens. Here the page behind is drawn over this one and revealed through
// a mask, block by block, so there's no separate white page first.
// Reduced motion: straight to DEST.
//
// The answer is checked against its SHA-256, so it isn't readable here.
// To change it, put the hashes of the accepted spellings in ANSWERS.
// ================================================================

const QUESTION = "The alias Ging used in Greed Island, which brought Gon to Kite using Accompany On.";
const DEST = "2026/index.html";
const ANSWERS = [
  "8628cb9a93c32e710792fa96b298d08a60ebff719fe9cf7156a2d49dd2dc3529",
  "038c9ccdd226f5728bd0a945bdbb0a25c0f877f2f36f4092ee8c004e810aa300",
];
// the dissolve's colors, from the destination page's palette (2026/assets/css/base.css)
const TONE = "#ebe4d6", PALE = "#f5f1e8";
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;

async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

// The riddle under its link: a question and an answer box
export function riddleBox() {
  const box = document.createElement("div");
  box.className = "riddle-inline";
  const q = document.createElement("p");
  q.className = "riddle-q";
  q.textContent = QUESTION;
  const form = document.createElement("form");
  form.autocomplete = "off";
  const input = document.createElement("input");
  input.className = "riddle-answer";
  input.setAttribute("aria-label", "Answer");
  input.spellcheck = false;
  input.autocapitalize = "off";
  form.append(input);
  box.append(q, form);
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (ANSWERS.includes(await sha256(input.value.trim()))) {
      input.blur();
      input.readOnly = true;
      dissolve(input);
      return;
    }
    input.classList.remove("wrong"); void input.offsetWidth; input.classList.add("wrong");
    input.select();
  });
  return box;
}

// Toggle the riddle under the link `a` (in its paragraph)
export function toggleRiddle(a) {
  const p = a.closest("p") ?? a;
  const next = p.nextElementSibling;
  if (next?.classList.contains("riddle-inline")) { next.remove(); a.setAttribute("aria-expanded", "false"); return; }
  const box = riddleBox();
  p.after(box);
  a.setAttribute("aria-expanded", "true");
  box.querySelector("input").focus({ preventScroll: true });
}

// ---------- Percolate into DEST ----------
// Three layers over the page: the page behind (an iframe of DEST, shown only
// where the mask is open), and on top a canvas where the blocks on the front
// flicker through TONE and PALE before they open.
async function dissolve(input) {
  if (REDUCED) return location.assign(DEST);
  const W = innerWidth, H = innerHeight, CELL = 5;
  const cols = Math.ceil(W / CELL), rows = Math.ceil(H / CELL);

  const mask = document.createElement("canvas");               // one pixel per block: white = open
  mask.width = cols; mask.height = rows;
  const m = mask.getContext("2d");
  m.fillStyle = "#fff";
  const behind = document.createElement("iframe");
  behind.src = DEST;
  behind.setAttribute("aria-hidden", "true");
  behind.tabIndex = -1;
  const setMask = () => {
    const url = `url(${mask.toDataURL()})`;
    behind.style.webkitMaskImage = behind.style.maskImage = url;
  };
  behind.style.cssText = "position:fixed;inset:0;width:100%;height:100%;border:0;z-index:1000;background:#faf8f3;pointer-events:none;" +
    "-webkit-mask-size:100% 100%;mask-size:100% 100%;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat";
  setMask();
  document.body.append(behind);
  await Promise.race([new Promise((r) => (behind.onload = r)), new Promise((r) => setTimeout(r, 400))]);

  const veil = document.createElement("canvas");
  const dpr = Math.min(devicePixelRatio || 1, 2);
  veil.width = W * dpr; veil.height = H * dpr;
  veil.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:1001;pointer-events:none";
  const ctx = veil.getContext("2d");
  ctx.scale(dpr, dpr);
  document.body.append(veil);

  const r = input.getBoundingClientRect();
  const sx = Math.min(cols - 1, Math.max(0, ((r.left + r.width / 2) / CELL) | 0));
  const sy = Math.min(rows - 1, Math.max(0, ((r.top + r.height / 2) / CELL) | 0));
  const start = sy * cols + sx, SPREAD = 0.42, RATE = 300;     // as riddle/index.html
  const seen = new Uint8Array(cols * rows), born = new Float32Array(cols * rows), stage = new Uint8Array(cols * rows);
  let front = [start], turning = [], steps = 0, open = 0;
  seen[start] = 1;
  const block = (i, color) => {
    const x = (i % cols) * CELL, y = ((i / cols) | 0) * CELL;
    if (color) { ctx.fillStyle = color; ctx.fillRect(x, y, CELL, CELL); } else ctx.clearRect(x, y, CELL, CELL);
  };

  const t0 = performance.now();
  await new Promise((done) => {
    (function tick(now) {
      const t = (now - t0) / 1000;
      while (steps < t * RATE) {
        steps++;
        const next = [];
        for (const i of front) {
          if (Math.random() > SPREAD) { next.push(i); continue; }
          born[i] = t; stage[i] = 1; turning.push(i); block(i, TONE);
          const x = i % cols, y = (i / cols) | 0;
          for (const n of [x > 0 && i - 1, x < cols - 1 && i + 1, y > 0 && i - cols, y < rows - 1 && i + cols]) {
            if (n !== false && !seen[n]) { seen[n] = 1; next.push(n); }
          }
        }
        front = next;
      }
      turning = turning.filter((i) => {
        const age = t - born[i];
        if (age > 0.14) { block(i, null); m.fillRect(i % cols, (i / cols) | 0, 1, 1); open++; return false; }
        if (age > 0.07 && stage[i] === 1) { block(i, PALE); stage[i] = 2; }
        return true;
      });
      setMask();
      if (open >= cols * rows) done(); else requestAnimationFrame(tick);
    })(t0);
  });
  location.assign(DEST);
}
