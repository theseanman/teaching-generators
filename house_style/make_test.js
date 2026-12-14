// PRINTED TEST PAPERS + ANSWER KEY from a unit's test data (written Oct 23 2026 for ELL12 U2; the U1 paper builder never
// reached the repo). Same look and rules as make_worksheet.js: Letter, full-width boxes (10080 dxa), underscore-leader
// writing lines (never paragraph borders), clearance floors, a worked example in every section, sections that flow across
// pages (Sean, Oct 16 2026) with each question glued to its own lines and each heading glued to its first question.
// Usage: node make_test.js lessons/<UNIT>_testdata.js <practice|unit> <out-dir> [version] [unitNo] [unitTitle]
//        node make_test.js lessons/<UNIT>_testdata.js key <out-dir> [version] [unitNo] [unitTitle]
const fs = require("fs"), path = require("path");
const D = require(path.resolve(process.argv[2])), WHICH = process.argv[3], out = process.argv[4] || "out", VER = process.argv[5] || "v1";
const UNO = process.argv[6] || D.unitNo || "2", UTITLE = process.argv[7] || D.unitTitle || "My School Day";
// One-level courses (ELL3, Oct 23 2026): D.levels = ["ELL3"], D.course = "ELL3". Two-level ELL12 stays the default.
const LEVELS = D.levels || ["1A", "2A"], COURSE = D.course || "ELL12", KEYHEAD = D.keyHead || `ELL 1/2 · Unit ${UNO} · Test Answer Key · teacher copy`;
const THEME = require("./theme");
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle,
  TabStopType, LeaderType, Header, Footer, AlignmentType, PageNumber } = require("docx");
const C = THEME.color || THEME, NAVY = C.NAVY || "0B2C4D", BLUE = C.BLUE || "1565C0", PALE = C.PALE || "E3F0FB", PALE2 = C.PALE2 || "EEF6FD", GREY = C.GREY || "5A6B7D";
const FONT = THEME.font || "Calibri", W = 10080, IND = 520;
const R = (text, o = {}) => new TextRun({ text, font: FONT, size: 26, ...o });
const P = (children, o = {}) => new Paragraph({ children, keepLines: true, ...o });
const edge = { style: BorderStyle.SINGLE, size: 8, color: "90B4D8" };
const box = (children, fill = PALE2) => new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: [W], rows: [new TableRow({ cantSplit: true,
  children: [new TableCell({ width: { size: W, type: WidthType.DXA }, shading: { type: ShadingType.CLEAR, fill, color: "auto" },
    margins: { top: 110, bottom: 110, left: 160, right: 160 }, borders: { top: edge, bottom: edge, left: edge, right: edge }, children })] })] });
// writing line: line 300 + after 260, first line before 200 (the Oct 9 clearance floors)
const rule = (first, keep, indent = IND) => P([R("\t")], { indent: { left: indent }, tabStops: [{ type: TabStopType.RIGHT, position: W, leader: LeaderType.UNDERSCORE }],
  spacing: { before: first ? 200 : 260, after: 0, line: 300 }, keepNext: keep });
const BLANK = " ".repeat(34);
const blankRuns = (q, ans) => { const [a, b] = q.split("___"); return [R(a), R(ans ? ` ${ans} ` : BLANK, ans ? { bold: true, color: BLUE, underline: {} } : { underline: {} }), R(b || "")]; };
const sum = s => s.groups.reduce((a, g) => a + g.items.reduce((b, i) => b + (i.m || 1), 0), 0);

function header(lvl, title, total) {
  return [
    P([R(`${lvl} · Unit ${UNO} · ${UTITLE}`, { bold: true, color: BLUE, size: 24 })], { spacing: { after: 0 } }),
    P([R(title, { bold: true, color: NAVY, size: 40 }), R(`\t/ ${total}`, { bold: true, color: NAVY, size: 32 })], { tabStops: [{ type: TabStopType.RIGHT, position: W }], spacing: { after: 100 } }),
    P([R("Name: ", { bold: true }), R("\t"), R("   Block: ", { bold: true }), R("\t"), R("   Date: ", { bold: true }), R("\t")],
      { tabStops: [{ type: TabStopType.RIGHT, position: 5200, leader: LeaderType.UNDERSCORE }, { type: TabStopType.RIGHT, position: 6600, leader: LeaderType.UNDERSCORE }, { type: TabStopType.RIGHT, position: W, leader: LeaderType.UNDERSCORE }], spacing: { before: 120, after: 120 } }),
    P([R("Marked by: ", { bold: true, color: GREY, size: 22 }), R("\t")], { tabStops: [{ type: TabStopType.RIGHT, position: 5200, leader: LeaderType.UNDERSCORE }], spacing: { after: 160 } }) ];
}
// s.newPage (Nov 10 2026, Sean): start the section on a fresh page so its word box and questions sit together
const secHead = (s, label) => P([R(`Section ${s.sec} — ${s.title}`, { bold: true, color: BLUE, size: 30 }), R(`\t____ / ${s.outOf}`, { bold: true, color: NAVY, size: 26 })],
  { tabStops: [{ type: TabStopType.RIGHT, position: W }], spacing: { before: 320, after: 40 }, keepNext: true, pageBreakBefore: !!s.newPage });

function section(s, key) {
  const ps = []; let base = 0;   // numbering runs on across a section's groups
  // Part B starts at its first section (one-level papers whose Part B is sections, not one task)
  if (s.partBHead) ps.push(P([R(`Part B — ${s.partBHead}`, { bold: true, color: NAVY, size: 34 }), R(`\t____ / ${s.partBOut}`, { bold: true, color: NAVY, size: 26 })],
    { tabStops: [{ type: TabStopType.RIGHT, position: W }], spacing: { before: 360, after: 0 }, keepNext: true }));
  ps.push(secHead(s));
  // a reading text printed before the section's questions, paragraphs numbered so answers can cite "paragraph 6"
  if (s.text) { if (s.text.instr) ps.push(P([R(s.text.instr, { italics: true, color: GREY, size: 24 })], { spacing: { after: 100 }, keepNext: true }));
    ps.push(P([R(s.text.title, { bold: true, color: NAVY, size: 28 })], { spacing: { before: 60, after: 80 }, keepNext: true }));
    s.text.paras.forEach((t, i) => ps.push(P([R(String(i + 1), { bold: true, color: BLUE, size: 22 }), R("\t" + t, { size: 25 })],
      { indent: { left: IND, hanging: IND }, tabStops: [{ type: TabStopType.LEFT, position: IND }], spacing: { after: 110, line: 290 } })));
    ps.push(P([], { spacing: { after: 120 } })); }
  s.groups.forEach(g => { const off = base; base += g.items.length;
    if (g.instr) ps.push(P([R(g.instr, { italics: true, color: GREY, size: 24 })], { spacing: { after: 100 }, keepNext: true }));
    if (g.bank) ps.push(box([P([R("Word box:  ", { bold: true, color: NAVY, size: 24 }), R(g.bank.join("   ·   "), { size: 26 })])], PALE),
      P([], { spacing: { after: 60 }, keepNext: true }));
    // g.inPlace (Nov 6 2026, Sean's marking-time rule): the paragraph is printed with room between the lines and students fix
    // each mistake ON it — cross out, write the fix above. One mark sits in one place; no rewrite, no new-error deductions.
    if (s.para) { ps.push(box([P([R(s.para, { size: 26 })], { spacing: { line: g.inPlace && !key ? 840 : 360 } })]), P([], { spacing: { after: 60 }, keepNext: true }));
      if (key) ps.push(P([R("Fixed: ", { bold: true, color: NAVY }), R(s.fixed.replace(/[\[\]]/g, ""), { color: BLUE })], { spacing: { after: 120 } }));
      else if (!g.inPlace) for (let i = 0; i < (g.lines || 6); i++) ps.push(rule(i === 0, i < 1, 0));
      if (key) g.items.forEach((it, k) => ps.push(P([R(`${k + 1}.\t`, { bold: true }), R(`${it.q}  →  `), R(it.a, { bold: true, color: BLUE }), ...(it.note ? [R(`   (${it.note})`, { italics: true, color: GREY, size: 22 })] : [])],
        { indent: { left: IND, hanging: IND }, tabStops: [{ type: TabStopType.LEFT, position: IND }], spacing: { after: 60 } })));
      return; }
    // g.kind "parablank" (Nov 10 2026, Sean): blanks printed INSIDE one paragraph, so students see the sentences belong together.
    // g.lead is a sentence printed first for context (the opinion). Numbering runs on with the section.
    if (g.kind === "parablank") {
      const runs = g.lead ? [R(g.lead + " ")] : [];
      g.items.forEach((it, k) => { const [x, y] = it.q.split("___");   // non-breaking blank so it never splits from its comma at a line end
        runs.push(R(`(${off + k + 1})\u00A0`, { bold: true, color: NAVY }), R(x),
          key ? R(`\u00A0${it.a}\u00A0`, { bold: true, color: BLUE, underline: {} }) : R("\u00A0".repeat(34), { underline: {} }), R((y || "") + " ")); });
      ps.push(box([P(runs, { spacing: { line: key ? 360 : 560 } })]), P([], { spacing: { after: 60 }, keepNext: true }));
      return; }
    const ex = g.ex;
    if (ex) { const exTag = R("(example)  ", { italics: true, color: "0F7B6C", bold: true, size: 22 });
      if (g.kind === "blank") ps.push(P([R("Ex.\t", { bold: true }), exTag, ...blankRuns(ex.q, ex.a)], { indent: { left: IND, hanging: IND }, tabStops: [{ type: TabStopType.LEFT, position: IND }], spacing: { before: 160, after: 0 }, keepNext: true }));
      else ps.push(P([R("Ex.\t", { bold: true }), exTag, R(ex.q)], { indent: { left: IND, hanging: IND }, tabStops: [{ type: TabStopType.LEFT, position: IND }], spacing: { before: 160, after: 0 }, keepNext: true }),
        P([R(ex.a, { italics: true, color: BLUE })], { indent: { left: IND }, spacing: { before: 100, after: 0 }, keepNext: true })); }
    g.items.forEach((it, k) => { const n = R(`${off + k + 1}.\t`, { bold: true }), mk = (it.m || 1) > 1 ? [R(`   (${it.m} marks)`, { color: GREY, size: 22 })] : [];
      const note = key && it.note ? [R(`   (${it.note})`, { italics: true, color: GREY, size: 22 })] : [];
      if (g.kind === "blank") ps.push(P([n, ...blankRuns(it.q, key ? it.a : null), ...mk, ...note], { indent: { left: IND, hanging: IND }, tabStops: [{ type: TabStopType.LEFT, position: IND }], spacing: { before: 260, after: 0 }, keepNext: k === 0 }));
      else { ps.push(P([n, R(it.q), ...mk], { indent: { left: IND, hanging: IND }, tabStops: [{ type: TabStopType.LEFT, position: IND }], spacing: { before: 260, after: 0 }, keepNext: true }));
        if (key) ps.push(P([R(it.a, { bold: true, color: BLUE }), ...note], { indent: { left: IND }, spacing: { before: 80, after: 0 } }));
        else for (let i = 0; i < (g.lines || 1); i++) ps.push(rule(i === 0, i < (g.lines || 1) - 1 || k === 0)); } });
  });
  return ps;
}

function partB(pb, key) {
  const head = pb.sec ? P([R(`Section ${pb.sec} — ${pb.title}`, { bold: true, color: BLUE, size: 30 }), R(`\t____ / ${pb.out}`, { bold: true, color: NAVY, size: 26 })],
      { tabStops: [{ type: TabStopType.RIGHT, position: W }], spacing: { before: 320, after: 60 }, keepNext: true })
    : P([R("Part B — Writing", { bold: true, color: NAVY, size: 34 }), R(`\t____ / ${pb.out}`, { bold: true, color: NAVY, size: 26 })],
      { tabStops: [{ type: TabStopType.RIGHT, position: W }], spacing: { before: 360, after: 80 }, keepNext: true, pageBreakBefore: !!pb.newPage });
  const ps = [head,
    P([R(pb.task, { bold: true, color: BLUE, size: 30 })], { spacing: { after: 80 }, keepNext: true }),
    P([R(pb.instr || "Write ONE paragraph that answers the question. Choose one side.", { italics: true, color: GREY, size: 24 })], { spacing: { after: 100 }, keepNext: true }),
    box([P([R(pb.mustsLabel || "Your paragraph must have:", { bold: true, color: NAVY, size: 24 })], { spacing: { after: 40 } }),
      ...pb.musts.map(m => P([R("☐  ", { color: BLUE, size: 28 }), R(m, { size: 24 })], { indent: { left: 380, hanging: 380 }, spacing: { after: 30 } }))]) ];
  if (key) ps.push(P([R("One good answer: ", { bold: true, color: NAVY }), R(pb.good, { color: BLUE })], { spacing: { before: 200, line: 320 } }));
  else for (let i = 0; i < pb.lines; i++) ps.push(rule(i === 0, i < 2, 0));
  return ps;
}

// "Check your work" tick boxes after the paragraph (one-level papers), and the rubric printed as the paper's last page
function checkBox(checks) {
  return [P([R("Check your work", { bold: true, color: BLUE, size: 26 })], { spacing: { before: 240, after: 60 }, keepNext: true }),
    box(checks.map(c => P([R("☐  ", { color: BLUE, size: 28 }), R(c, { size: 23 })], { indent: { left: 380, hanging: 380 }, spacing: { after: 30 } })))];
}
function rubricPage(rb, pb) {
  const lvW = 2300, LVFILL = ["F6E3E3", "FBF0DA", "E3F0FB", "D7ECEA"], ps = [];
  ps.push(P([R(rb.title || "How your paragraph is marked", { bold: true, color: NAVY, size: 34 })], { pageBreakBefore: true, spacing: { after: 60 } }));
  if (rb.intro) ps.push(P([R(rb.intro.replace("{out}", pb.out), { italics: true, color: GREY, size: 22 })], { spacing: { after: 140 } }));
  rb.criteria.forEach(c => {
    ps.push(P([R(`${c.code}  \u00B7  ${c.name}`, { bold: true, color: BLUE, size: 24 })], { keepNext: true, spacing: { before: 180, after: 70 } }));
    ps.push(new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: [lvW, W - lvW],
      rows: c.d.map((desc, k) => new TableRow({ cantSplit: true, children: [
        new TableCell({ width: { size: lvW, type: WidthType.DXA }, shading: { type: ShadingType.CLEAR, fill: LVFILL[k], color: "auto" },
          margins: { top: 60, bottom: 60, left: 120, right: 100 }, borders: { top: edge, bottom: edge, left: edge, right: edge },
          children: [P([R(`${rb.levels[k]}${rb.points ? "  ·  " + rb.points[k] : ""}`, { bold: true, size: 20, color: NAVY })], { keepNext: true })] }),
        new TableCell({ width: { size: W - lvW, type: WidthType.DXA }, margins: { top: 60, bottom: 60, left: 140, right: 120 },
          borders: { top: edge, bottom: edge, left: edge, right: edge },
          children: [P([R(desc, { size: 21 })], { keepNext: k < c.d.length - 1 })] }) ] })) })); });
  return ps;
}

// Two-level papers (Nov 10 2026, Sean: "students need to know how they will be marked"): Part B's rubric lines (pb.crit, looked
// up in D.RUB — the good-copy rubric) print as the paper's last page, with the marks each level earns on that line.
function rubricFrom(pb) {
  return { title: "How your paragraph is marked", levels: ["Not Yet Meeting", "Minimally Meeting", "Meeting", "Fully Meeting"],
    points: pb.marks.map(m => `${m} marks`),
    intro: `Part B is out of {out}. Mr. Reid circles one level on each line. Add the ${["", "one", "two", "three", "four", "five", "six"][pb.crit.length] || pb.crit.length} lines together.${pb.zero ? " If you write nothing, you get 0." : ""}`,
    criteria: pb.crit.map(k => { const [label, d] = D.RUB[k], i = label.indexOf(" · "); return { code: label.slice(0, i), name: label.slice(i + 3), d }; }) };
}
function paper(T, pb, title, key) {
  const body = [...header(T.lvl, title, T.total),
    box([P([R(`Part A — ${D.partALabel || "Words and grammar"}  (${T.partA} marks)   ·   Part B — ${D.partBLabel || "Writing"}  (${T.partB} marks)`, { bold: true, color: NAVY, size: 24 })]),
      P([R(D.intro || "Pencil only. Work alone. Read each section and look at the example first.", { size: 22, color: GREY })])]),
    P([R(`Part A — ${D.partALabel || "Words and grammar"}`, { bold: true, color: NAVY, size: 34 }), R(`\t____ / ${T.partA}`, { bold: true, color: NAVY, size: 26 })],
      { tabStops: [{ type: TabStopType.RIGHT, position: W }], spacing: { before: 280, after: 0 }, keepNext: true }),
    ...T.sections.flatMap(s => section(s, key)), ...partB(pb, key), ...(pb.checks ? checkBox(pb.checks) : []), ...(D.rubric ? rubricPage(D.rubric, pb) : []),
    ...(!D.rubric && pb.crit && D.RUB && !key ? rubricPage(rubricFrom(pb), pb) : [])];
  return body;
}

// SPLIT PAPERS (Nov 25 2026, Sean, the Nov 22 answer-sheet trial): D.split = true makes three documents instead of one paper —
// a QUESTIONS packet (stapled, nothing written on it), a loose PART A ANSWER SHEET (name, "Marked by", numbered answer lines
// with the marks down the right edge, the find-and-fix paragraph printed on it to fix in place) and a loose PART B WRITING
// SHEET (name at the top, lines, rubric on the back). D.paperTitle renames the paper (e.g. "Unit Quiz"). Opt-in only.
const mkCol = (m) => R(`\t____ / ${m}`, { bold: true, color: NAVY, size: 22 });
function questionsPacket(T, pb, title) {
  const body = [P([R(`${T.lvl} · Unit ${UNO} · ${UTITLE}`, { bold: true, color: BLUE, size: 24 })], { spacing: { after: 0 } }),
    P([R(`${title} — Questions`, { bold: true, color: NAVY, size: 40 })], { spacing: { after: 100 } }),
    box([P([R("Write nothing on this booklet.", { bold: true, color: NAVY, size: 26 })]),
      P([R(`Part A answers go on your answer sheet. Your Part B paragraph goes on your writing sheet. Put your name on both.`, { size: 23 })]),
      P([R(`Part A — ${D.partALabel}  (${T.partA} marks)   ·   Part B — ${D.partBLabel}  (${T.partB} marks)`, { size: 22, color: GREY })])], PALE)];
  T.sections.forEach(s => { body.push(P([R(`Section ${s.sec} — ${s.title}`, { bold: true, color: BLUE, size: 30 }), R(`\t${s.outOf} marks`, { bold: true, color: NAVY, size: 24 })], { tabStops: [{ type: TabStopType.RIGHT, position: W }], spacing: { before: 320, after: 40 }, keepNext: true }));
    if (s.text) { if (s.text.instr) body.push(P([R(s.text.instr, { italics: true, color: GREY, size: 24 })], { spacing: { after: 100 }, keepNext: true }));
      body.push(P([R(s.text.title, { bold: true, color: NAVY, size: 28 })], { spacing: { before: 60, after: 80 }, keepNext: true }));
      s.text.paras.forEach((t, i) => body.push(P([R(String(i + 1), { bold: true, color: BLUE, size: 22 }), R("\t" + t, { size: 25 })],
        { indent: { left: IND, hanging: IND }, tabStops: [{ type: TabStopType.LEFT, position: IND }], spacing: { after: 110, line: 290 } }))); }
    let n = 0;
    s.groups.forEach(g => {
      if (s.para) { body.push(P([R(g.instr.replace("ON the paragraph", "ON the paragraph printed on the back of your answer sheet"), { italics: true, color: GREY, size: 24 })], { spacing: { after: 80 } }));
        if (s.paraNote) body.push(P([R(s.paraNote, { size: 23 })], { spacing: { after: 100 } })); return; }
      if (g.instr) body.push(P([R(g.instr + (s.partB ? " Write your answers on your writing sheet." : " Write your answers on your answer sheet."), { italics: true, color: GREY, size: 24 })], { spacing: { after: 100 }, keepNext: true }));
      if (g.bank) body.push(box([P([R("Word box:  ", { bold: true, color: NAVY, size: 24 }), R(g.bank.join("   ·   "), { size: 26 })])], PALE), P([], { spacing: { after: 60 }, keepNext: true }));
      if (g.ex) { const tag = R("(example)  ", { italics: true, color: "0F7B6C", bold: true, size: 22 });
        body.push(P([R("Ex.\t", { bold: true }), tag, ...(g.kind === "blank" ? blankRuns(g.ex.q, g.ex.a) : [R(g.ex.q)])], { indent: { left: IND, hanging: IND }, tabStops: [{ type: TabStopType.LEFT, position: IND }], spacing: { before: 120, after: 0 }, keepNext: true }));
        if (g.kind !== "blank") body.push(P([R(g.ex.a, { italics: true, color: BLUE })], { indent: { left: IND }, spacing: { before: 60, after: 0 } })); }
      g.items.forEach(it => { n++; const mk = (it.m || 1) > 1 ? [R(`   (${it.m} marks)`, { color: GREY, size: 22 })] : [];
        body.push(P([R(`${n}.\t`, { bold: true }), ...(g.kind === "blank" ? blankRuns(it.q, null) : [R(it.q)]), ...mk], { indent: { left: IND, hanging: IND }, tabStops: [{ type: TabStopType.LEFT, position: IND }], spacing: { before: 180, after: 0 } })); }); }); });
  body.push(P([R(pb.sec ? `Section ${pb.sec} — ${pb.title || "Writing"}` : "Part B — Writing", { bold: true, color: pb.sec ? BLUE : NAVY, size: pb.sec ? 30 : 34 }), R(`\t${pb.out} marks`, { bold: true, color: NAVY, size: 24 })],
      { tabStops: [{ type: TabStopType.RIGHT, position: W }], spacing: { before: 360, after: 80 }, keepNext: true }),
    P([R(pb.task, { bold: true, color: BLUE, size: 30 })], { spacing: { after: 80 }, keepNext: true }),
    P([R(pb.instr + " Write it on your writing sheet.", { italics: true, color: GREY, size: 24 })], { spacing: { after: 100 }, keepNext: true }),
    box([P([R(pb.mustsLabel || "Your paragraph must have:", { bold: true, color: NAVY, size: 24 })], { spacing: { after: 40 } }),
      ...pb.musts.map(m => P([R("☐  ", { color: BLUE, size: 28 }), R(m, { size: 24 })], { indent: { left: 380, hanging: 380 }, spacing: { after: 30 } }))]));
  { const rb = D.rubric || (pb.crit && D.RUB ? rubricFrom(pb) : null); if (rb) body.push(...rubricPage(rb, pb)); }
  return body;
}
function answerSheet(T, title) {
  const body = [...header(T.lvl, `${title} — Part A Answer Sheet`, T.partA),
    P([R("Marker: tick ✓ or cross ✗ each answer and write the marks in the right-hand column.", { italics: true, color: GREY, size: 21 })], { spacing: { after: 60 } })];
  const lineTabs = (m) => [{ type: TabStopType.RIGHT, position: W - 1500, leader: LeaderType.UNDERSCORE }, { type: TabStopType.RIGHT, position: W }];
  T.sections.filter(s => !s.partB).forEach(s => {
    body.push(P([R(`Section ${s.sec} — ${s.title}`, { bold: true, color: BLUE, size: 28 }), R(`\t____ / ${s.outOf}`, { bold: true, color: NAVY, size: 24 })],
      { tabStops: [{ type: TabStopType.RIGHT, position: W }], spacing: { before: 220, after: 20 }, keepNext: true }));
    let n = 0;
    s.groups.forEach(g => {
      if (s.para) { body.push(P([R(`Fix each mistake ON this paragraph: cross it out and write the fix above it. There are ${["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve"][s.groups.reduce((x, g) => x + g.items.length, 0)]}.`, { italics: true, color: GREY, size: 22 })], { spacing: { after: 80 } }),
        box([P([R(s.para, { size: 27 })], { spacing: { line: 900 } })]), P([R(`Section ${s.sec} marks:`, { bold: true, color: NAVY, size: 22 }), R(`\t____ / ${s.outOf}`, { bold: true, color: NAVY, size: 22 })], { tabStops: [{ type: TabStopType.RIGHT, position: W }], spacing: { before: 120 } })); return; }
      g.items.forEach(it => { n++; const m = it.m || 1, two = g.kind !== "blank" && g.kind !== "parablank";
        body.push(P([R(`${n}.\t`, { bold: true }), R("\t"), ...(two ? [] : [mkCol(m)])], { indent: { left: IND, hanging: IND }, tabStops: [{ type: TabStopType.LEFT, position: IND }, ...(two ? [{ type: TabStopType.RIGHT, position: W, leader: LeaderType.UNDERSCORE }] : lineTabs(m))],
          spacing: { before: 240, after: 0, line: 300 }, keepNext: two }));
        if (two) body.push(P([R("\t"), ...(s.text ? [R("   (paragraph ____)", { size: 22, color: GREY })] : []), mkCol(m)], { indent: { left: IND }, tabStops: [{ type: TabStopType.RIGHT, position: W - 3100, leader: LeaderType.UNDERSCORE }, { type: TabStopType.RIGHT, position: W }],
          spacing: { before: 260, after: 0, line: 300 } })); }); }); });
  body.push(box([P([R(`Part A total`, { bold: true, color: NAVY, size: 28 }), R(`\t____ / ${T.partA}`, { bold: true, color: NAVY, size: 28 })], { tabStops: [{ type: TabStopType.RIGHT, position: W - 400 }] }),
    P([R("Level (from the slide):  ", { bold: true, color: NAVY, size: 22 }), R(D.levelLine || "Emerging   ·   Developing   ·   Proficient   ·   Extending", { size: 22 })])], PALE));
  return body;
}
function writingSheet(T, pb, title) {
  const pbSecs = T.sections.filter(s => s.partB);
  const body = [...header(T.lvl, `${title} — Part B Writing Sheet`, pbSecs.length ? T.partB : pb.out).filter((_, i) => i !== 3)];
  // Part B sections with their own questions (ELL 3 Unit 3 Section E, Nov 30 2026): answer lines here, marked by Mr. Reid.
  pbSecs.forEach(s => { let n = 0;
    body.push(P([R(`Section ${s.sec} — ${s.title}`, { bold: true, color: BLUE, size: 28 }), R(`\t____ / ${s.outOf}`, { bold: true, color: NAVY, size: 24 })],
      { tabStops: [{ type: TabStopType.RIGHT, position: W }], spacing: { before: 160, after: 20 }, keepNext: true }));
    s.groups.forEach(g => g.items.forEach(it => { n++;
      body.push(P([R(`${n}.`, { bold: true }), R(`\t____ / ${it.m || 1}`, { bold: true, color: NAVY, size: 22 })], { tabStops: [{ type: TabStopType.RIGHT, position: W }], spacing: { before: 200, after: 0 }, keepNext: true }));
      for (let i = 0; i < (g.lines || 2); i++) body.push(rule(i === 0, i < (g.lines || 2) - 1, 0)); })); });
  if (pbSecs.length) body.push(P([R(pb.sec ? `Section ${pb.sec} — ${pb.title || "Writing"}` : "Writing", { bold: true, color: BLUE, size: 28 }), R(`\t____ / ${pb.out}`, { bold: true, color: NAVY, size: 24 })],
    { tabStops: [{ type: TabStopType.RIGHT, position: W }], spacing: { before: 240, after: 20 }, keepNext: true }));
  body.push(
    P([R(pb.task, { bold: true, color: BLUE, size: 28 })], { spacing: { after: 60 } }),
    P([R(pb.instr, { italics: true, color: GREY, size: 22 })], { spacing: { after: 40 } }));
  for (let i = 0; i < pb.lines; i++) body.push(rule(i === 0, false, 0));
  body.push(P([R("Mr. Reid only:  Part B", { bold: true, color: NAVY, size: 22 }), R(`\t____ / ${pbSecs.length ? T.partB : pb.out}`, { bold: true, color: NAVY, size: 24 })], { tabStops: [{ type: TabStopType.RIGHT, position: W }], spacing: { before: 160 } }));
  { const rb = D.rubric || (pb.crit && D.RUB ? rubricFrom(pb) : null); if (rb) body.push(...rubricPage(rb, pb)); }
  return body;
}

// NAME ON EVERY PAGE (standing order, Sean Dec 14 2026; first set Nov 6 2026 but only in make_worksheet.js): every page Sean
// photo-marks must say whose it is, so every student paper (questions, answer sheet, writing sheet, rubric back) prints
// "Name: ____" in the running header of every page after the first; page 1 already has the Name/Block/Date line in the body.
// Papers nobody writes on for marks (the answer key; the split question packet, whose answers go on the answer sheet) pass
// named=false and keep the plain header.
function doc(body, headText, named = true) {
  const plain = () => new Header({ children: [P([R(headText, { size: 18, color: GREY })], { alignment: AlignmentType.RIGHT })] });
  const nameHdr = () => new Header({ children: [P([R("Name: ", { bold: true, size: 20 }), R("\t", { size: 20 }), R("\t" + headText, { size: 18, color: GREY })],
    { tabStops: [{ type: TabStopType.RIGHT, position: 4800, leader: LeaderType.UNDERSCORE }, { type: TabStopType.RIGHT, position: W }] })] });
  const foot = () => new Footer({ children: [P([R("Page ", { size: 18, color: GREY }), new TextRun({ children: [PageNumber.CURRENT], size: 18, color: GREY, font: FONT })], { alignment: AlignmentType.CENTER })] });
  return new Document({ styles: { default: { document: { run: { font: FONT, size: 26 } } } },
    sections: [{ properties: { titlePage: named, page: { size: { width: 12240, height: 15840 }, margin: { top: 1000, bottom: 900, left: 1080, right: 1080, header: 500, footer: 450 } } },
      headers: named ? { default: nameHdr(), first: plain() } : { default: plain() },
      footers: named ? { default: foot(), first: foot() } : { default: foot() },
      children: body }] });
}

fs.mkdirSync(out, { recursive: true });
const NAME = { practice: "PracticeTest", unit: D.paperName || "UnitTest" }, TITLE = { practice: "Practice Test", unit: D.paperTitle || "Unit Test" };
// sanity: every section's printed out-of equals the marks of its items; Part A + Part B = total
// TESTS (Nov 18 2026): a unit with no practice test leaves D.practice out; only the papers that exist are checked and keyed.
const TESTS = ["practice", "unit"].filter(t => D[t]);
for (const t of TESTS) for (const l of LEVELS) { const T = D[t][l];
  T.sections.forEach(s => { if (sum(s) !== s.outOf) throw new Error(`${t} ${l} Section ${s.sec}: items add to ${sum(s)}, printed /${s.outOf}`); });
  const a = T.sections.filter(s => !s.partB).reduce((x, s) => x + s.outOf, 0), b = T.sections.filter(s => s.partB).reduce((x, s) => x + s.outOf, 0) + D.partB[t][l].out;
  if (a !== T.partA || b !== T.partB || a + b !== T.total) throw new Error(`${t} ${l}: totals do not add up (A ${a}, B ${b})`); }
const jobs = [];
if (WHICH === "key") {
  const body = [];
  TESTS.forEach((t, ti) => LEVELS.forEach((l, li) => { const T = D[t][l];
    if (ti + li > 0) body.push(P([], { pageBreakBefore: true }));
    body.push(...paper(T, D.partB[t][l], `${TITLE[t]} — Answer Key`, true)); }));
  jobs.push(Packer.toBuffer(doc(body, KEYHEAD, false)).then(b => { const f = `${out}/${COURSE}_U0${UNO}_TestKeys_${VER}.docx`; fs.writeFileSync(f, b); console.log("key", path.basename(f)); }));
} else if (D.split) {
  LEVELS.forEach(l => { const T = D[WHICH][l], pb = D.partB[WHICH][l], hd = `${T.lvl} · Unit ${UNO} · ${TITLE[WHICH]}  ·  Room 148`, base = `${out}/${COURSE}_U0${UNO}_${NAME[WHICH]}`;
    [["Questions", questionsPacket(T, pb, TITLE[WHICH])], ["AnswerSheet", answerSheet(T, TITLE[WHICH])], ["WritingSheet", writingSheet(T, pb, TITLE[WHICH])]].forEach(([k, body]) =>
      jobs.push(Packer.toBuffer(doc(body, hd, k !== "Questions")).then(b => { const f = `${base}_${k}_${VER}${LEVELS.length > 1 ? "_" + l : ""}.docx`; fs.writeFileSync(f, b); console.log("paper", path.basename(f)); }))); });
} else {
  LEVELS.forEach(l => { const T = D[WHICH][l];
    jobs.push(Packer.toBuffer(doc(paper(T, D.partB[WHICH][l], TITLE[WHICH], false), `${T.lvl} · Unit ${UNO} · ${TITLE[WHICH]}  ·  Room 148`))
      .then(b => { const f = `${out}/${COURSE}_U0${UNO}_${NAME[WHICH]}_${VER}${LEVELS.length > 1 ? "_" + l : ""}.docx`; fs.writeFileSync(f, b); console.log("paper", path.basename(f)); })); });
}
Promise.all(jobs);
