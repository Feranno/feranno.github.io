// The tour's words, all in this one file. Every caption and key hint is an empty slot until the site owner writes it:
// an empty caption shows a muted marker naming its step (js/tour-plan.js, placeholder), an empty key hint draws nothing.
// The names below are labels for screen readers and tooltips (the controls show only glyphs).
export const TEXT = {
  region: "Guided tour",
  next: "Next",
  back: "Back",
  skip: "Skip the tour",
  entry: "Take the tour",
  // one caption per beat (js/tour-plan.js lists the beat ids)
  captions: {
    projects: "Projects is one of the sections listed on the left. Here are the things I have built. I open it so you can see what is inside.",
    links: "Links is a long list of web pages I saved because I liked them. It opens next.",
    year: "The saved links are sorted by year. I pick 2017 to see the ones I saved that year.",
    page2: "There are too many links for one page. This button goes to page 2.",
    open: "Pressing a link opens it in a small window on the page. You do not have to leave the site.",
    close: "This X closes the small window. Then we can go on.",
    lookup: "This is the search box. I type the word \u201cconan\u201d and press Enter. The site finds a video and opens it.",
    enlarge: "The video opened small. This button makes it bigger so it is easy to see.",
    sound: "Videos start with the sound off. This button turns the sound on.",
    closevideo: "This X closes the video so we can go on.",
    thoughts: "Now we go back to the list on the left. Thoughts has articles I like to read.",
    fiction: "Fiction has a tab for 2026. The card called Imagination opens a whole new page.",
    imagination: "This page is Imagination, a big collection of pictures. These buttons change how the pictures are arranged. I picked Field.",
    lists: "The word \u201clists\u201d at the top opens another page: a list of things I read and watch.",
    home: "The arrow that says \u201chome\u201d takes you back to where we began. That is the end of the tour.",
  },
  // a key hint only for the beats that have one (the others draw none); the phone's lookup has no key
  keys: { lookup: "On a computer you can also press Command (or Ctrl) and K together.", lookupPhone: null },
};
