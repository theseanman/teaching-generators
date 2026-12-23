// "How you are marked" student sheet, one per course per unit (standing order, Sean Sep 11 and Oct 23 2026). Two pages, one sheet of paper.
// Usage: node make_marked.js lessons/<UNIT>_marked.js <outdir> [ver]. "Meeting"/"Proficient" lines are read from the rubrics in the lesson data, so the sheet cannot drift from them.
const fs = require("fs"), path = require("path");
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle, AlignmentType, Footer, Header, LevelFormat } = require("docx");
const L = require(path.resolve(process.argv[2])), OUT = process.argv[3], VER = process.argv[4] || "v1";
const NAVY = "0B2C4D", BLUE = "1565C0", PALE = "EEF6FD", GREY = "5A6B7D", INK = "1F2933", FONT = "Calibri", W = 10080;
const R = (t, o = {}) => new TextRun({ text: t, font: FONT, size: 27, color: INK, ...o });
const P = (c, o = {}) => new Paragraph({ children: Array.isArray(c) ? c : [c], spacing: { after: 80 }, ...o });
const H = (t, o = {}) => P(R(t, { bold: true, size: 30, color: BLUE }), { spacing: { before: 240, after: 90 }, keepNext: true, ...o });
const e = { style: BorderStyle.SINGLE, size: 6, color: "90B4D8" }, B = { top: e, bottom: e, left: e, right: e };
const cell = (w, kids, fill) => new TableCell({ width: { size: w, type: WidthType.DXA }, borders: B, margins: { top: 70, bottom: 70, left: 140, right: 140 }, ...(fill ? { shading: { type: ShadingType.CLEAR, fill, color: "auto" } } : {}), children: kids });
const table = (rows, w1) => new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: [w1, W - w1], rows: rows.map(([a, b]) => new TableRow({ cantSplit: true, children: [
  cell(w1, [P(R(a, { bold: true, color: NAVY }), { spacing: { after: 0 } })], PALE), cell(W - w1, (Array.isArray(b) ? b : [b]).map(x => P(R(x), { spacing: { after: 0 } })))] })) });
const bullets = a => a.map(t => new Paragraph({ numbering: { reference: "b", level: 0 }, spacing: { after: 60 }, children: [R(t)] }));
const kids = [P(R(L.course + " · Unit " + L.unit + " · " + L.unitTitle, { bold: true, color: BLUE, size: 22 }), { spacing: { after: 20 } }), P(R("How You Are Marked", { bold: true, size: 44, color: NAVY })), P(R(L.intro)),
  H("What I look at"), table(L.look, 2700), H("What good work looks like", { pageBreakBefore: true }), P(R(L.goodIntro))];
for (const g of L.good) { kids.push(P(R(g.head, { bold: true, size: 28, color: NAVY }), { spacing: { before: 140, after: 60 }, keepNext: true })); kids.push(table(g.rubric.criteria.map(c => [c.name, c.d[2]]), 3000)); if (g.note) kids.push(P(R(g.note, { italics: true, color: GREY }), { spacing: { before: 60, after: 0 } })); }
const p1 = [H("How to do well"), P(R(L.wellLead)), ...bullets(L.well), H("What to bring"), ...bullets(L.bring)];
const i = kids.length; const at = 5; kids.splice(at, 0, ...p1);
const doc = new Document({ styles: { default: { document: { run: { font: FONT, size: 27 } } } }, numbering: { config: [{ reference: "b", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 400, hanging: 260 } } } }] }] },
  sections: [{ properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 860, bottom: 760, left: 1080, right: 1080, header: 400, footer: 400 } } },
    footers: { default: new Footer({ children: [P(R("Mr. Reid · Room 148 · Keep this in your duotang.", { size: 18, color: GREY }), { alignment: AlignmentType.CENTER, spacing: { after: 0 } })] }) }, children: kids }] });
fs.mkdirSync(OUT, { recursive: true }); const f = path.join(OUT, `${L.code}_U0${L.unit}_HowYouAreMarked_${VER}.docx`); Packer.toBuffer(doc).then(b => { fs.writeFileSync(f, b); console.log(f); });
