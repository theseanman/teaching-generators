// ELL12 U3 L08 — Unit 3 Quiz, PART A PEER-MARKED in the same class. Built Nov 30 2026 to the spec Sean approved.
// Data: ELL12_U03_testdata.js (one source for the papers, the key and this deck). The loose answer-sheet trial: a questions
// packet (nothing written on it), a loose Part A answer sheet (partners mark it; Section E is fixed ON the paragraph printed
// on it) and a Part B writing sheet with the rubric on the back, which Mr. Reid marks.
// 60-minute standing order: 40-minute write + 2 swap + 12 marking Part A + 3 hand back and in = 57. The rest of the period
// is a short "Looking back at Unit 3" in exercise books, the English 8 Unit 3 routine (not collected).
// Next-class slide left BLANK (Sean, Nov 30) — a placeholder he fills in once the next class is known; the lesson check
// requires the slide to exist. Agendas close the deck.
// Build: node check_lesson.js lessons/ELL12_U03_L08.js && node render_deck.js lessons/ELL12_U03_L08.js out/ELL12_U03_L08 v1
const D = require("./ELL12_U03_testdata.js"), MK = require("../marking.js");
const T = D.unit, P = D.partB.unit;
module.exports = {
 course: "ELL12", testDeck: true,
 meta: { unit: 3, unitTitle: "A Celebration I Remember", lesson: 8, title: "Unit 3 Quiz", subtitle: "Show what you can do, then mark Part A together", month: "December" },
 banner: { obj: "Show what you learned in Unit 3, then mark a partner's Part A together.",
   std: "ELL 1: W7 · W9 · W8 · W2 · W5 · Part B W4 · W3 · W2 · W8  •  ELL 2: W4 · W6 · W8 · W2 · W7 · Part B W3 · W4 · W5 · W7", lit: ["COM", "TH", "PS"] },
 plan: {
  objective: `Students write the Unit 3 quiz (ELL 1 /${T["1A"].total}, ELL 2 /${T["2A"].total}, it counts) in 40 minutes, swap answer sheets with a same-level partner and mark Part A together. You mark Part B.`,
  outcomes: "ELL 1 and ELL 2: the Term 2 outcomes on the approved Unit 3 map.",
  schwerpunkt: "every student writes the whole quiz under quiz conditions; marking Part A afterward never comes out of writing time.",
  schwerStep: 2,
  materials: "Deck · ELL 1 and ELL 2 questions packets, answer sheets and writing sheets (ELL12_U03_UnitQuiz), one each plus spares · pencils and erasers · a coloured pen for every student · ELL12_U03_TestKeys (the quiz key) for you · exercise books · a tray",
  timing: "80 minutes",
  steps: [
   ["3", "How the quiz works", "It counts. Pencil only, work alone, no phones or translators. 40 minutes. Hand out three things to each student at THEIR level: the questions packet, the answer sheet and the writing sheet. Names on the answer sheet and the writing sheet."],
   ["40", "Write the Unit 3 quiz", "Part A answers on the answer sheet; Section E is fixed ON the paragraph printed on the answer sheet. Part B on the writing sheet: a birthday, holiday or family day, DIFFERENT from the good copy. Call ten and five minutes left."],
   ["2", "Swap answer sheets", "Pencils away, coloured pens out. Swap ANSWER SHEETS with a partner at the SAME level. The marker writes Marked by and their name. Writing sheets stay face down."],
   ["12", "Mark Part A together", "Section by section, levels alternating: the questions, then the answers. Joined sentences (ELL 1 D): one mark only when it is one sentence with the comma. Find and fix: +1 for each mistake fixed on the paragraph, nothing else. Circled answers are yours to decide."],
   ["3", "Part B, then hand it in", "Show the four rubric lines for each level: Mr. Reid marks Part B. Answer sheets back to their owners to check the adding; answer sheets and writing sheets into the tray, questions packets collected separately."],
   ["15", "Looking back at Unit 3", "In exercise books, two sentences: one thing I can do now that I could not do in Lesson 1, and one thing I will practise. Not collected."],
   ["5", "Next class and agendas", "The next-class slide is a placeholder: type in what comes next. Then agendas."] ],
  diff: "Support: read an instruction aloud if asked; nothing else during the quiz. During marking, partners may read each answer on the screen aloud before marking it. Extension: early finishers reread Part B against its checklist.",
  assess: "Summative, Term 2. Check the Part A peer marking against ELL12_U03_TestKeys before entering, especially circled answers. Each section has its level band on its total slide. Mark Part B yourself on the four rubric lines on the back of the writing sheet. A blank Part B scores 0.",
  homework: "None tonight.",
  watch: "Students writing on the questions packet. Part B about the same celebration as the good copy. Markers writing over answers or touching Part B. Time: writing and marking end by minute 57." },
 shape: [["How the quiz works", "instructions"], ["Write the Unit 3 quiz", "quiz"], ["Swap answer sheets", "partner marking"],
   ["Mark Part A together", "partner marking"], ["How Part B is marked", "rubric"], ["Looking back at Unit 3", "exercise book"]],
 sequence: [
  { type: "title", label: "Today's lesson" },
  { type: "rows", label: "How it works", tag: "Unit 3 quiz", head: "How the quiz works", rows: [
    ["Two parts", "Part A (words and grammar), then Part B (writing)."], ["Marks", `ELL 1: ${T["1A"].total}. ELL 2: ${T["2A"].total}. This quiz counts.`],
    ["Alone", "Pencil only. No phones. No talking."], ["Time", "40 minutes."]] },
  { type: "rows", label: "Three papers", tag: "Unit 3 quiz", head: "You have three papers", rows: [
    ["Questions", "Read them. Write NOTHING on this booklet."], ["Answer sheet", "Your Part A answers. Section E: fix the paragraph on it."],
    ["Writing sheet", "Your Part B story. Name at the top."]] },
  { type: "rows", label: "Write now", tag: "Unit 3 quiz", head: "Write the Unit 3 quiz now", rows: [
    ["Part A", "Read each section. Look at the example first."],
    ["Part B", "A birthday, holiday or family day — NOT the one in your good copy."],
    ["Finished?", "Tick the Part B checklist. Turn your papers over. Read quietly."]] },
  { type: "rows", label: "Swap answer sheets", tag: "Swap and mark", head: "Pencils down. Swap answer sheets.", rows: [
    ["1", "Put your pencil away. Take a coloured pen."], ["2", "Swap ANSWER SHEETS with a partner at YOUR level."],
    ["3", "At the top, write: Marked by + your name."]] },
  { type: "rows", label: "How to mark", tag: "Swap and mark", head: "How to mark Part A", rows: [
    ["✓", "Right: tick it. +1 means one mark."], ["✗", "Wrong: cross it. Write the right answer beside it."],
    ["?", "Not sure? Circle it. Mr. Reid decides."], ["Never", "Never change your partner's writing. Do not mark Part B."]] },
  ...MK.partA(T, { whole: true }),
  { type: "rows", label: "Part B: ELL 1", tag: `Part B · ELL 1 · ${P["1A"].out} marks`, head: "ELL 1 · Part B: Mr. Reid marks it", rows:
    P["1A"].crit.map(k => D.RUB[k][0].split(" · ")) },
  { type: "rows", label: "Part B: ELL 2", tag: `Part B · ELL 2 · ${P["2A"].out} marks`, head: "ELL 2 · Part B: Mr. Reid marks it", rows:
    P["2A"].crit.map(k => D.RUB[k][0].split(" · ")) },
  { type: "rows", label: "Hand it in", tag: "Before you go", head: "Give it back, then hand it in", rows: [
    ["1", "Give the answer sheet back to its owner."], ["2", "Owner: check the Part A adding."],
    ["3", "Answer sheet and writing sheet go in the tray. Questions stay on your desk."]] },
  { type: "rows", label: "Looking back", tag: "In your exercise book", head: "Looking back at Unit 3", rows: [
    ["1", "One thing I can do now that I could not do in Lesson 1."], ["2", "One thing I will practise."]] },
  { type: "nextshape", label: "Next class", head: "Next class", noCountdown: true, items: [["To come", "Mr. Reid will fill this in"]] },
  { type: "rows", label: "Agendas", tag: "Before you go", head: "Take out your agenda", icon: "icon-calendar.png", rows: [
    ["Today", "The Unit 3 quiz is done."], ["Homework", "None tonight."]] } ]
};
