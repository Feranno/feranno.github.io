// ================================================================
// RIDDLE: "character analysis" in the Thoughts panel (js/content.js) opens the
// riddle right under it: the question and a small answer box, in the
// panel's own type and colors. The right answer goes straight to DEST.
// (riddle/index.html stays as an address of its own for old links.)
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
      input.readOnly = true;
      location.assign(DEST);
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
