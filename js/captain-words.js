// ================================================================
// FERANNO'S EXACT WORDS: captions and headings Feranno gave word for word.
// Each string is copied character for character: case, punctuation and spelling as given.
// Never retype, reword, recapitalize or "fix" one; change it only when Feranno gives new words,
// and quote those words in the commit message. tests/captain-words.test.mjs holds a copy of every
// string and fails when one here, or the page text that shows it, differs.
// ================================================================

// The peel captions: the line under each shell's tab title (js/content.js) and, word for word,
// the caption at the bottom when H peels that shell (js/timefilter.js). Keyed by section name.
export const PEEL = {
  about: "hi! my name is feranno.",
  projects: "feranno likes taiwanese beef noodle soup",
  books: "feranno is on a mission to be culturally literate",
  anime: "feranno discovered anime in sixth grade",
  thoughts: "enjoy the little detours to the fullest, because that's where you'll find the things more important than what you want",
};

// Headings that sit inside a longer text: the file that shows each one, and the markup right around it there.
export const HEADINGS = [
  { file: "js/content.js", words: "the unreasonable effectiveness of abstraction", before: '"## ', after: '"' },   // building a computer, carefully
  { file: "js/content.js", words: "conclusion", before: '"## ', after: '"' },                                      // building a computer, carefully
  { file: "js/fpcompare.js", words: "distribution of clock cycles", before: '<p class="fpc-intro">', after: "</p>" },   // beyond-tinygpu, two chips
];

// The words as a line whose `word` is a link: ["… ", { text: word, href }, "…"] (the shape js/content.js uses).
export function linked(words, word, href, extra = {}) {
  const i = words.indexOf(word);
  if (i < 0) throw new Error(`"${word}" is not in "${words}"`);
  return [words.slice(0, i), { text: word, href, ...extra }, words.slice(i + word.length)].filter((x) => x !== "");
}
