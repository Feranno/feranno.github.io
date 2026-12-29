// ---- Made in Abyss stills beside "imagination" ----
// One stack. Hover fans every still out; a click keeps it fanned; a second click folds it back.
const ABYSS = ["made-in-abyss-tomorrow", "made-in-abyss-riko-reg-see-sunrise", "made-in-abyss-reg-enters-flower-field",
  "made-in-abyss-nanachi-childhood", "made-in-abyss-flower-field", "curse-of-the-abyss-layer1"];
const hand = document.querySelector("#abyss, .abyss-spread");
const cards = ABYSS.map((name) => {
  const img = document.createElement("img");
  img.src = `../images/imagination/thumbs/${name}.jpg`;
  img.alt = "";
  img.decoding = "async";
  return img;
});
hand.replaceChildren(...cards);
hand.setAttribute("role", "button");
hand.setAttribute("tabindex", "0");
hand.setAttribute("aria-label", "Made in Abyss photos");
hand.setAttribute("aria-pressed", "false");

function layout() {
  const w = hand.clientWidth, n = cards.length;
  const step = Math.min(w + 14, (hand.parentElement.clientWidth - 24 - w) / (n - 1));
  cards.forEach((img, i) => {
    img.style.zIndex = String(i + 1);
    img.style.setProperty("--sr", `${(i - 2.5) * 2}deg`);       // stacked: a loose pile
    img.style.setProperty("--sx", `${(n - 1 - i) * 1.5}px`);
    img.style.setProperty("--x", `${i * step}px`);               // fanned: a wavy row
    img.style.setProperty("--y", `${Math.sin(i * 1.3) * 12}px`);
    img.style.setProperty("--r", `${(i % 2 ? 1 : -1) * (3 + i)}deg`);
    img.style.setProperty("--d", `${i * 45}ms`);
  });
}
layout();
addEventListener("resize", layout);

function toggle() {
  const open = hand.classList.toggle("open");
  hand.setAttribute("aria-pressed", String(open));
  if (!open) hand.classList.add("folded");                       // fold at once even while hovered
}
hand.addEventListener("click", toggle);
hand.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
hand.addEventListener("mouseleave", () => hand.classList.remove("folded"));
