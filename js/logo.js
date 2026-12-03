// ================================================================
// LOGO: the signature mark, top-left. Press it and the next of the three FL
// marks draws itself:
//   crossing  upright F and L; the F's middle arm makes a small Latin cross
//             (the one in index.html, so it's there before any script runs)
//   trace     the F on its side and the flipped L, routed like a circuit-board
//             wire, with a via at each end
//   hairline  the same letters drawn like a serif face: thick verticals,
//             hairline horizontals and serifs
// A new load starts on crossing. --i is when each line starts drawing.
// Styles: css/style.css, "Signature mark".
// ================================================================

const line = (i, d, width) => `<path pathLength="1" style="--i:${i}"${width ? ` stroke-width="${width}"` : ""} d="${d}"/>`;

const MARKS = {
  crossing: line(0, "M6 42V8H13") + line(1, "M18 8V42H90") + line(2.2, "M6 20H30"),
  trace: line(0, "M6 6V36L12 42H64") + line(1, "M34 42V30") + line(1.6, "M34 6H84L90 12V30") +
    '<circle style="--i:3.4" cx="6" cy="6" r="2.4"/><circle style="--i:3.4" cx="90" cy="30" r="2.4"/>',
  hairline: line(0, "M6 6V42", 2.6) + line(0.7, "M4.7 42H64", 1.1) + line(1.2, "M34 42V30", 2.6) +
    line(1.6, "M34 6H91.3", 1.1) + line(2.2, "M90 6V30", 2.6) +
    '<path class="serifs" style="--i:3.4" stroke-width="1.1" d="M2 6H10M30 30H38M86 30H94"/>',
};

export function initLogo() {
  const button = document.querySelector(".mark-button");
  const mark = button?.querySelector(".mark");
  if (!mark) return;
  const names = Object.keys(MARKS);
  let now = 0;
  button.addEventListener("click", (e) => {
    if (e.detail) button.blur();                   // a mouse click: no focus ring left behind
    now = (now + 1) % names.length;
    mark.dataset.mark = names[now];
    mark.innerHTML = MARKS[names[now]];            // new lines, so they draw themselves again
  });
}
