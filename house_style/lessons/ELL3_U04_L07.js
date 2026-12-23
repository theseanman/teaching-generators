// ELL3 U4 L07 (Class 7) — The Essay, FOR MARKS. Wed Jan 20 (G) and Thu Jan 21 (C) 2027, 66 min. Outline approved by Sean Dec 22 2026: no Kahoot, start writing at once.
// SUMMATIVE, Term 2: rubric W7 · W6 · W5/W9 · W12/W14. The draft and fact card are allowed; phones are not. Interim levels due Fri Jan 29.
// Build: ALLOW_WARN=1 bash build.sh lessons/ELL3_U04_L07.js v1 v1  then  node make_goodcopy.js lessons/ELL3_U04_L07.js out/ELL3_U04_L07 v1
const C = require("./u04_common.js");
module.exports = {
 course: "ELL3", countdown: "Cold write next class",
 meta: { unit: 4, unitTitle: "The Why Files", lesson: 7, title: "Your Essay", subtitle: "Five paragraphs, in class, for marks.", month: "January" },
 banner: { obj: "Write your five-paragraph essay and hand it in.", std: "W7 thesis  ·  W6 introduction, body, conclusion  ·  W5 · W9 explaining  ·  W12 · W14 sentences", lit: ["COM", "TH", "PS"] },
 plan: {
  intent: { goal: "Each student writes their best essay by hand, because this is the main mark of the unit.", keySteps: ["Everyone is writing by minute 7.", "Everyone reaches the conclusion.", "Everyone checks, then hands in every page."],
   endState: "On my desk: every essay, name on every page, draft behind it. Nobody takes an essay home." },
  objective: "Students write the final version of their essay from their own draft, check it, and hand it in for marks.", outcomes: "W5 · W6 · W7 · W9 · W12 · W14",
  schwerpunkt: "the essay is finished AND handed in. Won by starting to write at once.", schwerStep: 1, prep: [],
  materials: "Deck · Essay sheet with the rubric on the back, one each · second sheets, two each · Class 7 worksheet, one each · students’ drafts · dark pens · stapler · timer.", timing: "66 minutes (Wednesday and Thursday blocks are short)",
  steps: [["5", "Open your draft", "No Kahoot. Essay sheets are on the desks as they come in. Name on every sheet. Show the one-slide reminder: five paragraphs, indent, dark pen, one side of the second sheets."],
   ["48", "Write the essay", "★ Schwerpunkt. Silent. The draft and the fact card are allowed; phones and translators are not. Call 30, 15 and 5 minutes left. At 15 minutes, everyone should be on body paragraph 3."],
   ["5", "Check and hand in (Part A)", "Six tick boxes on the worksheet. Fix anything not ticked. Staple the draft behind the essay. Collect every page."],
   ["3", "What happens next class", "The cold write (one paragraph, 25 minutes) and the Expo. Part B of the worksheet is for students who finish early, and for home."],
   ["5", "Check-out and agendas", "Check-out on phones, then agendas."]],
  diff: "Support: a student may write four paragraphs and say so on the sheet. A student whose draft is not complete writes from the plan. Extension: add a second fact to one body paragraph.",
  assess: "★ SUMMATIVE, Term 2. Photograph every page, name showing. Four lines, printed descriptors. Mark the essay on its own; the draft is not marked. Term 2 interim levels are due Friday, January 29.",
  homework: "Finish Part B, your notes for the Expo.",
  watch: "Students who copy old mistakes from the draft. Second sheets with no name. Anyone still on the introduction after 12 minutes: move them on. Anyone writing at the bell: collect it anyway." },
 shape: [["Open your draft", "get ready"], ["Write your essay", "independent, for marks"], ["Check and hand in", "tick boxes"], ["Expo notes", "early finishers"], ["Check-out", "on your phone"]],
 sequence: [{ type: "title", label: "Today’s lesson" }, C.goals(["Write five paragraphs.", "Check them.", "Hand in every page."]),
  C.rows("Get ready", "For marks", "Get ready to write", [["Desk", "Your draft, your fact card and a dark pen."], ["Away", "Phones and translators."], ["Name", "On every page, second sheets too."], ["Second sheet", "Write on one side only."]], "icon-pen.png"),
  C.rows("Write your essay", "For marks · 48 minutes", "Write your essay", [["1", "Introduction: hook, background, thesis last."], ["2 · 3 · 4", "Body: point, fact, connecting sentence."], ["5", "Conclusion: thesis in new words, one idea."], ["Always", "Indent each paragraph."]], "icon-pen.png"),
  { type: "handout", label: "Early finishers", note: "Part A is your check. Part B gets you ready for the Expo.", foot: "Do not start this sheet until your essay is done." },
  { type: "walk", part: "A" },
  C.rows("Hand it in", "Hand in", "Hand in every page", [["On top", "Your essay, pages in order."], ["Behind it", "Your draft."], ["Check", "Is your name on every page?"]]),
  C.rows("Next class", "Next class", "Two things next class", [["Cold write", "One paragraph. A new question and a new fact card. 25 minutes. For marks."], ["Expo", "You explain your “why” question for two minutes in a small group."], ["Study?", "No. You already know how to do this."]]),
  { type: "walk", part: "B", withExample: true },
  { type: "checkout", label: "Check-out", canDo: "I can write a five-paragraph essay that explains why.", question: "Which part of your essay are you most proud of, and why?", answer: "Any part of the essay, with a reason. Personal answer: no key.", accept: ["my thesis because", "my body paragraph because", "my introduction because", "my conclusion because"], activities: ["Write your essay", "Check and hand in", "Expo notes"] },
  C.next("Next class: cold write and Expo", [["Cold write", "one paragraph, for marks"], ["Practise", "partner speaking"], ["Explainer Expo", "small groups, not marked"]]),
  C.agenda([["Handed in?", "Your essay and your draft."], ["Finish", "Part B, your Expo notes."], ["Block G", "Next class: Friday, January 22."], ["Block C", "Next class: Monday, January 25."]])],
 texts: {},
 goodCopy: [{ lvl: "ELL 3", title: "My Essay", lines: 14, gap: 300, extraLines: 19, steps: "Write your five-paragraph essay in dark pen. Indent each paragraph. Your thesis is the last sentence of your introduction. Each body paragraph has a point, a fact and a connecting sentence. Need more room? Take a second sheet.",
  checks: ["My thesis answers my question.", "Five paragraphs, each indented.", "A connecting sentence in each body paragraph.", "Complete sentences, capitals and periods."], rubric: C.essayRubric }],
 worksheet: { objective: "Check your essay before you hand it in. Then get ready for the Expo.", outcomes: "W15 revise and self-edit",
  parts: [Object.assign(C.check("A", ["My name is on every page.", "My thesis ends my introduction.", "Each body paragraph has a fact.", "Each fact has a connecting sentence.", "My conclusion uses new words.", "I read every sentence once more."]), { title: "Before you hand in your essay" }),
   C.lines("B", "My two-minute explainer", "Write key words only. You will talk, not read.", ["My “why” question", "Why is the lunch line so slow?"], ["My answer:", "Fact 1 and what it shows:", "Fact 2 and what it shows:", "A question for my listeners:"], "Two minutes is about ten sentences. You know this topic better than anyone in the room.", { lines: 1 })] }
};
