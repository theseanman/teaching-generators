const fs = require("fs");
const path = require("path");
const LESSON = require(path.resolve(process.argv[2])), COURSE = require(path.resolve(__dirname, "courses", LESSON.course + ".js"));
const THEME = require("./theme");
// Two-level courses (ELL 1/2): LESSON.sheets[i] = { lvl, suffix, label, objective, outcomes, vocab, remember, helpLine }; pass the index as argv[5].
const M = LESSON.meta, SHEET = process.argv[5] != null ? LESSON.sheets[+process.argv[5]] : null;
const D = Object.assign({ course: COURSE.code, unit: M.unit, lesson: M.lesson, month: M.month, unitTitle: M.unitTitle, title: M.title },
  SHEET ? Object.assign({}, SHEET, { parts: LESSON.worksheet.parts.filter(p => p.lvl === SHEET.lvl) }) : LESSON.worksheet);
// A Part flagged ownSheet prints on its OWN collected sheet (built from a companion lesson file), not on the main worksheet;
// it stays in the lesson data so the deck can still walk and reveal it. ENG8 U3 L02 Part C, Nov 24 2026.
if (D.parts) D.parts = D.parts.filter(p => !p.ownSheet);
const LABEL = D.label || D.course;
const VER = process.argv[4] || "v1";
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle,
  TabStopType, LeaderType, Header, Footer, AlignmentType, PageNumber } = require("docx");
const { NAVY, BLUE, TEAL, PALE, PALE2, GREY, INK, FONT } = THEME.color ? Object.assign({ FONT: THEME.font }, THEME.color) : THEME;
const W = 10080, IND = 440, SZ = 28; // 14pt
const out = process.argv[3] || "out"; fs.mkdirSync(out, { recursive: true });
const manifest = []; // every underscore leader in document order: {part, slot, kind}
const R = (text, o = {}) => new TextRun({ text, font: FONT, size: SZ, color: INK, ...o });
const P = (children, o = {}) => new Paragraph({ children, keepLines: true, ...o });
const lead = (pos) => [{ type: TabStopType.RIGHT, position: pos, leader: LeaderType.UNDERSCORE }];
const LINE_GAP = 300; // twips before each writing line: real handwriting height
const box = (children, fill = PALE2, color = "90B4D8") => new Table({
  width: { size: W, type: WidthType.DXA }, columnWidths: [W],
  rows: [new TableRow({ cantSplit: true, children: [new TableCell({ width: { size: W, type: WidthType.DXA },
    shading: { type: ShadingType.CLEAR, fill, color: "auto" },
    margins: { top: 120, bottom: 120, left: 160, right: 160 },
    borders: { top: { style: BorderStyle.SINGLE, size: 8, color }, bottom: { style: BorderStyle.SINGLE, size: 8, color },
      left: { style: BorderStyle.SINGLE, size: 8, color }, right: { style: BorderStyle.SINGLE, size: 8, color } },
    children })] })] });

const body = [];
body.push(P([R(`${LABEL} \u00B7 Unit ${D.unit} \u00B7 ${D.month}`, { bold: true, color: BLUE, size: 24 })], { spacing: { after: 0 } }));
body.push(P([R(`${D.unitTitle}: Lesson ${D.lesson} Worksheet`, { bold: true, color: NAVY, size: 40 })], { spacing: { after: 0 } }));
body.push(P([R(D.title, { italics: true, color: GREY, size: 24 })], { spacing: { after: 120 } }));
body.push(P([R("Name: ", { bold: true }), R("\t"), R("   Date: ", { bold: true }), R("\t")],
  { tabStops: [{ type: TabStopType.RIGHT, position: 6500, leader: LeaderType.UNDERSCORE }, { type: TabStopType.RIGHT, position: W, leader: LeaderType.UNDERSCORE }],
    spacing: { before: 120, after: 240 } }));
manifest.push({ part: "_", slot: "name" }, { part: "_", slot: "date" });
body.push(box([
  P([R("Goal for this lesson", { bold: true, color: NAVY, size: 24 })], { spacing: { after: 40 } }),
  P([R(D.objective, { size: 24 })], { spacing: { after: 80 } }),
  P([R("Learning outcomes:  ", { bold: true, color: NAVY, size: 22 }), R(D.outcomes, { size: 22 })]) ]));
if (D.vocab) { const cw = W / 2, rows = [];
  for (let r = 0; r < D.vocab.length / 2; r++) rows.push(new TableRow({ cantSplit: true, children: [0, 1].map(c => { const v = D.vocab[r * 2 + c];
    return new TableCell({ width: { size: cw, type: WidthType.DXA }, shading: { type: ShadingType.CLEAR, fill: PALE, color: "auto" }, margins: { top: 70, bottom: 70, left: 140, right: 140 },
      borders: { top: { style: BorderStyle.SINGLE, size: 6, color: "90B4D8" }, bottom: { style: BorderStyle.SINGLE, size: 6, color: "90B4D8" }, left: { style: BorderStyle.SINGLE, size: 6, color: "90B4D8" }, right: { style: BorderStyle.SINGLE, size: 6, color: "90B4D8" } },
      children: [P(v ? [R(v[0] + "  ", { bold: true, color: NAVY, size: 24 }), R(v[1], { size: 22 })] : [])] }); }) }));
  body.push(P([R("Vocabulary", { bold: true, color: BLUE, size: 24 })], { spacing: { before: 200, after: 60 }, keepNext: true }));
  body.push(new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: [cw, cw], rows })); }
// Reading text printed on the sheet (worksheet.text = key into LESSON.texts): title, line-numbered lines, word list.
if (D.text && LESSON.texts && LESSON.texts[D.text]) { const tx = LESSON.texts[D.text];
  body.push(P([R(tx.title, { bold: true, color: BLUE, size: 32 })], { spacing: { before: 240, after: 20 }, keepNext: true }));
  const un = tx.unit || "line";
  body.push(P([R(`Read it twice. ${un[0].toUpperCase() + un.slice(1)} numbers are there so you can say where you found an answer.`, { italics: true, color: GREY, size: 22 })], { spacing: { after: 100 }, keepNext: true }));
  tx.lines.forEach((ln, i) => body.push(P([R(String(i + 1) + "\t", { color: GREY, size: 18 }), R(ln, { size: 23 })],
    { indent: { left: 500, hanging: 500 }, tabStops: [{ type: TabStopType.LEFT, position: 500 }], spacing: { after: 40, line: 300 }, keepNext: i < 2, keepLines: true })));   // glue only the opening lines to the title, so a long story can start on page 1
  if (tx.words && tx.words.length) body.push(P(tx.words.flatMap((w, i) => [R((i ? "   \u00B7   " : "Words:  ") , { color: GREY, size: 20 }), R(w[0], { bold: true, color: NAVY, size: 20 }), R(" \u2014 " + w[1], { size: 20 })]), { spacing: { before: 80, after: 60 } }));
}
if (D.remember) { body.push(P([], { spacing: { after: 60 } }));
  body.push(box([P([R("Remember:  ", { bold: true, color: NAVY, size: 24 }), R(D.remember, { size: 24 })])], "FFF6E0", "E0B252")); }

function heading(part) {
  return [
    P([R(`Part ${part.id} \u2014 ${part.title}`, { bold: true, color: BLUE, size: 32 })], { spacing: { before: 280, after: 20 }, keepNext: true, pageBreakBefore: !!part.newPage }),
    P([R(part.instr, { italics: true, color: GREY, size: 24 })], { spacing: { after: 140 }, keepNext: true }) ];
}
const numRun = (n) => R(n, { bold: true });
const hang = { left: IND, hanging: IND };
function writingLines(n, partId, slot, keepLast, gap = LINE_GAP, glueFirst = Infinity, indent = IND) {
  const arr = [];
  for (let i = 0; i < n; i++) {
    const keep = i < glueFirst && !(keepLast === false && i === n - 1);
    arr.push(P([R("\t")], { indent: { left: indent }, tabStops: lead(W), spacing: { before: gap, after: 0 }, keepNext: keep }));
    manifest.push({ part: partId, slot, line: i });
  }
  return arr;
}
let blocks = [];
for (const part of D.parts) {
  const ps = [...heading(part)];
  if (part.bank) {
    const cols = part.bankCols || 3, cw = W / cols, rows = [];
    for (let r = 0; r < part.bank.length / cols; r++) rows.push(new TableRow({ cantSplit: true, children: part.bank.slice(r * cols, r * cols + cols).map(w => new TableCell({
      width: { size: cw, type: WidthType.DXA }, shading: { type: ShadingType.CLEAR, fill: PALE, color: "auto" },
      margins: { top: 90, bottom: 90, left: 140, right: 140 },
      borders: { top: { style: BorderStyle.SINGLE, size: 6, color: "90B4D8" }, bottom: { style: BorderStyle.SINGLE, size: 6, color: "90B4D8" }, left: { style: BorderStyle.SINGLE, size: 6, color: "90B4D8" }, right: { style: BorderStyle.SINGLE, size: 6, color: "90B4D8" } },
      children: [P([R(w, { bold: true, strike: part.crossed.includes(w), color: part.crossed.includes(w) ? GREY : NAVY })], { alignment: AlignmentType.CENTER, keepNext: true })] })) }));
    ps.push(P([R("Word bank", { bold: true, color: BLUE, size: 24 })], { keepNext: true, spacing: { after: 60 } }));
    ps.push(new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: Array(cols).fill(cw), rows }));
  }
  if (part.box) {
    ps.push(box([ P([R(part.box.title, { bold: true, color: NAVY, size: 24 })], { spacing: { after: 40 } }),
      P([R(part.box.body, { size: 24 })], { spacing: { after: 60 } }), P([R(part.box.frame, { italics: true, size: 24, color: NAVY })]) ], "FFF6E0", "E0B252"));
    ps.push(P([], { spacing: { after: 80 }, keepNext: true }));
  }
  const exTag = R("(example)  ", { italics: true, color: TEAL, size: 24, bold: true });
  if (part.kind === "cloze") {
    const tabs = lead(9900);
    const ex = part.example;
    ps.push(P([numRun("Ex.\t"), exTag, R(ex.text + " "), R(" " + ex.ans + " ", { color: BLUE, italics: true, bold: true, underline: {} }), R("\t"), R(ex.tail)],
      { indent: hang, tabStops: [{ type: TabStopType.LEFT, position: IND }, ...tabs], spacing: { before: 180, after: 0 }, keepNext: true }));
    manifest.push({ part: part.id, slot: "ex" });
    part.items.forEach((it, i) => {
      ps.push(P([numRun(`${i + 1}.\t`), R(it.text + " "), R("\t"), R(it.tail)],
        { indent: hang, tabStops: [{ type: TabStopType.LEFT, position: IND }, ...tabs], spacing: { before: 230, after: 0 }, keepNext: i < part.items.length - 1 }));
      manifest.push({ part: part.id, slot: i });
    });
  } else if (part.kind === "lines" || part.kind === "exit") {
    const perItemGlue = part.kind === "lines"; // long written Parts glue per question; short Parts move as a whole
    const all = part.example ? [{ ex: true, ...part.example }, ...part.items] : part.items;
    all.forEach((it, i) => {
      const last = i === all.length - 1;
      const label = it.ex ? "Ex.\t" : `${part.example ? i : i + 1}.\t`;
      ps.push(P([numRun(label), ...(it.ex ? [exTag] : []), R(it.text)], { indent: hang, tabStops: [{ type: TabStopType.LEFT, position: IND }], spacing: { before: 260, after: 0 }, keepNext: true }));
      if (it.ex) {
        ps.push(P([R(it.ans, { color: BLUE, italics: true })], { indent: { left: IND }, spacing: { before: 120, after: 0 }, keepNext: !last }));
      } else {
        ps.push(...writingLines(it.lines || part.lines, part.id, part.example ? i - 1 : i, perItemGlue ? false : !last ? undefined : false));
      }
    });
  } else if (part.kind === "open") {
    if (part.example) ps.push(P([numRun("Ex.\t"), exTag, R(part.example.ans, { color: BLUE, italics: true })], { indent: hang, tabStops: [{ type: TabStopType.LEFT, position: IND }], spacing: { before: 200, after: 0 }, keepNext: true }));
    // long writing spaces (e.g. a full composition) flow across pages: only the heading and first lines are glued
    const long = part.lines > 14;
    ps.push(...writingLines(part.lines, part.id, "open", false, part.gap || LINE_GAP, long ? 3 : Infinity, part.example ? IND : 0));
  } else if (part.kind === "check") {
    const cw = W / 2, rows = [];
    for (let r = 0; r < part.checks.length / 2; r++) rows.push(new TableRow({ cantSplit: true, children: [0, 1].map(c => {
      const t = part.checks[r * 2 + c] || "";
      return new TableCell({ width: { size: cw, type: WidthType.DXA }, margins: { top: 110, bottom: 110, left: 120, right: 120 },
        borders: { top: { style: BorderStyle.NIL }, bottom: { style: BorderStyle.NIL }, left: { style: BorderStyle.NIL }, right: { style: BorderStyle.NIL } },
        children: [P(t ? [R("\u2610  ", { size: 32, color: BLUE }), R(t, { size: 24 })] : [], { keepNext: true, indent: { left: 400, hanging: 400 } })] }); }) }));
    ps.push(new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: [cw, cw], rows }));
  }
  blocks.push(...ps);
}
body.push(...blocks);
// RUBRIC ON THE BACK (standing order Oct 12 2026, extended to worksheets Oct 23 2026): a worksheet with a collected, marked Part
// prints its rubric — all four levels with every descriptor — on its own last page. Data: worksheet.rubric = { title, intro,
// levels: [4 labels, low to high], criteria: [{ code, name, d: [4 descriptors] }] }.
if (D.rubric) { const rb = D.rubric, lvW = 2300, LVFILL = ["F6E3E3", "FBF0DA", "E3F0FB", "D7ECEA"];
  const ed = { style: BorderStyle.SINGLE, size: 8, color: "90B4D8" };
  body.push(P([R(rb.title || "How this is marked", { bold: true, color: NAVY, size: 34 })], { pageBreakBefore: true, spacing: { after: 60 } }));
  if (rb.intro) body.push(P([R(rb.intro, { italics: true, color: GREY, size: 22 })], { spacing: { after: 160 } }));
  rb.criteria.forEach(c => {
    body.push(P([R(`${c.code ? c.code + "  \u00B7  " : ""}${c.name}`, { bold: true, color: BLUE, size: 24 })], { keepNext: true, spacing: { before: 200, after: 80 } }));
    body.push(new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: [lvW, W - lvW],
      rows: c.d.map((desc, k) => new TableRow({ cantSplit: true, children: [
        new TableCell({ width: { size: lvW, type: WidthType.DXA }, shading: { type: ShadingType.CLEAR, fill: LVFILL[k], color: "auto" },
          margins: { top: 70, bottom: 70, left: 120, right: 100 }, borders: { top: ed, bottom: ed, left: ed, right: ed },
          children: [P([R(rb.levels[k], { bold: true, size: 20, color: NAVY })], { keepNext: true })] }),
        new TableCell({ width: { size: W - lvW, type: WidthType.DXA }, margins: { top: 70, bottom: 70, left: 140, right: 120 },
          borders: { top: ed, bottom: ed, left: ed, right: ed },
          children: [P([R(desc, { size: 21 })], { keepNext: k < c.d.length - 1 })] }) ] })) })); }); }
if (D.helpLine) body.push(P([R(D.helpLine, { italics: true, color: GREY, size: 22 })], { spacing: { before: 240 } }));
if (!D.helpLine) body.push(P([], { spacing: { after: 0 } })); // the help line already ends the document; an extra empty paragraph can spill onto a blank page
// NAME ON EVERY COLLECTED PAGE (standing order Nov 6 2026, every course): Sean photo-marks stapled packets and cannot match a back page to
// its front when only page 1 carries a name. A worksheet with a collected, marked Part (D.rubric) therefore prints "Name: ____" in the
// running header of every page after the first (page 1 already has the Name/Date line in the body). It shares the one-line header, so it
// takes no writing space. worksheet.collected = true asks for the same Name header on a sheet that is read for comments but carries no rubric (Dec 22 2026). Worksheets with no rubric are not collected for marks and keep the plain header.
const HDR_LABEL = `${LABEL} \u00B7 Unit ${D.unit} \u00B7 Lesson ${D.lesson} Worksheet  \u00B7  Room ${COURSE.room}`;
const plainHeader = () => new Header({ children: [P([R(HDR_LABEL, { size: 18, color: GREY })], { alignment: AlignmentType.RIGHT })] });
const nameHeader = () => new Header({ children: [P([R("Name: ", { bold: true, size: 20 }), R("\t", { size: 20 }), R("\t" + HDR_LABEL, { size: 18, color: GREY })],
  { tabStops: [{ type: TabStopType.RIGHT, position: 4800, leader: LeaderType.UNDERSCORE }, { type: TabStopType.RIGHT, position: W }] })] });
const pageFooter = () => new Footer({ children: [P([R("Page ", { size: 18, color: GREY }), new TextRun({ children: [PageNumber.CURRENT], size: 18, color: GREY, font: FONT })], { alignment: AlignmentType.CENTER })] });
const doc = new Document({
  styles: { default: { document: { run: { font: FONT, size: SZ } } } },
  sections: [{ properties: { titlePage: !!(D.rubric || D.collected), page: { size: { width: 12240, height: 15840 }, margin: { top: 1000, bottom: 900, left: 1080, right: 1080, header: 500, footer: 450 } } },
    headers: (D.rubric || D.collected) ? { default: nameHeader(), first: plainHeader() } : { default: plainHeader() },
    footers: (D.rubric || D.collected) ? { default: pageFooter(), first: pageFooter() } : { default: pageFooter() },
    children: body }] });
Packer.toBuffer(doc).then(b => { fs.writeFileSync(`${out}/${THEME.fileName(COURSE, M, "Worksheet", VER)}${D.suffix ? "_" + D.suffix : ""}.docx`, b);
  fs.writeFileSync(`${out}/manifest${D.suffix ? "_" + D.suffix : ""}.json`, JSON.stringify(manifest)); console.log("ok", manifest.length); });
