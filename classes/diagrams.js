// ================================================================
// DIAGRAMS for classes/index.html, drawn by hand in the Excalidraw look.
//
// Each <figure class="sketch" data-diagram="name"> on the page gets the
// drawing of that name from DRAWINGS below. They're drawn with rough.js
// (the library Excalidraw itself draws with), loaded just before this file.
// Colors come from the page's CSS (.ink, .soft, .accent, .fill), so the
// drawings follow the ☀ light / ☾ midnight switch without redrawing.
// Every label is taken from the notes on the page.
//
// A drawing is { w, h, draw(d) }: w × h is its coordinate space, and d
// has the pen: d.box, d.oval, d.arrow, d.curve, d.line, d.text, d.dot.
// ================================================================
(() => {
  if (!window.rough) return;                       // the CDN didn't load: no diagrams, text still reads
  const NS = "http://www.w3.org/2000/svg";
  const CHAR = 0.55;                               // the sans stack average character width, in font sizes

  // Split a label into lines that fit `width` px at `size`
  function wrap(str, width, size) {
    const max = Math.max(4, Math.floor(width / (size * CHAR)));
    const lines = [];
    let line = "";
    for (const word of String(str).split(" ")) {
      if (line && (line + " " + word).length > max) { lines.push(line); line = word; }
      else line = line ? line + " " + word : word;
    }
    if (line) lines.push(line);
    return lines;
  }

  function pen(svg, seed) {
    const rc = rough.svg(svg);
    const base = { seed, roughness: 1.1, bowing: 1.1, strokeWidth: 1.5 };
    const put = (node, cls) => { node.setAttribute("class", cls); svg.append(node); return node; };

    const d = {
      // text(x, y, "label", { size, cls, anchor, width }): wraps to `width`, centered on y
      text(x, y, str, { size = 19, cls = "", anchor = "middle", width = 0 } = {}) {
        const lines = width ? wrap(str, width, size) : [String(str)];
        const lh = size * 1.18;
        const t = document.createElementNS(NS, "text");
        t.setAttribute("x", x);
        t.setAttribute("text-anchor", anchor);
        t.setAttribute("font-size", size);
        if (cls) t.setAttribute("class", cls);
        const top = y - ((lines.length - 1) * lh) / 2;
        lines.forEach((ln, i) => {
          const span = document.createElementNS(NS, "tspan");
          span.setAttribute("x", x);
          span.setAttribute("y", top + i * lh);
          span.setAttribute("dominant-baseline", "middle");
          span.textContent = ln;
          t.append(span);
        });
        svg.append(t);
        return lines.length * lh;
      },
      // box(x, y, w, h, title, sub, { accent, fill, soft, dashed, size })
      box(x, y, w, h, title, sub, o = {}) {
        if (o.fill) put(rc.rectangle(x, y, w, h, { ...base, stroke: "none", fill: "#000", fillStyle: "hachure", hachureGap: 8, fillWeight: 1.2 }), o.soft ? "fillsoft" : "fill");
        put(rc.rectangle(x, y, w, h, { ...base, strokeLineDash: o.dashed ? [7, 6] : undefined }), o.accent ? "accent" : o.soft ? "soft" : "ink");
        d.label(x + w / 2, y + h / 2, w - 18, title, sub, o);
      },
      oval(cx, cy, w, h, title, sub, o = {}) {
        if (o.fill) put(rc.ellipse(cx, cy, w, h, { ...base, stroke: "none", fill: "#000", fillStyle: "hachure", hachureGap: 8, fillWeight: 1.2 }), "fill");
        put(rc.ellipse(cx, cy, w, h, base), o.accent ? "accent" : o.soft ? "soft" : "ink");
        d.label(cx, cy, w * 0.78, title, sub, o);
      },
      // A title and an optional smaller line under it, centered together on (x, y)
      label(x, y, width, title, sub, o = {}) {
        const ts = o.size ?? 20, ss = o.subSize ?? 15;
        const tl = title ? wrap(title, width, ts).length * ts * 1.18 : 0;
        const sl = sub ? wrap(sub, width, ss).length * ss * 1.18 : 0;
        const gap = title && sub ? 4 : 0;
        const top = y - (tl + gap + sl) / 2;
        if (title) d.text(x, top + tl / 2, title, { size: ts, width, cls: o.accent ? "accent" : "" });
        if (sub) d.text(x, top + tl + gap + sl / 2, sub, { size: ss, width, cls: "soft" });
      },
      line(x1, y1, x2, y2, o = {}) {
        put(rc.line(x1, y1, x2, y2, { ...base, strokeLineDash: o.dashed ? [6, 6] : undefined }), o.accent ? "accent" : o.soft ? "soft" : "ink");
      },
      head(x1, y1, x2, y2, o = {}) {
        const a = Math.atan2(y2 - y1, x2 - x1), len = 12, spread = 0.45;
        for (const s of [-spread, spread]) {
          put(rc.line(x2, y2, x2 - len * Math.cos(a + s), y2 - len * Math.sin(a + s), { ...base, roughness: 0.6 }), o.accent ? "accent" : o.soft ? "soft" : "ink");
        }
      },
      arrow(x1, y1, x2, y2, o = {}) { d.line(x1, y1, x2, y2, o); d.head(x1, y1, x2, y2, o); },
      // curve([[x, y], ...]) through the points, with an arrowhead at the end
      curve(points, o = {}) {
        put(rc.curve(points, { ...base, strokeLineDash: o.dashed ? [6, 6] : undefined }), o.accent ? "accent" : o.soft ? "soft" : "ink");
        if (o.arrow !== false) {
          const [p, q] = points.slice(-2);
          d.head(p[0], p[1], q[0], q[1], o);
        }
      },
      path(points, o = {}) {
        put(rc.linearPath(points, { ...base, strokeLineDash: o.dashed ? [6, 6] : undefined }), o.accent ? "accent" : o.soft ? "soft" : "ink");
      },
      dot(x, y, o = {}) {
        put(rc.circle(x, y, o.r ?? 9, { ...base, fill: "#000", fillStyle: "solid", stroke: "none" }), o.accent ? "accent-dot" : "ink-dot");
        const node = svg.lastChild;
        node.querySelectorAll("path").forEach((p) => { p.style.fill = o.accent ? "var(--accent)" : "var(--text)"; p.style.stroke = "none"; });
      },
    };
    return d;
  }

  // A loop of four boxes around a center: top, right, bottom, left, clockwise
  function loop4(d, labels, center, o = {}) {
    const W = 230, H = 72;
    const pos = [[360, 46], [592, 172], [360, 298], [128, 172]];
    pos.forEach(([x, y], i) => d.box(x - W / 2, y - H / 2, W, H, labels[i], null, { size: 18, accent: i === 0 && o.firstAccent }));
    d.curve([[478, 40], [560, 70], [600, 132]]);
    d.curve([[600, 212], [560, 280], [478, 306]]);
    d.curve([[242, 306], [160, 280], [120, 212]]);
    d.curve([[120, 132], [160, 70], [242, 40]]);
    if (center) d.text(360, 172, center, { size: 17, cls: "soft", width: 230 });
  }

  const DRAWINGS = {
    // THTR 197
    outsider: { w: 720, h: 150, draw(d) {
      const items = [
        ["an outsider", "alien · Barbie · Elf · Encino Man · Mr. Bean"],
        ["breaks a rule", "one ingrained in us"],
        ["tension", "we see the imbalance"],
        ["laughter", null],
      ];
      items.forEach(([t, s], i) => {
        const x = 8 + i * 182;
        d.box(x, 25, 158, 100, t, s, { accent: i === 3, fill: i === 3 });
        if (i < 3) d.arrow(x + 162, 75, x + 180, 75);
      });
    } },
    humor: { w: 720, h: 300, draw(d) {
      d.oval(360, 48, 210, 70, "why we laugh", null, { size: 21 });
      const theories = [
        ["Superiority", "Plato, Hobbes: lift the joke-teller up, put others down"],
        ["Incongruity", "Bergson: expose the rigid mind"],
        ["Relief", "Freud: release what we repress"],
      ];
      theories.forEach(([t, s], i) => {
        const x = 12 + i * 240;
        d.box(x, 150, 216, 128, t, s, { accent: true, size: 22, subSize: 16 });
        d.line(360 + (i - 1) * 60, 84, x + 108, 148, { soft: true });
      });
    } },
    negritude: { w: 720, h: 270, draw(d) {
      d.oval(360, 128, 150, 96, "the object", null, { fill: true, accent: true, size: 19 });
      d.box(12, 58, 220, 140, "Intuition", "takes it, turns it over in his hands, touches it, feels it", { accent: true, size: 22 });
      d.box(488, 58, 220, 140, "Intellect", "keeps it at a distance, immobilizes it, dissects it", { size: 22 });
      d.arrow(236, 128, 282, 128, { accent: true });
      d.line(486, 128, 438, 128, { dashed: true, soft: true });
      d.text(460, 104, "distance", { size: 13, cls: "soft" });
      d.text(122, 226, "African reason", { size: 15, cls: "soft" });
      d.text(598, 226, "European reason", { size: 15, cls: "soft" });
      d.text(360, 255, "Senghor, drawing on Bergson's intuition vs intelligence", { size: 15, cls: "soft" });
    } },

    // MATH 395
    exercise: { w: 720, h: 190, draw(d) {
      d.box(12, 22, 310, 146, "Exercise", "you're given the technique or theorem: use it", { soft: true, size: 23 });
      d.box(398, 22, 310, 146, "Problem", "you've never seen it: wrestle, brainstorm, build an argument", { accent: true, fill: true, size: 23 });
      d.text(360, 95, "vs", { size: 20, cls: "soft" });
    } },
    practice: { w: 720, h: 320, draw(d) {
      const nodes = [[360, 52, "hundreds of exercises and problems"], [570, 250, "an internal map of techniques"], [150, 250, "shorter search time"]];
      nodes.forEach(([x, y, t], i) => d.box(x - 112, y - 38, 224, 76, t, null, { size: 18, accent: i === 1 }));
      d.curve([[472, 70], [560, 110], [585, 206]]);
      d.curve([[455, 268], [360, 290], [265, 268]]);
      d.curve([[138, 206], [160, 110], [246, 70]]);
      d.text(360, 175, "the deeper structure beneath the patterns", { size: 16, cls: "soft", width: 200 });
    } },
    flywheel: { w: 720, h: 344, draw(d) {
      loop4(d, [
        "students place in the Putnam top 500",
        "tech and quant firms, donors and sponsors notice",
        "more funding for the school",
        "strong high-school competitors want to go here",
      ], "a group of students solving problems together", { firstAccent: true });
    } },

    // IR 101
    selfhelp: { w: 720, h: 260, draw(d) {
      d.box(220, 14, 280, 76, "threatened by another state", "no world government, no policeman", { size: 19 });
      const choices = ["concede", "get stronger", "get a powerful friend"];
      choices.forEach((c, i) => {
        const x = 12 + i * 240;
        d.box(x, 170, 216, 70, c, null, { accent: i > 0, size: 21 });
        d.arrow(360 + (i - 1) * 40, 94, x + 108, 166, { soft: true });
      });
    } },
    paradox: { w: 720, h: 344, draw(d) {
      loop4(d, [
        "you get stronger to defend yourself",
        "neighbors can't tell friend from foe",
        "they get stronger too",
        "you feel more threatened",
      ], "the stronger you get, the more vulnerable you are", { firstAccent: true });
    } },

    // ECON 351
    conditions: { w: 720, h: 240, draw(d) {
      ["market power", "knowledge of willingness to pay", "the ability to prevent resale"].forEach((t, i) => {
        const x = 12 + i * 240;
        d.box(x, 14, 216, 76, t, null, { size: 19 });
        d.arrow(x + 108, 94, 360 + (i - 1) * 50, 162, { soft: true });
      });
      d.box(220, 166, 280, 60, "price discrimination", null, { accent: true, fill: true, size: 21 });
      d.text(600, 140, "all three", { size: 15, cls: "soft" });
    } },
    airfare: { w: 720, h: 320, draw(d) {
      const X = (days) => 90 + ((300 - days) / 300) * 590;
      const Y = (usd) => 270 - ((usd - 900) / 1200) * 230;
      d.line(80, 270, 690, 270, { soft: true });
      d.line(80, 270, 80, 24, { soft: true });
      d.text(385, 306, "days before departure", { size: 15, cls: "soft" });
      d.text(30, 150, "fare", { size: 15, cls: "soft" });
      [300, 171, 50, 0].forEach((t) => d.text(X(t), 286, String(t), { size: 14, cls: "soft" }));
      d.line(X(50), 268, X(50), 60, { dashed: true, soft: true });
      d.text(X(50) - 8, 46, "climbs sharply from ~50 days out", { size: 15, cls: "soft", anchor: "end" });
      d.path([[X(300), Y(1200)], [X(171), Y(1004)]], { accent: true });
      d.path([[X(171), Y(1004)], [X(0), Y(1961)]], { accent: true, dashed: true });   // only three fares are known
      d.dot(X(300), Y(1200), { accent: true });
      d.dot(X(171), Y(1004), { accent: true });
      d.dot(X(0), Y(1961), { accent: true });
      d.text(X(300) + 12, Y(1200) - 20, "$1,200", { size: 17, anchor: "start" });
      d.text(X(171) + 10, Y(1004) - 24, "$1,004, the lowest", { size: 17, anchor: "start" });
      d.text(X(0) - 14, Y(1961), "$1,961", { size: 17, anchor: "end" });
    } },
    degrees: { w: 720, h: 230, draw(d) {
      const cols = [
        ["1st degree", "each customer's willingness to pay", "eBay auctions"],
        ["2nd degree", "different prices for different quantities", "Costco's 24-pack"],
        ["3rd degree", "different prices for different groups", "Target: the app at home vs. near the store"],
      ];
      cols.forEach(([t, s, ex], i) => {
        const x = 12 + i * 240;
        d.box(x, 12, 216, 204, null, null, { accent: i === 0 });
        d.text(x + 108, 44, t, { size: 23, cls: "accent" });
        d.text(x + 108, 104, s, { size: 17, width: 190 });
        d.text(x + 108, 172, ex, { size: 16, width: 190, cls: "soft" });
      });
    } },

    // BUAD 305
    wells: { w: 720, h: 420, draw(d) {
      const ground = 120, perM = 2.2;
      d.line(20, ground, 700, ground);
      // houses over the community wells, a plant over FEMSA's
      [130, 210, 290].forEach((x) => {
        d.path([[x - 20, ground], [x - 20, ground - 24], [x, ground - 40], [x + 20, ground - 24], [x + 20, ground]], { soft: true });
        d.line(x, ground, x, ground + 25 * perM, { accent: false });
      });
      d.box(470, ground - 46, 110, 46, null, null, { soft: true });
      d.line(560, ground - 46, 560, ground - 70, { soft: true });
      d.line(525, ground, 525, ground + 125 * perM, { accent: true });
      d.text(210, ground + 25 * perM + 22, "community wells: 25 m", { size: 18 });
      d.text(545, ground + 125 * perM + 14, "FEMSA: 125 m", { size: 19, cls: "accent", anchor: "start" });
      d.text(600, ground - 24, "bottling plant", { size: 15, cls: "soft", anchor: "start" });
      d.text(210, ground - 56, "San Felipe Ecatepec", { size: 15, cls: "soft" });
      [0, 25, 50, 75, 100, 125].forEach((m) => {
        d.line(36, ground + m * perM, 46, ground + m * perM, { soft: true });
        d.text(30, ground + m * perM, `${m}`, { size: 13, cls: "soft", anchor: "end" });
      });
      d.text(42, ground - 16, "m", { size: 13, cls: "soft" });
    } },
    portfolio: { w: 720, h: 370, draw(d) {
      d.box(12, 8, 330, 48, "Coca-Cola", null, { size: 22, accent: true });
      d.box(378, 8, 330, 48, "PepsiCo", null, { size: 22 });
      const rows = [
        ["sodas", "Coca-Cola, Diet Coke, Coca-Cola Zero, Sprite, Fanta", "Pepsi, Diet Pepsi, Mountain Dew"],
        ["water, juice, sports drinks, coffee", "Dasani, Minute Maid, Simply Orange, Powerade, Smartwater", "Gatorade, Aquafina, Starbucks bottled coffee"],
        ["snacks", null, "Lay's, Tostitos, Quaker Oats"],
      ];
      rows.forEach(([label, coke, pepsi], i) => {
        const y = 96 + i * 82;
        d.text(360, y - 14, label, { size: 15, cls: "soft" });
        if (coke) d.box(12, y, 330, 58, null, coke, { subSize: 16 });
        else d.box(12, y, 330, 58, null, "none", { subSize: 16, dashed: true, soft: true });
        d.box(378, y, 330, 58, null, pepsi, { subSize: 16 });
      });
      d.text(360, 352, "other direct competitors: Dr Pepper · Red Bull", { size: 16, cls: "soft" });
    } },

    // BUAD 307
    samples: { w: 720, h: 320, draw(d) {
      const X = (n) => 90 + ((Math.log10(n) - 1) / 3) * 580;
      const Y = (pct) => 270 - (pct / 32) * 230;
      d.line(80, 270, 690, 270, { soft: true });
      d.line(80, 270, 80, 24, { soft: true });
      [10, 100, 1000, 10000].forEach((n) => d.text(X(n), 288, n.toLocaleString("en-US"), { size: 14, cls: "soft" }));
      [0, 10, 20, 30].forEach((p) => d.text(70, Y(p), `±${p}%`, { size: 13, cls: "soft", anchor: "end" }));
      d.text(385, 310, "people polled", { size: 15, cls: "soft" });
      const pts = [];
      for (let e = 1; e <= 4.001; e += 0.125) { const n = 10 ** e; pts.push([X(n), Y(98 / Math.sqrt(n))]); }
      d.curve(pts, { accent: true, arrow: false });
      d.dot(X(1067), Y(3), { accent: true });
      d.text(X(1067) + 14, Y(3) - 34, "a little over 1,000 → ±3%", { size: 18, anchor: "start" });
      d.text(X(30), Y(26), "small samples: wide margins", { size: 16, cls: "soft", anchor: "start" });
    } },
    variance: { w: 720, h: 280, draw(d) {
      const base = 230;
      const bell = (mu, sd, peak) => {
        const pts = [];
        for (let x = 60; x <= 700; x += 10) pts.push([x, base - peak * Math.exp(-((x - mu) ** 2) / (2 * sd * sd))]);
        return pts;
      };
      d.line(50, base, 700, base, { soft: true });
      d.text(375, 262, "how good the meal is", { size: 15, cls: "soft" });
      d.curve(bell(470, 105, 70), { soft: true, arrow: false });
      d.curve(bell(320, 32, 190), { accent: true, arrow: false });
      d.text(340, 26, "McDonald's: low variance, never disappointed", { size: 17, cls: "accent", anchor: "start" });
      d.text(560, 140, "Michelin: higher average, more variance", { size: 17, cls: "soft", width: 220 });
    } },

    datamining: { w: 720, h: 150, draw(d) {
      d.box(8, 30, 200, 92, "20 million shoppers a day", "Walmart's receipts", { size: 18 });
      d.arrow(212, 76, 254, 76);
      d.box(258, 30, 180, 92, "a random half", "to build the model", { size: 18 });
      d.arrow(442, 76, 484, 76);
      d.box(488, 18, 224, 116, "correlations", "items bought together · seasonal patterns · customer segments", { size: 19, accent: true });
    } },
    openclosed: { w: 720, h: 200, draw(d) {
      d.box(12, 14, 316, 150, "Closed", "“Which is most important with auto insurance? Price, coverage, customer service.”", { size: 22, subSize: 16 });
      d.box(392, 14, 316, 150, "Open-ended", "“What is the most important thing when selecting an insurance carrier?”", { size: 22, subSize: 16, accent: true });
      d.text(550, 186, "many people skip it: more effort", { size: 15, cls: "soft" });
    } },
    branching: { w: 720, h: 190, draw(d) {
      d.box(12, 60, 180, 70, "first question", null, { size: 19 });
      [["answer A", "path A", 30], ["answer B", "path B", 120]].forEach(([a, p, y]) => {
        d.arrow(196, 95, 300, y + 25, { soft: true });
        d.text(250, y + (y < 60 ? 22 : 40), a, { size: 14, cls: "soft" });
        d.box(304, y, 180, 50, p, null, { size: 18, accent: true });
        d.arrow(488, y + 25, 540, y + 25, { soft: true });
        d.text(548, y + 25, "relevant questions", { size: 15, cls: "soft", anchor: "start" });
      });
    } },
    signals: { w: 720, h: 330, draw(d) {
      d.oval(300, 165, 210, 90, "a costly signal", null, { accent: true, fill: true, size: 21 });
      d.arrow(408, 165, 520, 165, { accent: true });
      d.box(524, 130, 180, 70, "trust", null, { size: 22, accent: true });
      const around = [
        [110, 36, "4 years of The Knowledge"], [300, 30, "a fortune on a wedding"],
        [80, 165, "hundreds of little rituals"], [110, 294, "expensive packaging"],
        [300, 300, "an absurd invitation"], [500, 286, "petals that also draw herbivores"],
        [500, 44, "a jewel worth stealing"],
      ];
      around.forEach(([x, y, t]) => {
        d.text(x, y, t, { size: 16, width: 170 });
        const dx = 300 - x, dy = 165 - y, len = Math.hypot(dx, dy);
        if (len > 60) d.line(x + dx * 0.32, y + dy * 0.32, 300 - dx * (105 / len) * 0.95, 165 - dy * (45 / len) * 0.95, { soft: true });
      });
    } },
    context: { w: 720, h: 190, draw(d) {
      d.box(12, 14, 316, 150, "Narrow context", "the “school math” problem: suits computation", { size: 22, subSize: 16, soft: true });
      d.box(392, 14, 316, 150, "Wide context", "the real-life problem: we're instinctively better at it, computers find it hard", { size: 22, subSize: 16, accent: true });
    } },
    bees: { w: 720, h: 250, draw(d) {
      const land = [[20, 220], [90, 200], [170, 120], [250, 196], [330, 210], [430, 170], [540, 60], [640, 160], [700, 210]];
      d.curve(land, { arrow: false });
      d.dot(170, 112, { accent: false });
      d.text(120, 56, "the hive: a local maximum", { size: 17 });
      d.dot(540, 52, { accent: true });
      d.text(540, 22, "a fresh source of food", { size: 17, cls: "accent" });
      d.curve([[190, 100], [360, 40], [520, 52]], { accent: true, dashed: true });
      d.text(360, 92, "rogue bees", { size: 16, cls: "accent" });
    } },
    cancer: { w: 720, h: 150, draw(d) {
      const steps = [["chemical 1", null], ["cells develop immunity", "and an Achilles heel"], ["chemical 2", "aimed at the heel"]];
      steps.forEach(([t, s], i) => {
        const x = 12 + i * 240;
        d.box(x, 30, 210, 90, t, s, { size: 19, accent: i === 2, fill: i === 2 });
        if (i < 2) d.arrow(x + 214, 75, x + 236, 75);
      });
    } },
    ebay: { w: 720, h: 280, draw(d) {
      d.line(80, 240, 680, 240, { soft: true });
      d.line(80, 240, 80, 20, { soft: true });
      d.text(380, 266, "seller rating", { size: 15, cls: "soft" });
      d.text(40, 130, "buyer confidence", { size: 15, cls: "soft", width: 70 });
      const pts = [];
      for (let i = 0; i <= 20; i++) { const t = i / 20; pts.push([90 + t * 570, 232 - 200 * Math.pow(t, 6)]); }
      d.curve(pts, { accent: true, arrow: false });
      d.line(590, 240, 590, 30, { dashed: true, soft: true });
      d.text(580, 60, "a slight dip", { size: 16, anchor: "end" });
      d.text(380, 190, "trust is nonlinear", { size: 16, cls: "soft" });
    } },
    blame: { w: 720, h: 200, draw(d) {
      d.box(12, 65, 180, 70, "flight delayed three hours", null, { size: 17 });
      d.arrow(196, 85, 290, 45, { soft: true });
      d.arrow(196, 115, 290, 155, { soft: true });
      d.box(294, 14, 150, 56, "from JFK", null, { size: 19 });
      d.box(294, 130, 150, 56, "from Newark", null, { size: 19, accent: true });
      d.arrow(448, 42, 500, 42, { soft: true });
      d.arrow(448, 158, 500, 158, { accent: true });
      d.text(508, 42, "your boss blames the airline", { size: 17, anchor: "start" });
      d.text(508, 158, "your boss blames you", { size: 17, anchor: "start", cls: "accent" });
    } },

    // BUAD 302
    credibility: { w: 720, h: 300, draw(d) {
      d.line(360, 90, 205, 210, { soft: true });
      d.line(360, 90, 515, 210, { soft: true });
      d.line(290, 232, 430, 232, { soft: true });
      d.oval(360, 60, 230, 92, "Competence", "knowledge, skills, track record", { size: 21 });
      d.oval(170, 232, 230, 92, "Caring", "listening, empathy", { size: 21 });
      d.oval(550, 232, 230, 92, "Character", "honesty, integrity, follow-through", { size: 21, accent: true });
      d.text(550, 290, "hardest to rebuild", { size: 15, cls: "accent" });
      d.text(360, 168, "all three required", { size: 16, cls: "soft" });
    } },
    ei: { w: 720, h: 160, draw(d) {
      const steps = [
        ["self-awareness", "recognize your emotions"],
        ["self-management", "control impulses, adapt"],
        ["social awareness", "read others' emotions"],
        ["relationship management", "build connections, influence"],
      ];
      steps.forEach(([t, s], i) => {
        const x = 8 + i * 182;
        d.box(x, 26, 158, 112, t, s, { size: 18, accent: i === 3 });
        if (i < 3) d.arrow(x + 162, 82, x + 180, 82);
      });
      d.text(10, 10, "in order", { size: 14, cls: "soft", anchor: "start" });
    } },
    badnews: { w: 720, h: 230, draw(d) {
      const row = (y, label, when, steps) => {
        d.text(70, y + 18, label, { size: 21 });
        d.text(70, y + 50, when, { size: 13, cls: "soft", width: 120 });
        steps.forEach((s, i) => {
          const x = 160 + i * 140;
          d.box(x, y, 116, 52, s, null, { size: 18, accent: s === "news", fill: s === "news" });
          if (i < steps.length - 1) d.arrow(x + 120, y + 26, x + 136, y + 26);
        });
      };
      row(24, "Direct", "urgent, or they prefer it", ["news", "reason", "way forward"]);
      row(140, "Indirect", "the relationship is critical", ["buffer", "news", "reason", "way forward"]);
    } },
    learner: { w: 720, h: 240, draw(d) {
      d.box(12, 14, 300, 176, "Judger", "“Why are they so wrong?” Assumes bad intent. Defensive, win-lose.", { soft: true, size: 23, subSize: 16 });
      d.box(408, 14, 300, 176, "Learner", "“What can I learn? What are they seeing that I'm not?” Assumes positive intent. Win-win.", { accent: true, size: 23, subSize: 16 });
      d.arrow(318, 102, 400, 102, { accent: true });
      d.text(360, 222, "“Am I in judger mode right now?”", { size: 17, cls: "soft" });
    } },
    presentation: { w: 720, h: 200, draw(d) {
      d.box(40, 20, 64, 60, "open", null, { size: 15, accent: true });
      d.box(104, 20, 512, 60, "body: three main points", null, { size: 19 });
      d.box(616, 20, 64, 60, "close", null, { size: 15, accent: true });
      d.text(72, 96, "10%", { size: 14, cls: "soft" });
      d.text(360, 96, "80%", { size: 14, cls: "soft" });
      d.text(648, 96, "10%", { size: 14, cls: "soft" });
      d.text(40, 128, "hook → credibility → preview", { size: 16, anchor: "start" });
      d.text(360, 156, "chronological · problem-solution · comparison · spatial", { size: 16 });
      d.text(680, 184, "summary → call to action → memorable close", { size: 16, anchor: "end" });
    } },
    safety: { w: 720, h: 180, draw(d) {
      d.box(12, 40, 200, 120, "Silence", "masking · avoiding · withdrawing", { soft: true, size: 22 });
      d.oval(360, 100, 200, 110, "Dialogue", "safety: mutual purpose and respect", { accent: true, fill: true, size: 22 });
      d.box(508, 40, 200, 120, "Violence", "controlling · labeling · attacking", { soft: true, size: 22 });
      d.arrow(258, 100, 218, 100, { soft: true });
      d.arrow(462, 100, 502, 100, { soft: true });
    } },
  };

  let n = 0;
  for (const fig of document.querySelectorAll(".sketch[data-diagram]")) {
    const drawing = DRAWINGS[fig.dataset.diagram];
    const svg = fig.querySelector("svg");
    if (!drawing || !svg) continue;
    svg.setAttribute("viewBox", `0 0 ${drawing.w} ${drawing.h}`);
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", fig.querySelector("figcaption")?.textContent || fig.dataset.diagram);
    drawing.draw(pen(svg, 7 + (n++ * 13)));
  }
})();
