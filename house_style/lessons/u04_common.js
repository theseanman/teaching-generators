// Shared slides for Unit 4 decks (all three courses). Not a lesson.
exports.kahoot = n => ({ type: "rows", label: "Kahoot", tag: "Vocabulary", head: "Kahoot: today’s words", icon: "icon-pen.png", rows: [
  ["1", "Phones out. Join with the game PIN."], ["2", "Use your real first name."], ["3", `${n || "Eight"} questions. Twenty seconds each.`], ["4", "When it ends: phones away, face down."]] });
exports.kahootStep = (m, lock) => [String(m), "Kahoot — today’s words", `Launch it before the bell so the game PIN is up as they walk in. Eight questions, 20 seconds each. Then phones away, face down, until the check-out. Show the vocabulary slide and lock in ${lock}.`];
exports.roles = { type: "rows", label: "Four roles", tag: "Case Files", head: "New case, new roles", rows: [
  ["Lead", "Reads the case aloud. Keeps us on task."], ["Evidence officer", "Finds the exact line that proves it."], ["Recorder", "Writes the team’s answers."], ["Presenter", "Gives the team’s verdict."]] };
exports.agenda = rows => ({ type: "rows", label: "Agendas", tag: "Before you go", head: "Take out your agenda", icon: "icon-calendar.png", rows });
exports.rows = (label, tag, head, rows, icon) => Object.assign({ type: "rows", label, tag, head, rows }, icon ? { icon } : {});
exports.next = (head, items) => ({ type: "nextshape", label: "Next class", head, noCountdown: true, items });
// ---- ELL 3 and ELL 1/2, Classes 3 to 8 (Dec 22 2026)
const LV = ["Not Yet Meeting", "Minimally Meeting", "Meeting", "Fully Meeting"];
exports.LV = LV;
exports.vocab = words => ({ type: "vocab", label: "Key vocabulary", head: "Key vocabulary", words });
exports.goals = items => ({ type: "goals", label: "Today’s goals", items });
exports.lines = (id, title, instr, example, items, how, o) => Object.assign({ id, title, kind: "lines", lines: 2, instr, example: { text: example[0], ans: example[1] }, items: items.map(x => typeof x === "string" ? { text: x } : Array.isArray(x) ? { text: x[0], ans: x[1] } : x), how }, o || {});
exports.open = (id, title, instr, lines, items, how, o) => Object.assign({ id, title, kind: "open", lines, instr, items: items.map(t => ({ text: t })), how }, o || {});
exports.check = (id, checks, how, o) => Object.assign({ id, title: "Check your work", kind: "check", instr: "Tick each box when it is true.", checks, how: how || "Fix anything you cannot tick." }, o || {});
const ESSAY = [
  { code: "W7", name: "Thesis", d: ["There is no thesis, or it is only a topic.", "There is a thesis, but it is general, or it does not give a reason.", "One clear sentence answers your question and gives the reason.", "Your thesis is exact, and everything after it proves it."] },
  { code: "W6", name: "Introduction, body and conclusion", d: ["Your writing is one block, or two parts are missing.", "You have paragraphs, but one part is missing or in the wrong place.", "Introduction, body paragraphs and conclusion, and each one does its job.", "Each paragraph does its own job, and your conclusion goes back to the thesis in a new way."] },
  { code: "W5 · W9", name: "Explaining your facts", d: ["Facts are listed with no explanation.", "Some facts are explained, or the same transition is used again and again.", "Each body paragraph has a fact and a sentence that says what it shows, with different transitions.", "Every explanation links the fact to the thesis clearly, and the transitions fit well."] },
  { code: "W12 · W14", name: "Sentences and conventions", d: ["Many sentences are incomplete or run together, and it is hard to read.", "Some fragments, run-ons or other errors get in the way.", "Your sentences are complete, and your errors do not get in the way.", "Your sentences are complete and varied, with almost no errors."] }];
exports.essayRubric = { title: "How your essay is marked", intro: "Mr. Reid circles one level on each line.", levels: LV, criteria: ESSAY };
exports.coldRubric = { title: "How your paragraph is marked", intro: "The same lines as your essay. There is no line for introduction and conclusion, because this is one paragraph.", levels: LV, criteria: [ESSAY[0], ESSAY[2], ESSAY[3]] };
// two-level Parts: L1("A", …) / L2("A", …) add the key and the level to a Part made by lines / open / check
exports.L1 = p => Object.assign(p, { key: "1A-" + p.id, lvl: "ELL 1" });
exports.L2 = p => Object.assign(p, { key: "2A-" + p.id, lvl: "ELL 2" });
exports.cloze = (id, title, instr, bank, example, items, how, o) => Object.assign({ id, title, kind: "cloze", instr }, bank ? { bank, bankCols: bank.length > 4 ? 3 : bank.length, crossed: bank.length > 3 && example[1] ? [example[1]] : [] } : {}, { example: { text: example[0], ans: example[1], tail: example[2] || "" }, items: items.map(x => ({ text: x[0], ans: x[1], tail: x[2] || "" })), how }, o || {});
exports.rub1 = { title: "How your placard is marked — ELL 1", intro: "Mr. Reid circles one level on each line.", levels: LV, criteria: [
  { code: "W4", name: "One paragraph", d: ["Your sentences are a list, or many parts are missing.", "You have a topic sentence and some differences, but the closing or an example is missing.", "A topic sentence with both places, three differences with examples, and a closing sentence.", "Every part is there, in a clear order, and one difference is explained with because."] },
  { code: "W10", name: "Plurals and pronouns", d: ["Most plurals or pronouns are missing or wrong.", "Some are correct, but a reader has to guess how many or who.", "Most plurals and pronouns are correct.", "Plurals and pronouns are correct in almost every sentence."] },
  { code: "W11", name: "Articles and prepositions", d: ["Most articles (a, an, the) or prepositions (in, on, at) are missing.", "Some are correct, but many are missing or wrong.", "Most articles and prepositions are correct, and there is or there are is used.", "Articles and prepositions are correct in almost every sentence."] },
  { code: "W5", name: "Capitals and end marks", d: ["Most sentences have no capital or no end mark.", "Some sentences have both.", "Most sentences have a capital and an end mark, and place names have capitals.", "Every sentence and every name is correct."] }] };
exports.rub2 = { title: "How your placard is marked — ELL 2", intro: "Mr. Reid circles one level on each line.", levels: LV, criteria: [
  { code: "W3", name: "Introduction, body and conclusion", d: ["Your writing is one block, or two parts are missing.", "You have paragraphs, but one part is missing, or the thesis has no differences.", "An introduction with a three-point thesis, three body paragraphs and a conclusion.", "Each paragraph does its own job, and the conclusion says something new about your thesis."] },
  { code: "W4", name: "Linking words", d: ["No linking words are used.", "One or two are used, or the same one again and again.", "Different linking words join your paragraphs and compare the two places.", "Linking words fit well everywhere, and they help the reader move from there to here."] },
  { code: "W2", name: "Connecting your ideas", d: ["Points are listed with no examples.", "Some points have an example, but few are explained.", "Each body paragraph has a point, an example from each place and an explanation.", "Every explanation tells why the difference matters."] },
  { code: "W7", name: "Capitals and punctuation", d: ["Many errors make your writing hard to read.", "Several errors get in the way.", "A few errors that do not confuse the reader.", "Almost no errors, with commas after linking words."] }] };
