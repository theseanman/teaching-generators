// Content checks run before anything is built. Exits non-zero on any failure.
const path = require("path"), L = require(path.resolve(process.argv[2]));
const CO = require(path.resolve(__dirname, "courses", L.course + ".js"));
const err = [], KINDS = ["cloze", "lines", "open", "check", "exit"];
const need = (c, m) => { if (!c) err.push(m); };
need(L.meta && L.meta.title && L.meta.unit && L.meta.lesson, "meta: title/unit/lesson missing");
need(L.banner && L.banner.obj && L.banner.std, "banner: obj and std are required");
need(L.plan && L.plan.steps && L.plan.steps.length, "plan: steps missing");
(L.plan.steps || []).forEach((s, i) => need(s.length === 3 && s[2].length > 20, `plan step ${i + 1}: needs [minutes, title, full description]`));
["materials", "diff", "assess", "homework", "watch"].forEach(k => need(L.plan[k], `plan.${k} missing`));
// COMMANDER'S INTENT HEADING (Sean, Dec 21 2026): required from Unit 4 on; earlier units were taught before the rule and still rebuild without it
if (L.plan.intent || Number(L.meta.unit) >= 4) { const N = L.plan.intent || {};
  need(N.goal, "plan.intent.goal missing \u2014 why today's lesson matters, one sentence");
  need(Array.isArray(N.keySteps) && N.keySteps.length >= 2 && N.keySteps.length <= 3, "plan.intent.keySteps: needs 2 or 3 things that must happen");
  need(N.endState, "plan.intent.endState missing \u2014 what students have finished and what is on the desk"); }
// PREP LIST (Dec 21 2026): required from Unit 4 on, after a wrong "cut by" date. plan.prep = [[item, what to do, first needed], ...] or [] for none.
// Items must be named in materials; anything in materials that sounds cut-up must be on the list. Printed at every build so it is compared with what Sean was told.
if (L.plan.prep || Number(L.meta.unit) >= 4) { const P = L.plan.prep, mat = String(L.plan.materials || "").toLowerCase();
  need(Array.isArray(P), "plan.prep missing \u2014 list what must be cut, signed or set out before class, or [] for nothing");
  (Array.isArray(P) ? P : []).forEach((x, i) => { need(Array.isArray(x) && x.length === 3 && x.every(Boolean), `plan.prep ${i + 1}: needs [item, what to do, first needed]`);
    need(mat.includes(String(x[0]).toLowerCase()), `plan.prep: "${x[0]}" is not in plan.materials`); });
  (mat.match(/[a-z]+ (?:cards|slips|strips)/g) || []).forEach(m => need((P || []).some(x => String(x[0]).toLowerCase().includes(m)), `materials name "${m}" but plan.prep does not`)); }
need(L.shape && L.shape.length, "shape of the day missing");
// a test-marking deck (L.testDeck, Oct 16 2026) prints no worksheet: the test paper is the sheet
const parts = L.testDeck ? [] : L.worksheet.parts; if (!L.testDeck) need(parts.length, "worksheet has no Parts");
if (L.testDeck) need(L.sequence.some(s => s.type === "markq"), "test deck has no marking slides");
parts.forEach((p, i) => {
  need(KINDS.includes(p.kind), `Part ${p.id}: unknown kind ${p.kind}`);
  need(p.how, `Part ${p.id}: 'how' (walkthrough text) missing`);
  if (p.kind === "exit") need(parts.filter(q => q.lvl === p.lvl).slice(-1)[0] === p, `Part ${p.id}: the exit ticket must be the LAST Part`);
  if (["cloze", "lines"].includes(p.kind)) need(p.example, `Part ${p.id}: worked example missing`);
  if (p.bank) {
    p.items.forEach(it => need(p.bank.includes(it.ans), `Part ${p.id}: answer "${it.ans}" is not in the word bank`));
    const pos = p.items.map(it => p.bank.indexOf(it.ans));
    need(!pos.every((v, k) => k === 0 || v > pos[k - 1]), `Part ${p.id}: answers are in word-bank order \u2014 shuffle the bank`);
    (p.crossed || []).forEach(w => need(p.bank.includes(w), `Part ${p.id}: crossed word "${w}" not in bank`));
  }
});
const ids = parts.map(p => p.key || p.id);
L.sequence.forEach(s => { if (["walk", "reveals", "exit"].includes(s.type)) need(ids.includes(s.part), `sequence: ${s.type} refers to missing Part ${s.part}`);
  if (["text", "wordlist"].includes(s.type)) need(L.texts && L.texts[s.text], `sequence: text "${s.text}" missing`); });
ids.forEach(id => need(L.sequence.some(s => s.type === "walk" && s.part === id) || L.sequence.some(s => s.type === "exit" && s.part === id), `Part ${id} is never walked through in the deck`));
need(L.sequence.some(s => s.type === "next" || s.type === "nextshape"), "deck has no Next-class slide");
if (L.sequence.some(s => s.type === "routines")) need(CO.routines && CO.routines.length, "lesson asks for routines but the course file has none");
// CHECK-OUT (Sean, Dec 20 2026): courses with CO.checkout end every lesson from CO.checkout.fromUnit on with a phone check-out,
// which REPLACES the worksheet exit ticket. Test/quiz-marking decks are exempt.
if (CO.checkout && !L.testDeck && Number(L.meta.unit) >= (CO.checkout.fromUnit || 1)) {
  const co = L.sequence.filter(s => s.type === "checkout");
  need(co.length === 1, "check-out: this course needs exactly one { type: \"checkout\" } slide block (it replaces the exit ticket)");
  need(!parts.some(p => p.kind === "exit") && !L.sequence.some(s => s.type === "exit"), "check-out: remove the exit-ticket Part and slide \u2014 the check-out replaces it");
  co.forEach(c => { need(c.question && c.question.length > 10, "check-out: question missing");
    need(c.answer, "check-out: answer (the key, teacher-only) missing \u2014 the weekly report marks against it");
    const acts = (c.activities || L.shape.map(it => it[0]).filter(t => !/check-out|agenda/i.test(t)));
    need(acts.length >= 2 && acts.length <= 8, `check-out: ${acts.length} activities \u2014 the form offers 1 to 8`); });
}
if (err.length) { console.error("LESSON CHECK FAILED:\n  " + err.join("\n  ")); process.exit(1); }
console.log("lesson check ok:", parts.length, "Parts,", L.sequence.length, "sequence blocks");
if (Array.isArray(L.plan.prep)) console.log("PREP (compare with what Sean was told):", L.plan.prep.length ? "\n  " + L.plan.prep.map(x => x.join(" \u00b7 ")).join("\n  ") : "nothing to cut or set out");
