// beyond-tinygpu, one clock at a time. Every `set` is a nonblocking assignment: all of
// them land together at the end of the clock, the way <= does in always_ff.
// trace: n also returns every register group's state in the first n clocks.
const GPUSim = (() => {
  const OPS = { NOP:0, CMP:2, ADD:3, SUB:4, MUL:5, DIV:6, LDR:7, STR:8, CONST:9, RET:15 };
  const SPECIAL = { "%blockidx":13, "%blockdim":14, "%threadidx":15 };
  function assemble(text) {
    const labels = {}, lines = [];
    text.split("\n").forEach((raw, n) => {
      let s = raw.replace(/;.*/, "").trim(); if (!s) return;
      const m = s.match(/^(\w+):\s*(.*)$/); if (m) { labels[m[1].toLowerCase()] = lines.length; s = m[2]; if (!s) return; }
      lines.push({ s, n });
    });
    const reg = (t, n) => { const k = (t || "").toLowerCase(); const r = k in SPECIAL ? SPECIAL[k] : /^r\d+$/.test(k) ? +k.slice(1) : -1; if (r < 0 || r > 15) throw Error(`line ${n + 1}: "${t}" is not a register`); return r; };
    return lines.map(({ s, n }) => {
      const [, op0, rest] = s.match(/^(\S+)\s*(.*)$/), a = rest ? rest.split(/\s*,\s*/) : [], op = op0.toUpperCase();
      const imm = (t) => { const k = (t || "").replace("#", "").toLowerCase(); const v = k in labels ? labels[k] : Number(k); if (k === "" || !(v >= 0 && v < 256)) throw Error(`line ${n + 1}: "${t}" is not a label or a number from 0 to 255`); return v; };
      const i = { op, rd:0, rs:0, rt:0, imm:0, nzp:0, src:n };
      if (/^BR(?=[NZP])N?Z?P?$/.test(op)) { i.op = "BR"; i.nzp = (op.includes("N",2)?4:0)|(op.includes("Z",2)?2:0)|(op.includes("P",2)?1:0); i.imm = imm(a[0]); i.word = 0x1000 | i.nzp << 9 | i.imm; return i; }
      if (!(op in OPS)) throw Error(`line ${n + 1}: no instruction called "${op0}"`);
      if (op === "CONST") { i.rd = reg(a[0], n); i.imm = imm(a[1]); i.word = 0x9000 | i.rd << 8 | i.imm; return i; }
      if (op === "CMP" || op === "STR") { i.rs = reg(a[0], n); i.rt = reg(a[1], n); }
      else if (op === "LDR") { i.rd = reg(a[0], n); i.rs = reg(a[1], n); }
      else if (op !== "NOP" && op !== "RET") { i.rd = reg(a[0], n); i.rs = reg(a[1], n); i.rt = reg(a[2], n); }
      i.word = OPS[op] << 12 | i.rd << 8 | i.rs << 4 | i.rt; return i;
    });
  }
  const ALU = new Set(["ADD","SUB","MUL","DIV","CMP"]);
  function run(text, o) {
    const c = Object.assign({ cores:2, lanes:4, warps:1, threads:8, dch:4, pch:1, lat:4, icache:0, diverge:false, skipWait:false, coalesce:false, pipeline:false, data:[], max:200000 }, o);
    const prog = assemble(text), mem = new Uint8Array(256); mem.set(c.data);
    let q = []; const set = (ob, k, v) => q.push(ob, k, v);
    const T = c.lanes, slots = [];
    const RET = { op:"RET", rd:0, rs:0, rt:0, imm:0, nzp:0 };
    for (let w = 0; w < c.warps; w++) for (let k = 0; k < c.cores; k++) slots.push({
      core:k, w, st:"IDLE", start:false, busy:false, block:0, mask:[], ins:RET, live:Array(T).fill(false), pc:Array(T).fill(0),
      f:{ st:"IDLE", pc:0, ins:RET }, fp:{ valid:false, ready:false, addr:0, taken:false, data:RET },
      lanes: Array.from({ length:T }, (_, i) => ({ i, r:new Uint8Array(16), nzp:0, a:0, b:0, out:0, npc:0, lsu:"IDLE", lead:-1, p:{ valid:false, ready:false, we:false, addr:0, wd:0, taken:false, data:0 } })),
    });
    slots.forEach((s) => s.lanes.forEach((l) => { l.r[14] = T; l.r[15] = l.i; }));
    const caches = Array.from({ length:c.cores }, () => Array(Math.max(1, c.icache)).fill(-1));
    const chans = (n, lat) => Array.from({ length:n }, () => ({ st:"IDLE", who:null, t:0, ready:false, lat }));
    const pch = chans(c.pch, c.lat), dch = chans(c.dch, c.lat);
    const fps = slots.map((s) => s.fp), dps = slots.flatMap((s) => s.lanes.map((l) => l.p));
    let next = 0, finished = 0, done = false, cyc = 0; const total = Math.ceil(c.threads / T);
    const stat = { math:0, control:0, memory:0, fetch:0, idle:0, alu:0, reads:0, writes:0, fetches:0, hits:0, instr:0 }, tl = Array.from({ length:c.cores }, () => []), trace = [];
    const ctl = (ps, chs, isP) => chs.forEach((h) => {
      // the memory outside the chip
      if (h.st === "WAITING") { if (!h.ready) { if (h.t === h.lat - 1) { set(h, "ready", true); set(h, "t", 0);
            if (isP) h.d = prog[h.who.addr] || RET; else { h.d = c.coalesce ? mem.slice() : mem[h.who.addr]; if (h.who.we) set(mem, h.who.addr, h.who.wd), (h.who.more || []).forEach((m) => set(mem, m.addr, m.wd)); } } else set(h, "t", h.t + 1); } else set(h, "ready", false); }
      if (h.st === "IDLE") { const p = ps.find((x) => x.valid && !x.taken && !x.ready); if (p) { p.taken = true; set(h, "who", p); set(h, "st", "WAITING"); isP ? stat.fetches++ : p.we ? stat.writes++ : stat.reads++; } }
      else if (h.st === "WAITING") { if (h.ready) { set(h.who, "ready", true); set(h.who, "data", h.d); set(h, "st", "RELAY"); } }
      else { set(h.who, "ready", false); h.who.taken = false; set(h, "st", "IDLE"); }
    });
    while (!done && cyc < c.max) {
      if (cyc < c.trace) trace.push(slots.map((s) => ({ core:s.core, warp:s.w, block:s.block, st:s.st, pc:c.diverge ? Math.min(...s.pc.filter((_, i) => s.live[i]), 255) : s.pc[0], pcs:s.pc.slice(), live:s.live.slice(), f:s.f.st, fpc:s.f.pc, lsu:s.lanes.map((l) => l.lsu), op:s.ins.op, regs:s.lanes.map((l) => Array.from(l.r)) })));
      // dispatcher: one free slot, one block
      for (const s of slots) {
        if (s.start) set(s, "start", false);
        if (s.busy) { if (s.st === "DONE" && !s.start) { set(s, "busy", false); finished++; } }
        else if (next < total) { set(s, "start", true); set(s, "busy", true); set(s, "block", next); set(s, "mask", Array.from({ length:T }, (_, i) => i < c.threads - next * T)); next++; }
      }
      const isDone = finished === total;
      ctl(fps, pch, true); ctl(dps, dch, false);
      for (let k = 0; k < c.cores; k++) {
        const mine = slots.filter((s) => s.core === k);
        // which stages are taken after this clock edge (one decoder, one set of ALUs)
        const D = ["DECODE","REQUEST","EXECUTE","UPDATE"], taken = new Set();
        const free = (st, me) => c.pipeline ? !taken.has(st) : !taken.size && !mine.some((m) => m !== me && D.includes(m.st) && order.indexOf(m) > order.indexOf(me));
        const rank = { UPDATE:0, EXECUTE:1, WAIT:2, REQUEST:3, DECODE:4, FETCH:5 };
        const order = mine.slice().sort((x, y) => (rank[x.st] ?? 9) - (rank[y.st] ?? 9) || ((x.w - cyc) % c.warps + c.warps) % c.warps - ((y.w - cyc) % c.warps + c.warps) % c.warps);
        let busyNow = 0, what = "idle";
        for (const s of order) {
          const cpc = c.diverge ? Math.min(...s.pc.filter((_, i) => s.live[i]), 255) : s.pc[0];
          const act = s.live.map((l, i) => l && (!c.diverge || s.pc[i] === cpc)), I = s.ins, isMem = I.op === "LDR" || I.op === "STR";
          const go = (st) => { set(s, "st", st); if (D.includes(st)) taken.add(st); }, stay = () => { if (D.includes(s.st)) taken.add(s.st); };
          const f = s.f, ahead = c.pipeline && D.concat("WAIT").includes(s.st) && s.st !== "DECODE";
          let npcMin = null;
          if (s.st === "IDLE" || s.st === "DONE") { if (s.start) { set(s, "st", "FETCH"); set(s, "live", s.mask); set(s, "pc", Array(T).fill(0)); s.lanes.forEach((l) => { set(l.r, 13, s.block); }); } }
          else if (s.st === "FETCH") { if (f.st === "FETCHED" && f.pc === cpc && free("DECODE", s)) go("DECODE"); }
          else if (s.st === "DECODE") { if (free("REQUEST", s)) { set(s, "ins", f.ins); go("REQUEST"); stat.instr++; } else stay(); }
          else if (s.st === "REQUEST") {
            const to = c.skipWait && !isMem ? "EXECUTE" : "WAIT";
            if (to === "WAIT" || free("EXECUTE", s)) {
              s.lanes.forEach((l, i) => { if (!act[i]) return; set(l, "a", l.r[I.rs]); set(l, "b", l.r[I.rt]); if (isMem) set(l, "lsu", "REQUESTING"); });
              go(to);
            } else stay();
          }
          else if (s.st === "WAIT") { if (!s.lanes.some((l) => l.lsu === "REQUESTING" || l.lsu === "WAITING") && free("EXECUTE", s)) go("EXECUTE"); }
          else if (s.st === "EXECUTE") {
            if (free("UPDATE", s)) {
              s.lanes.forEach((l, i) => { if (!act[i]) return; const a = l.a, b = l.b;
                if (ALU.has(I.op)) { busyNow++; set(l, "out", I.op === "ADD" ? a + b & 255 : I.op === "SUB" ? a - b & 255 : I.op === "MUL" ? a * b & 255 : I.op === "DIV" ? (b ? a / b | 0 : 255) : a < b ? 4 : a === b ? 2 : 1); }
                set(l, "npc", I.op === "BR" && l.nzp & I.nzp ? I.imm : cpc + 1 & 255); });
              go("UPDATE");
            } else stay();
          }
          else if (s.st === "UPDATE") {
            const npc = s.pc.slice(), live = s.live.slice();
            s.lanes.forEach((l, i) => { if (!c.diverge) npc[i] = s.lanes[0].npc; if (!act[i]) return;
              if (c.diverge) { npc[i] = l.npc; if (I.op === "RET") live[i] = false; }
              if (I.op === "CMP") set(l, "nzp", l.out); else if (I.rd < 13 && (ALU.has(I.op) || I.op === "LDR" || I.op === "CONST")) set(l.r, I.rd, I.op === "CONST" ? I.imm : I.op === "LDR" ? l.got : l.out);
              if (isMem) set(l, "lsu", "IDLE"); });
            set(s, "pc", npc); set(s, "live", live);
            const end = I.op === "RET" && (!c.diverge || !live.some(Boolean)); npcMin = c.diverge ? Math.min(...npc.filter((_, i) => live[i]), 255) : npc[0];
            if (end) set(s, "st", "DONE"); else if (c.pipeline && f.st === "FETCHED" && f.pc === npcMin && free("DECODE", s)) go("DECODE"); else set(s, "st", "FETCH");
          }
          // fetcher: one per warp; with the pipeline on it fetches pc + 1 while this instruction runs
          const want = s.st === "FETCH" ? cpc : ahead && I.op !== "RET" ? cpc + 1 & 255 : -1;
          if (f.st === "IDLE") { if (want >= 0 && (s.st !== "UPDATE")) {
              const line = c.icache ? caches[k][want % c.icache] : -1;
              if (c.icache && line === want) { set(f, "ins", prog[want] || RET); set(f, "pc", want); set(f, "st", "FETCHED"); stat.hits++; }
              else { set(s.fp, "valid", true); set(s.fp, "addr", want); set(f, "pc", want); set(f, "st", "FETCHING"); } } }
          else if (f.st === "FETCHING") { if (s.fp.ready) { set(s.fp, "valid", false); set(f, "ins", s.fp.data); set(f, "st", "FETCHED"); if (c.icache) set(caches[k], f.pc % c.icache, f.pc); } }
          else if (s.st === "DECODE" && taken.has("REQUEST") || s.st === "FETCH" && f.pc !== cpc) set(f, "st", "IDLE");
          // load/store units
          s.lanes.forEach((l, i) => { if (!act[i]) return;
            if (l.lsu === "REQUESTING") {
              const lead = c.coalesce ? s.lanes.findIndex((m, j) => act[j] && m.a >> 2 === l.a >> 2) : i; l.lead = lead;
              if (lead === i) { const p = l.p; set(p, "valid", true); set(p, "we", I.op === "STR"); set(p, "addr", l.a); set(p, "wd", l.b);
                p.more = c.coalesce ? s.lanes.filter((m, j) => act[j] && j > i && m.a >> 2 === l.a >> 2).map((m) => ({ addr:m.a, wd:m.b })) : []; }
              set(l, "lsu", "WAITING");
            } else if (l.lsu === "WAITING") { const p = s.lanes[l.lead].p; if (p.valid && p.ready) { if (l.lead === i) set(p, "valid", false); l.got = c.coalesce ? p.data[l.a] : p.data; set(l, "lsu", "DONE"); } } });
          const cls = s.st === "EXECUTE" ? (ALU.has(I.op) ? "math" : "control") : s.st === "WAIT" ? (isMem ? "memory" : "control") : s.st === "FETCH" ? "fetch" : D.includes(s.st) ? "control" : "idle";
          const P = ["idle","fetch","memory","control","math"]; if (P.indexOf(cls) > P.indexOf(what)) what = cls;
        }
        stat[what]++; stat.alu += busyNow; tl[k].push(what);
      }
      for (let i = 0; i < q.length; i += 3) q[i][q[i + 1]] = q[i + 2]; q = [];
      cyc++; if (isDone) done = true;
    }
    return { cycles:cyc, done, mem, stat, timeline:tl, trace, busy:stat.alu / (cyc * c.cores * T), prog, finished };
  }
  return { assemble, run };
})();
