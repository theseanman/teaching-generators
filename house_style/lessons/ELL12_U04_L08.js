// ELL12 U4 L08 (Class 8) — Unit 4 Quiz and Museum Opening. Fri Jan 22 (E) and Mon Jan 25 (A) 2027, 80 min. Outline approved by Sean Dec 18 and Dec 22 2026.
// Quiz: ELL12_U04_testdata.js. 30 min writing + 2 swap + 10 marking Part A + 3 hand in = 45 (inside the 60-minute rule), then the museum.
// Museum: panel + good copy on each desk, printed visitor slips (ELL12_U04_VisitorSlips_v1, cut in four). Not marked. No phone check-out today (quiz deck).
// Build: node check_lesson.js, then node render_deck.js lessons/ELL12_U04_L08.js out/ELL12_U04_L08 v1
const C = require("./u04_common.js"), D = require("./ELL12_U04_testdata.js"), MK = require("../marking.js"), T = D.unit, P = D.partB.unit;
module.exports = {
 course: "ELL12", testDeck: true,
 meta: { unit: 4, unitTitle: "Between Two Cultures Museum", lesson: 8, title: "Quiz and Museum Opening", subtitle: "Show what you know. Then open the doors.", month: "January" },
 banner: { obj: "Write the Unit 4 quiz, then open our museum.", std: "ELL 1: W10 · W11 · Part B W4 · W10 · W11 · W5  •  ELL 2: W3 · W4 · W2 · W7", lit: ["COM", "TH", "PS"] },
 plan: {
  intent: { goal: "Show what each student can do alone, then celebrate three weeks of work.", keySteps: ["Everyone has the full 30 minutes for the quiz.", "Partners mark Part A together, one answer at a time.", "Every exhibit gets at least two visitor slips."],
   endState: "In the tray: answer sheets and writing sheets, with names. Every student has read other exhibits and answered one visitor’s question." },
  objective: `Students write the Unit 4 quiz (ELL 1 /${T["1A"].total}, ELL 2 /${T["2A"].total}), mark Part A with a same-level partner, then visit one another’s exhibits.`, outcomes: "ELL 1: W4 · W5 · W10 · W11. ELL 2: W2 · W3 · W4 · W7.",
  schwerpunkt: "every student gets the full 30 minutes for the quiz. The museum never takes time from it.", schwerStep: 1,
  prep: [["visitor slips", "print and cut in four: three slips for each student", "Fri Jan 22, Block E"]],
  materials: "Deck · quiz question packets, answer sheets and writing sheets, ELL 1 and ELL 2 · answer key for you · a coloured pen for every student · a tray · students’ good copies (photographed) and exhibit panels · visitor slips · tape.", timing: "80 minutes",
  steps: [["3", "How the quiz works", "It counts. Pencil only, no phones or translators. Three papers each, at THEIR level: questions, answer sheet, writing sheet. Names on the last two."],
   ["30", "Write the Unit 4 quiz", "★ Schwerpunkt. Part A on the answer sheet; ELL 2 Section D is fixed ON the paragraph. Part B on the writing sheet: school days and weekends. Call ten and five minutes left."],
   ["2", "Swap answer sheets", "Pencils away, coloured pens out. Swap ANSWER SHEETS with a partner at the SAME level. Writing sheets stay face down."],
   ["10", "Mark Part A together", "Section by section, levels alternating: the questions, then the answers. Circled answers are yours to decide."],
   ["3", "Hand it in", "Show the Part B lines for each level. Answer sheets back to owners to check the adding, then answer sheets and writing sheets into the tray."],
   ["5", "Set up the museum", "Hand back the good copies. Panel and good copy side by side on each desk. Three visitor slips for each student."],
   ["22", "Museum opening", "Half the class are curators, half are visitors. Ten minutes, then switch. Visitors read, ask and fill in a slip, and leave it on the desk. English only."],
   ["5", "Curators answer, and agendas", "Each curator reads the slips and answers ONE question aloud. Collect the good copies and panels."]],
  diff: "Support: read an instruction aloud during the quiz if asked, nothing else. In the museum, an ELL 1 student can point to labels while talking. Extension: visitors write a follow-up question that starts with Why or How.",
  assess: "★ SUMMATIVE, Term 2. Check Part A against the key before you enter it, especially circled answers. Mark Part B on the four lines on the back of the writing sheet. The museum is not marked. Term 2 interim levels are due Friday, January 29.",
  homework: "None tonight.",
  watch: "Students writing on the question packet. ELL 2 Part B with three differences: they need ONE. Exhibits with no visitors: send people there. If the quiz runs late, one museum round is enough." },
 shape: [["Unit 4 quiz", "thirty minutes"], ["Mark Part A together", "partner marking"], ["Set up the museum", "everyone helps"], ["Museum opening", "curators and visitors"], ["Curators answer", "whole class"]],
 sequence: [{ type: "title", label: "Today’s lesson" },
  C.rows("How it works", "Unit 4 quiz", "How the quiz works", [["Two parts", "Part A: words and grammar. Part B: writing."], ["Marks", `ELL 1: ${T["1A"].total}. ELL 2: ${T["2A"].total}. This quiz counts.`], ["Alone", "Pencil only. No phones. No talking."], ["Time", "30 minutes."]]),
  C.rows("Three papers", "Unit 4 quiz", "You have three papers", [["Questions", "Read them. Write NOTHING on this booklet."], ["Answer sheet", "Your Part A answers."], ["Writing sheet", "Your Part B paragraph."]]),
  C.rows("Write now", "Unit 4 quiz · 30 minutes", "Write the Unit 4 quiz now", [["Part A", "Look at the example first."], ["Part B", "School days and weekends."], ["Finished?", "Check it. Turn your papers over."]]),
  C.rows("Swap answer sheets", "Swap and mark", "Pencils down. Swap answer sheets.", [["1", "Take a coloured pen."], ["2", "Swap with a partner at YOUR level."], ["3", "At the top, write: Marked by + your name."]]),
  C.rows("How to mark", "Swap and mark", "How to mark Part A", [["✓", "Right: tick it."], ["✗", "Wrong: cross it. Write the right answer beside it."], ["?", "Not sure? Circle it. Mr. Reid decides."], ["Never", "Do not mark Part B."]]),
  ...MK.partA(T, { whole: true }),
  C.rows("Part B: ELL 1", `Part B · ELL 1 · ${P["1A"].out} marks`, "ELL 1 · Part B: Mr. Reid marks it", P["1A"].crit.map(k => D.RUB[k][0].split(" · "))),
  C.rows("Part B: ELL 2", `Part B · ELL 2 · ${P["2A"].out} marks`, "ELL 2 · Part B: Mr. Reid marks it", P["2A"].crit.map(k => D.RUB[k][0].split(" · "))),
  C.rows("Hand it in", "Quiz finished", "Give it back, then hand it in", [["1", "Give the answer sheet back to its owner."], ["2", "Owner: check the adding."], ["3", "Answer sheet and writing sheet go in the tray."]]),
  C.rows("Set up the museum", "Museum opening", "Set up your exhibit", [["Left", "Your exhibit panel."], ["Right", "Your good copy."], ["Take", "Three visitor slips."], ["Clear", "Everything else goes under your desk."]], "icon-pen.png"),
  C.rows("How the museum works", "Museum opening", "Curators and visitors", [["Curators", "Stand at your exhibit. Welcome people."], ["Visitors", "Read, look, and ask one question."], ["Write", "Fill in a visitor slip. Leave it on the desk."], ["Switch", "After ten minutes."]], "icon-friends.png"),
  { type: "speaking", label: "Museum opening", head: "The museum is open!", icon: "icon-friends.png", big: "Look. Read. Ask.", englishOnly: true, prompt: "Visit at least two exhibits.", frames: ["Curator: Welcome! My exhibit is about ______.", "Visitor: Why do people ______?", "Visitor: I did not know that ______."] },
  C.rows("Curators answer", "Museum opening", "Answer one question", [["Read", "Your visitor slips."], ["Choose", "The most interesting question."], ["Answer", "Tell the class in one or two sentences."]]),
  C.next("Next class", [["To come", "Mr. Reid will tell you"]]),
  C.agenda([["Finished", "Unit 4: Between Two Cultures Museum."], ["Hand in", "Your good copy and your panel."], ["Homework", "None tonight."]])]
};
