// ELL12 U4 L07 (Class 7) — The Good Copy, FOR MARKS. Wed Jan 20 (E) and Thu Jan 21 (A) 2027, 66 min. Outline approved by Sean Dec 18 and Dec 22 2026.
// SUMMATIVE, Term 2. ELL 1: W4 W10 W11 W5; ELL 2: W3 W4 W2 W7. No Kahoot. PHOTOGRAPH the good copies before Class 8: students need the originals for the museum. Interim levels due Fri Jan 29.
// Build: ALLOW_WARN=1 bash build_ell12.sh lessons/ELL12_U04_L07.js v1 v1
const C = require("./u04_common.js"), { L1, L2 } = C;
const notes = f => f(C.lines("B", "I am the curator", "Get ready to talk about your exhibit. Write short notes.", ["Welcome! My exhibit is about …", "school lunch in Seoul and Richmond"], ["Welcome! My exhibit is about …", "One thing to look at:", "One thing that surprised me:"], "Curators talk to visitors. Practise this at home once.", { lines: 1 }));
module.exports = {
 course: "ELL12", countdown: "Unit quiz next class",
 meta: { unit: 4, unitTitle: "Between Two Cultures Museum", lesson: 7, title: "The Good Copy", subtitle: "Your placard, in your best writing.", month: "January" },
 banner: { obj: "Write the good copy of your placard and hand it in.", std: "ELL 1: W4 · W10 · W11 · W5  •  ELL 2: W3 · W4 · W2 · W7", lit: ["COM", "TH", "PS"] },
 plan: {
  intent: { goal: "Each student writes their best placard, because it is the main mark of the unit.", keySteps: ["Everyone is writing by minute 7.", "Everyone checks before handing in.", "Everyone hands in every page."],
   endState: "On my desk: every good copy, name on every page, draft behind it. Nobody takes a good copy home." },
  objective: "Students write the final placard from their own draft, check it against the rubric, and hand it in for marks.", outcomes: "ELL 1: W4 · W5 · W10 · W11. ELL 2: W2 · W3 · W4 · W7.",
  schwerpunkt: "the good copy is finished AND handed in before the bell. Won by starting to write at once.", schwerStep: 1, prep: [],
  materials: "Deck · Good Copy sheets with the rubric on the back, ELL 1 and ELL 2 · second sheets (two each for ELL 2) · Class 7 worksheets · students’ drafts · dark pens · stapler · timer.", timing: "66 minutes (Wednesday and Thursday blocks are short)",
  steps: [["5", "Open your draft", "No Kahoot. Good Copy sheets are on the desks as they come in. Name on every page. Drafts open. Show the get-ready slide."],
   ["45", "Write the good copy", "★ Schwerpunkt. Silent. ELL 1 writes one paragraph; ELL 2 writes five. Drafts are allowed; phones and translators are not. Call 30, 15 and 5 minutes left. ELL 1 students who finish early do Part B."],
   ["6", "Check and hand in (Part A)", "Six tick boxes. Fix anything not ticked. Staple the draft behind the good copy. Collect every page."],
   ["5", "The quiz and the museum", "Show what is on the quiz and what the museum needs. Panels must come next class."],
   ["5", "Check-out and agendas", "Check-out on phones, then agendas."]],
  diff: "Support: an ELL 1 student may copy the draft sentence by sentence. An ELL 2 student may write four paragraphs and say so on the sheet. Extension: ELL 2 adds a second example to one paragraph.",
  assess: "★ SUMMATIVE, Term 2. Photograph every page TODAY, name showing: students need the paper back for the museum next class. Four lines, printed descriptors. The draft is not marked.",
  homework: "Study for the quiz. Finish your panel drawing. Finish Part B.",
  watch: "Second sheets with no name. ELL 2 writing one long block: point to the indents in the draft. Anyone writing at the bell: collect it anyway." },
 shape: [["Open your draft", "get ready"], ["Write your good copy", "independent, for marks"], ["Check and hand in", "tick boxes"], ["The quiz and the museum", "what is next"], ["Check-out", "on your phone"]],
 sequence: [{ type: "title", label: "Today’s lesson" }, C.goals(["Write your good copy.", "Check it.", "Hand in every page."]),
  C.rows("Get ready", "For marks", "Get ready to write", [["Desk", "Your draft and a dark pen."], ["Away", "Phones and translators."], ["Name", "On every page."], ["Start", "Indent the first line. Go!"]], "icon-pen.png"),
  C.rows("ELL 1: write", "ELL 1 · 45 minutes", "ELL 1: one paragraph", [["1", "Topic sentence with two places."], ["2", "Three differences, with examples."], ["3", "One sentence with because."], ["4", "A closing sentence."]]),
  C.rows("ELL 2: write", "ELL 2 · 45 minutes", "ELL 2: five paragraphs", [["1", "Introduction. Thesis last."], ["2 · 3 · 4", "Point, examples, explanation."], ["5", "Conclusion, with a new idea."], ["Always", "Indent every paragraph."]]),
  { type: "handout", label: "When you finish", note: "Part A is your check. Part B is for the museum.", items: [["A", "Before you hand it in"], ["B", "I am the curator"]], foot: "Do not start this sheet until your good copy is done." },
  { type: "walk", part: "1A-A" }, { type: "walk", part: "2A-A" },
  C.rows("Hand it in", "Hand in", "Hand in every page", [["On top", "Your good copy, pages in order."], ["Behind it", "Your draft."], ["Check", "Is your name on every page?"]]),
  C.rows("Quiz: ELL 1", "Next class · ELL 1", "ELL 1: on the quiz", [["Words", "Plurals: tray → trays"], ["Who", "He, she, it, they, we"], ["Small words", "A, an, the · there is, there are"], ["Writing", "A short paragraph on a new topic"]]),
  C.rows("Quiz: ELL 2", "Next class · ELL 2", "ELL 2: on the quiz", [["Thesis", "Thesis, topic or fact?"], ["Linking", "However, while, because …"], ["Fix it", "Find the mistakes in a paragraph"], ["Writing", "One body paragraph on a new topic"]]),
  { type: "walk", part: "1A-B" }, { type: "walk", part: "2A-B" },
  { type: "checkout", label: "Check-out", canDo: "I can write about one custom in two places.", question: "Which sentence in your good copy do you like best? Copy it.", answer: "Any full sentence from the student’s own good copy. Personal answer: no key.", accept: ["a full sentence with a capital and a period"], activities: ["Write your good copy", "Check and hand in", "The quiz and the museum"] },
  C.next("Next class: quiz and museum opening", [["Unit 4 quiz", "thirty minutes"], ["Mark Part A", "partner marking"], ["Museum opening", "bring your panel!"]]),
  C.agenda([["★ BRING", "Your finished exhibit panel!"], ["Countdown", "Unit quiz next class."], ["Block E", "Next class: Friday, January 22."], ["Block A", "Next class: Monday, January 25."]])],
 texts: {},
 goodCopy: [
  { lvl: "ELL 1", suffix: "1A", lines: 14, title: "My Placard: Good Copy", steps: "Write your whole paragraph again, neatly, in pen. Indent the first line. Topic sentence, three differences with examples, one because, and a closing. Write on every line.", extraLines: 19, gap: 300,
    checks: ["My first sentence names two places.", "Three differences, each with an example.", "Plurals, a, an and the are checked.", "Capitals and end marks are checked."], rubric: C.rub1 },
  { lvl: "ELL 2", suffix: "2A", lines: 14, gap: 300, extraLines: 19, title: "My Placard: Good Copy", steps: "Write your five paragraphs again, neatly, in pen. Indent each one. Introduction with a thesis, three body paragraphs, and a conclusion. Write on every line. Need more room? Take a second sheet.",
    checks: ["My thesis lists three differences.", "Each body paragraph has examples from both places.", "I used different linking words.", "Capitals and punctuation are checked."], rubric: C.rub2 }],
 sheets: [
  { lvl: "ELL 1", suffix: "1A", label: "ELL 1", objective: "Check your good copy, then get ready for the museum.", outcomes: "ELL 1  W5 Capitals and end marks  •  W10 Plurals and pronouns  •  W11 Articles" },
  { lvl: "ELL 2", suffix: "2A", label: "ELL 2", objective: "Check your good copy, then get ready for the museum.", outcomes: "ELL 2  W9 Revise and edit  •  W7 Capitals and punctuation" }],
 worksheet: { parts: [
  L1(Object.assign(C.check("A", ["My name is on every page.", "My first sentence names two places.", "I have three differences.", "I used because.", "Plurals and a, an, the are right.", "Capitals and end marks are right."]), { title: "Before you hand it in" })), notes(L1),
  L2(Object.assign(C.check("A", ["My name is on every page.", "My thesis lists three differences.", "I have five paragraphs, each indented.", "I explained each difference.", "I used different linking words.", "Capitals and punctuation are right."]), { title: "Before you hand it in" })), notes(L2) ] }
};
