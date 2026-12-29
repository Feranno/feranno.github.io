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
  captions: { projects: "", links: "", year: "", page2: "", open: "", close: "", lookup: "", thoughts: "", imagination: "", views: "", lists: "", home: "" },
  // a key hint for the beats that have a key; a phone's lookup beat has its own
  keys: { lookup: "", lookupPhone: "", thoughts: "" },
};
