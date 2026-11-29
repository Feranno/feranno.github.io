// ================================================================
// The 4Cs revision sheets: one page per C from the WRIT 340 handout.
// Used by 2026/4cs.html, the Letter to Yvonne page linked from Thoughts.
// Edit the words here; the page builds itself from them.
//
// Each page has
//   rows   "find & fix": what to search your draft for, the rule, the fix,
//          and a short edited example. A row with only `group` starts a group.
//   pairs  "before → after": sentences from the handout edited in place.
// Strings may use a little HTML: <code> for search terms, <del> for cut
// words, <ins> for added words, <i> for italics.
// ================================================================

export const FOURCS = [
  {
    id: "correctness",
    name: "Correctness",
    why: "Grammatically and logically sound sentences. Keep each claim as narrow as your evidence.",
    rows: [
      { group: "Grammar" },
      { find: "A “sentence” that starts <code>Because</code> <code>Since</code> <code>Although</code> <code>Which</code>, or has no main verb",
        rule: "Fragment", fix: "Join it to the sentence before, or give it a subject and verb.",
        ex: "…rejected<del>. Because</del> <ins>because</ins> the data could not be verified." },
      { find: "A comma before a new clause: <code>, it</code> <code>, this</code> <code>, they</code> <code>, however</code>",
        rule: "Comma splice", fix: "Comma + and/but/for/or/nor/so/yet, a semicolon, or a period.",
        ex: "…most popular model<del>,</del><ins>;</ins> it offers…" },
      { find: "Two full clauses with nothing between them (read it aloud)",
        rule: "Run-on", fix: "Same three fixes as a comma splice.",
        ex: "…model<ins>.</ins> <ins>It</ins> offers…" },
      { find: "<code>it</code> <code>they</code> <code>this</code> <code>which</code> after two nouns it could mean",
        rule: "Ambiguous pronoun", fix: "Name the noun, or restructure so only one fits.",
        ex: "…and analyze <del>it</del> <ins>the cluster</ins>." },
      { find: "<code>than</code> <code>compared to</code> <code>more than</code> <code>lower than</code>",
        rule: "Unclear comparison", fix: "Compare like with like; add <i>do</i> or <i>that of</i>.",
        ex: "lower than <ins>that of</ins> tin wiring" },
      { find: "Two or more modifiers stacked before a noun",
        rule: "Adjectives", fix: "Comma for separate qualities, hyphen for a compound, a phrase for a long string.",
        ex: "a variable<ins>-</ins>angle accessory" },
      { find: "<code>research</code> <code>evidence</code> <code>software</code> <code>engineering</code> <code>water</code> + <code>are</code>/<code>were</code>",
        rule: "Subject–verb agreement", fix: "Non-count nouns are singular.",
        ex: "The research<del>es were</del> <ins>was</ins> completed." },
      { find: "<code>company</code> <code>team</code> <code>group</code> <code>board</code> + <code>their</code>/<code>have</code>",
        rule: "Pronoun agreement", fix: "A collective noun takes <i>its</i> and <i>has</i>.",
        ex: "The team <del>have</del> <ins>has</ins> prepared <del>their</del> <ins>its</ins> reports." },
      { find: "<code>argued that … was</code>, or two past events in one sentence",
        rule: "Tense", fix: "Present for what’s still true; past perfect for the earlier of two past events.",
        ex: "…argued that Mars’s atmosphere <del>was</del> <ins>is</ins> salmon pink." },
      { group: "Logic" },
      { find: "Remarks about a person’s character next to their position",
        rule: "Ad hominem", fix: "Answer the argument and its evidence, not the person.",
        ex: "<del>She filed for bankruptcy twice.</del> <ins>Her plan’s cost estimate omits…</ins>" },
      { find: "<code>everybody knows</code> <code>no one wants you to know</code>, emotionally charged words",
        rule: "Ad populum", fix: "Replace the appeal with evidence.",
        ex: "<del>Everybody knows</del> <ins>[Data] suggests</ins> that…" },
      { find: "<code>either … or</code> <code>only two options</code>",
        rule: "Either/or", fix: "Name the options in between, or the conditions.",
        ex: "<del>only two options</del> <ins>a range of options</ins>, from appeasement to war" },
      { find: "<code>all</code> <code>every</code> <code>always</code> <code>never</code> <code>must</code> drawn from a few examples",
        rule: "Faulty generalization", fix: "Narrow the claim to what the examples show.",
        ex: "<del>I must just be bad at math.</del> <ins>Statistics is hard for me.</ins>" },
      { find: "<code>will lead to</code> <code>inevitably</code>, a chain of “then”s",
        rule: "Slippery slope", fix: "Show each causal link with evidence, or cut the chain.",
        ex: "<del>will</del> <ins>could</ins>, <ins>if [evidence]</ins>" },
      { find: "Your summary of the other side before you rebut it",
        rule: "Straw person", fix: "Restate their strongest version first.",
        ex: "<del>cyclists ignore traffic rules</del> <ins>cycling is sustainable, but…</ins>" },
      { group: "Support your reasoning with" },
      { find: "Key terms your argument depends on", rule: "Definitions",
        fix: "Define them, so your examples are truly comparable.", ex: "What counts as “prosperity”?" },
      { find: "Examples from another case", rule: "Apt comparisons",
        fix: "Show they’re similar enough (or, to rebut, different).", ex: "Were those countries’ economies alike?" },
      { find: "Claims about many cases", rule: "Statistics, testimony",
        fix: "Aggregate numbers for breadth; a witness for a vivid example.", ex: "GDP growth, standard of living" },
    ],
    pairs: [
      { title: "Fragment", lines: [
        { text: "The pressure loss caused by a worn gasket." },
        { text: "<ins>We identified</ins> the pressure loss caused by <del>a</del> <ins>the</ins> worn gasket." } ] },
      { title: "Comma splice, three fixes", lines: [
        { text: "The 909 printer is our most popular model<del>,</del><ins>, for</ins> it offers an unequaled blend of power and versatility." },
        { text: "…model<del>,</del><ins>;</ins> it offers…" },
        { text: "…model<del>,</del><ins>.</ins> <ins>It</ins> offers…" } ] },
      { title: "Ambiguous pronoun", lines: [
        { text: "Allophanate linkages<del> are</del><ins>, which are</ins> among the most important structural components of polyurethane elastomers<del>. They</del><ins>,</ins> act as cross-linking sites." } ] },
      { title: "Clear comparison", lines: [
        { text: "Trout eat more than minnows <ins>do</ins>." } ],
        note: "Without “do”, it can mean trout eat minnows and other food." },
      { title: "Long string of adjectives", lines: [
        { tag: "Before", text: "An operator-initiated default-prevention technique" },
        { tag: "After", text: "A technique initiated by the operator to prevent default" } ] },
      { title: "Agreement", lines: [
        { text: "The company is proud to announce <del>their</del> <ins>its</ins> new stock option plan." } ] },
      { title: "Tense", lines: [
        { text: "In 1992, McKay and his coauthors argued that the atmosphere of Mars <del>was</del> <ins>is</ins> salmon pink." },
        { text: "We <ins>had</ins> begun excavation when the foreman discovered the burial remains." } ] },
      { title: "Faulty generalization", lines: [
        { tag: "Before", text: "Our Olympic swim team didn’t win a single medal this year. I’m sure the gymnasts won’t do well either." },
        { tag: "After", text: "Our Olympic swim team didn’t win a single medal this year. <ins>That says little about the gymnasts, who train separately.</ins>" } ],
        note: "The handout gives only the “before” for fallacies; the “after” is an illustration." },
    ],
  },

  {
    id: "concision",
    name: "Concision",
    why: "Interrogate each word. Cut what adds nothing, but don’t go terse: revise only where it makes the point clearer.",
    rows: [
      { find: "<code>actually</code> <code>really</code> <code>basically</code> <code>kind of</code> <code>given</code> <code>certain</code>",
        rule: "Filler", fix: "Delete it if the sentence means the same without it.",
        ex: "Productivity <del>actually</del> depends on psychology." },
      { find: "<code>each and every</code> <code>first and foremost</code> <code>full and complete</code> <code>true and accurate</code>",
        rule: "Doubled words", fix: "Keep one of the pair.", ex: "<del>each and</del> every case" },
      { find: "<code>final outcome</code> <code>true facts</code> <code>completely eliminate</code> <code>still persists</code> <code>various different</code>",
        rule: "Redundant modifier", fix: "Drop the word the noun or verb already implies.", ex: "the <del>final</del> outcome" },
      { find: "<code>not many</code> <code>not often</code> <code>not allow</code> <code>not the same</code> <code>not stop</code>",
        rule: "Negative", fix: "Swap for the one-word affirmative, unless the negative is your point.",
        ex: "<del>not many</del> <ins>few</ins> · <del>not allow</del> <ins>prevent</ins>" },
      { find: "<code>talked about</code> <code>made available</code> <code>things</code> <code>aspects</code> <code>factors</code>",
        rule: "Vague words", fix: "Replace the phrase with one specific verb or noun.",
        ex: "<del>talked about several of the merits of</del> <ins>touted</ins>" },
      { find: "A sentence starting <code>This</code> or <code>It</code> that only adds a cause or detail",
        rule: "Combine", fix: "Fold it into its neighbour with <i>because</i>, <i>which</i> or a phrase.",
        ex: "…declined in March <ins>because</ins> heavy rain overloaded the plant." },
      { find: "<code>obviously</code> <code>clearly</code> <code>undoubtedly</code> <code>always</code> <code>prove</code> <code>it is clear that</code>",
        rule: "Intensifier", fix: "Hedge to match your evidence, or cut. Many readers push back on “obviously”.",
        ex: "<del>Americans</del> <ins>Some Americans</ins> believe…" },
      { find: "<code>may possibly</code> <code>might perhaps</code> <code>seems to suggest</code>",
        rule: "Stacked hedges", fix: "Keep one hedge, sized to what you know.",
        ex: "The scientist who <ins>claims</ins> he produced…" },
      { find: "<code>Now I’d like to</code> <code>The first thing to keep in mind</code> <code>It’s interesting to note</code> <code>Firstly</code>",
        rule: "Metadiscourse", fix: "State the point instead of announcing it.",
        ex: "<del>It’s interesting to note that</del> the results…" },
    ],
    pairs: [
      { title: "Delete words that mean little", lines: [
        { text: "Productivity <del>actually</del> depends on <del>certain factors that basically involve</del> psychology more than <ins>on</ins> technology<del> in particular</del>." } ] },
      { title: "Delete redundancies", lines: [
        { tag: "Before", text: "The relationship between the nature of salt water to fresh water in the Edgartown Great Pond that fluctuates often is extremely important to everyone including scientists, residents, and environmentalists on Martha’s Vineyard." },
        { tag: "After", text: "Many scientists, residents, and environmentalists on Martha’s Vineyard are concerned about the fluctuating salinity of Edgartown Great Pond." } ] },
      { title: "Change negatives to affirmatives", lines: [
        { text: "<del>not different</del> <ins>similar</ins> · <del>not notice</del> <ins>overlook</ins> · <del>not often</del> <ins>rarely</ins> · <del>not stop</del> <ins>continue</ins>" } ] },
      { title: "Use specific words", lines: [
        { text: "The politician <del>talked about several of the merits of</del> <ins>touted</ins> after-school programs in his speech. (14 → 8 words)" },
        { text: "Our website <del>has made available many of the things you can use for making a decision on</del> <ins>presents criteria for determining</ins> the best dentist. (20 → 9 words)" } ] },
      { title: "Combine sentences", lines: [
        { text: "Water quality in Hawk River declined in March<del>. This decline occurred</del> because <del>of the</del> heavy rainfall<del> that month. All the extra water</del> overloaded Tomlin County’s water treatment plant." } ] },
      { title: "Hedge to match the evidence", lines: [
        { tag: "Too much", text: "The man who claimed to be the scientist who says he may have produced the world’s first gene-edited babies…" },
        { tag: "Too little", text: "The scientist who produced the world’s first gene-edited babies…" },
        { tag: "Right", text: "The scientist who claims that he produced the world’s first gene-edited babies…" } ],
        note: "We know who he is and that he claims it; we don’t know whether the claim is true." },
      { title: "All of the above", lines: [
        { text: "Scientific research <del>generally</del> depends on <del>fully</del> accurate data <del>if it is to offer</del> <ins>to provide</ins> theories that <del>will allow us to</del> predict the future." } ] },
    ],
  },

  {
    id: "cohesion",
    name: "Cohesion",
    why: "A clear takeaway, delivered through a clear shape: overall, paragraph and sentence.",
    rows: [
      { group: "Sentences" },
      { find: "The sentence’s point arriving only at the end", rule: "Point first",
        fix: "Open with a short, concrete subject and a verb naming a specific action.",
        ex: "<ins>Orchard Hardware has significantly improved its services</ins> with a new sales initiative…" },
      { find: "An opening clause (<code>Since</code> <code>Although</code> <code>Because</code>…) longer than the main clause",
        rule: "Long introduction", fix: "Move the clause after the main clause.",
        ex: "First-year students should not load up their schedules <ins>because</ins> most undergraduates change majors…" },
      { find: "More than about eight words before the main verb", rule: "Long subject",
        fix: "Start with the core subject; move its description after the verb.",
        ex: "A company can earn its employees’ loyalty <ins>when it</ins> hires the best…" },
      { find: "Subject<code>,</code> a long clause<code>,</code> verb", rule: "Interrupted subject and verb",
        fix: "Move the interruption to the end.",
        ex: "Some scientists do not communicate easily with laypeople <ins>because</ins> they write…" },
      { group: "Paragraphs" },
      { find: "A first sentence that doesn’t say what the paragraph argues", rule: "Topic sentence",
        fix: "Rewrite it to state the paragraph’s point and tie it to your thesis.", ex: "" },
      { find: "The subject of every sentence in a paragraph. More than 4 different ones?", rule: "Topic strings",
        fix: "Keep 2–4. Cut tangents or start a new paragraph.", ex: "10 topics, 0 transitions → 4 topics, 3 transitions" },
      { find: "Consecutive sentences with no <code>however</code> <code>for example</code> <code>additionally</code> <code>therefore</code>",
        rule: "Transitions", fix: "Add a connective that names the relationship: contrast, addition, cause, example, degree.",
        ex: "<ins>However</ins>, educators can help students unlearn these traits." },
      { find: "A paragraph whose first sentence shares no word or idea with the last one", rule: "Head-to-tail",
        fix: "Echo a word or concept from the previous paragraph’s last sentence. Use sparingly.",
        ex: "…a true biological age. / The road to determining <ins>that age</ins>…" },
      { find: "A turn in direction, perspective or time with no signal", rule: "Shift transition",
        fix: "Open with a clause that sums up the last paragraph, then turn.",
        ex: "<ins>While the trees have carved out a niche…,</ins> they don’t have much room…" },
    ],
    pairs: [
      { title: "Point first", lines: [
        { tag: "Before", text: "A new sales initiative that has created a close integration between the garden and home products departments has made significant improvements to the services that Orchard Hardware offers." },
        { tag: "After", text: "Orchard Hardware has significantly improved its services with a new sales initiative that closely integrates the garden and home products departments." } ] },
      { title: "Long introduction", lines: [
        { tag: "Before", text: "Since most undergraduate students change their major fields of study at least once during their college careers, many more than once or even twice, first-year students who are not certain about the program of studies they want to pursue should not load up their schedules to meet requirements for a particular program." },
        { tag: "After", text: "First-year students should not load up their schedules with requirements for a particular program because most undergraduates change their major fields of study at least once or twice during their college careers." } ] },
      { title: "Long subject", lines: [
        { tag: "Before", text: "A company that focuses on hiring the best personnel and then trains them not just for the work they are hired to do but for higher-level jobs can earn the loyalty of its employees." },
        { tag: "After", text: "A company can earn the loyalty of its employees when it focuses on hiring the best personnel and then trains them not just for the work they are hired to do but for higher-level jobs." } ] },
      { title: "Interrupted subject and verb", lines: [
        { tag: "Before", text: "Some scientists, because they write in a style that is impersonal and filled with jargon, do not communicate easily with laypeople." },
        { tag: "After", text: "Some scientists do not easily communicate with laypeople because they write in a style that is impersonal and filled with jargon." } ] },
      { title: "Topic strings and transitions", lines: [
        { text: "Engineering educators often complain that some of the students who enter engineering classes already have certain traits<ins>, such as weak communication skills and an aversion to creativity,</ins> that they <ins>may have</ins> acquired in primary and secondary school. <ins>However, educators can help students unlearn these traits by advocating for a curriculum that includes communication and the arts. For example,</ins> students can <del>be retrained or even just be trained</del> <ins>improve their communication skills by taking courses in technical writing, public speaking and presentations</ins>…" } ],
        note: "10 topics and 0 transitions became 4 topics (educators, students, communication traits, courses) and 3 transitions." },
      { title: "Head-to-tail transition", lines: [
        { text: "…This leads us to the idea that our bodies may have <ins>a true biological age</ins>." },
        { text: "The road to determining <ins>that age</ins>, though, has not been a straight one." } ] },
      { title: "Shift transition", lines: [
        { text: "…indigenous San hunters hollowed out the branches to construct quivers, which is what gives the tree its common name." },
        { text: "<ins>While the trees have carved out an impressive niche in this extreme environment, they don’t have a lot of wiggle room within it.</ins> Quiver trees are surprisingly sensitive to changing conditions…" } ] },
    ],
  },

  {
    id: "clarity",
    name: "Clarity",
    why: "Words your reader knows, characters as subjects, actions as verbs. Clear is not the same as simple-minded.",
    rows: [
      { find: "An abstract subject (<code>hopes</code> <code>plan</code> <code>concern</code> <code>reliance</code>) while the people acting come later or not at all",
        rule: "Characters as subjects", fix: "Make the people doing the action the subject.",
        ex: "<del>Hopes for an agreement were dimmed</del> <ins>Countries pushing for an agreement saw their hopes dim</ins>" },
      { find: "Nouns ending <code>-tion</code> <code>-ment</code> <code>-ance</code> <code>-ence</code> <code>-ity</code> <code>-al</code>, and <code>the making of</code>",
        rule: "Nominalization", fix: "Turn the noun back into a verb and name who does it.",
        ex: "<del>a reduction in the need</del> <ins>manufacturers reduce</ins>" },
      { find: "<code>There is</code> <code>There has been</code> … <code>by</code>",
        rule: "Hidden actor", fix: "Start with the actor and the verb.",
        ex: "<del>There has been a major breakthrough by researchers</del> <ins>Researchers have made a major breakthrough</ins>" },
      { find: "<code>is being</code> <code>was</code> <code>were</code> + past participle, with no <code>by</code>",
        rule: "Passive voice", fix: "Use active voice when the actor matters.",
        ex: "<del>A plan… is being pushed forward</del> <ins>Governor Newsom is pushing forward a plan</ins>" },
      { find: "Terms an outside reader wouldn’t know", rule: "Jargon",
        fix: "Define it on first use, or use a plainer word.", ex: "" },
      { find: "<code>This</code> <code>These</code> + a noun that sums up the last sentence", rule: "Keep it",
        fix: "A nominalization that refers back builds cohesion. Leave it.",
        ex: "<i>This decision</i> will lead to certain disaster." },
      { find: "A noun that stands for the verb’s object", rule: "Keep it",
        fix: "Shorter than spelling out the clause.", ex: "<del>what she requested</del> <ins>her request</ins>" },
      { find: "A run of very short, choppy sentences", rule: "Clarity, not simplemindedness",
        fix: "Combine them so the relationships between ideas show.", ex: "" },
    ],
    pairs: [
      { title: "Characters as subjects", lines: [
        { tag: "Before", text: "A controversial plan to build a 45-mile water tunnel beneath the Sacramento-San Joaquin River Delta is being pushed forward." },
        { tag: "After", text: "Governor Gavin Newsom and his administration are pushing forward with a controversial plan to build a 45-mile water tunnel beneath the Sacramento-San Joaquin River Delta." } ] },
      { title: "Nominalizations into verbs", lines: [
        { tag: "Before", text: "The ease of set up and portability of these new robots can lead to a reduction in the need for companies to make heavy investments in tools and structures bolted to the floor." },
        { tag: "After", text: "Manufacturers can easily set up and move these new robots and thereby reduce heavy investments in tools and structures bolted to the floor." } ] },
      { title: "“There is … by”", lines: [
        { text: "<del>Currently there is a reliance by</del> <ins>Current</ins> data storage approaches <ins>rely</ins> on electric circuits or magnetic metal plates to record and reproduce data." } ] },
      { title: "Two nominalizations at once", lines: [
        { tag: "Before", text: "Any departures by researchers from the established protocols of the journal may lead to a retraction of the article by the journal’s editorial board." },
        { tag: "After", text: "If researchers depart from the journal’s established protocols, its editorial board may retract the article." } ] },
      { title: "Actor and action in one sentence", lines: [
        { tag: "Before", text: "The successful implementation of a new curriculum depends on the cooperation of faculty with students in setting achievable goals within a reasonable time." },
        { tag: "After", text: "Faculty can successfully implement a new curriculum only if they cooperate with students to set achievable goals within a reasonable time." } ],
        note: "The handout lists this as an exercise without an answer; the “after” is a model answer." },
    ],
  },
];

// Build one C's sheet as DOM: a "find & fix" list, then "before → after".
// `doc` is the document to build in.
export function buildSheet(doc, page) {
  const el = (tag, cls, html) => {
    const e = doc.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;      // our own strings above, never visitor input
    return e;
  };
  const wrap = el("div", "fourcs-sheet");
  wrap.append(el("p", "fourcs-why", page.why));

  wrap.append(el("h3", "fourcs-part", "Find &amp; fix"));
  const list = el("dl", "fourcs-rows");
  for (const row of page.rows) {
    if (row.group) { list.append(el("div", "fourcs-group", row.group)); continue; }
    const item = el("div", "fourcs-row");
    item.append(el("dt", "fourcs-rule", row.rule));
    const dd = el("dd", "fourcs-body");
    dd.append(el("p", "fourcs-find", `<span class="fourcs-label">Look for</span> <span class="fourcs-text">${row.find}</span>`));
    dd.append(el("p", "fourcs-fix", `<span class="fourcs-label">Fix</span> <span class="fourcs-text">${row.fix}</span>`));
    if (row.ex) dd.append(el("p", "fourcs-ex", row.ex));
    item.append(dd);
    list.append(item);
  }
  wrap.append(list);

  wrap.append(el("h3", "fourcs-part", "Before → after"));
  const pairs = el("div", "fourcs-pairs");
  for (const pair of page.pairs) {
    const box = el("div", "fourcs-pair");
    box.append(el("h4", null, pair.title));
    for (const line of pair.lines) {
      const p = el("p", line.tag ? "fourcs-line has-tag" : "fourcs-line");
      if (line.tag) p.append(el("span", "fourcs-tag", line.tag), " ");
      p.append(el("span", "fourcs-text", line.text));
      box.append(p);
    }
    if (pair.note) box.append(el("p", "fourcs-note", pair.note));
    pairs.append(box);
  }
  wrap.append(pairs);
  return wrap;
}
