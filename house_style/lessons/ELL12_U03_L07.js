// ELL12 U3 L07 — Revising, Editing and the Good Copy. ALL content here; the renderer holds the design.
// Built Nov 30 2026 to the spec Sean approved the same day. Unit 3 "A Celebration I Remember", lesson 7 of 7; the unit
// QUIZ follows next class (Sean, Nov 30: every assessment this term is called a quiz).
// Sean's choices Nov 30: was/were is TAUGHT IN THE LESSON BODY, not the warm-up, "so I don't skip it if short on time" —
// teaching slide + ELL 2 Part A — so ELL 2 W6 (subject/verb agreement) can be fairly quizzed; warm-up game "Say It Better";
// the Lesson 6 draft is STAPLED BEHIND the good copy, but only the good copy is marked.
// Lesson 6 drafts were not collected: students who were not called up in Lesson 6 come to the desk first.
// The good copy is SUMMATIVE, Term 2, MARKED ON ITS OWN with the Unit 3 rubric (approved Nov 30, printed on the back of
// the Good Copy sheet, the same rubric that was on the back of the Lesson 6 worksheet):
//   ELL 1: W4 story in order · W3 feeling with because · W2 and/but/so · W8 past tense
//   ELL 2: W3 beginning, middle, end · W4 transitions · W5 past tenses · W7 capitals and punctuation
// Evidence today (Sean, Nov 30 "sure"): ELL 1 W12 = the "I need help with" line in Part B; ELL 2 W9 = the Part B revision.
// Countdown: "Unit quiz next class".
// v2 Nov 30: the four -ed spelling rules were NOT taught in Lesson 2 (Sean). They are taught here in the lesson body,
// after was/were, with an ELL 2 Part B "Spell the past", so the quiz's ELL 2 spelling section (W8) is fair. ELL 1's quiz
// keeps to plain -ed, e + d and irregular verbs. ELL 2 warm-up Part B moved to irregular verbs (the rules come later).
const L6 = require("./ELL12_U03_L06.js");
const RUB1 = L6.sheets[0].rubric, RUB2 = L6.sheets[1].rubric;
const vocab = [
  ["revise", "to make your ideas better"], ["edit", "to find and fix mistakes"],
  ["good copy", "the final neat version you hand in"], ["change", "one thing you make different"],
  ["capital", "a big letter: starts, names, I"], ["end mark", ". or ? or !"],
  ["quotation marks", "“ ” around the words someone says"], ["check", "to look again carefully"]];

module.exports = {
 course: "ELL12",
 countdown: "Unit quiz next class",
 meta: { unit: 3, unitTitle: "A Celebration I Remember", lesson: 7, title: "Revising, Editing and the Good Copy", subtitle: "Make it better, then make it final", month: "December" },
 banner: { obj: "Revise and edit your Lesson 6 draft, then write and hand in your good copy.",
   std: "ELL 1: W8 past tense · W12 ask for help  •  ELL 2: W6 was / were · W8 spelling rules · W9 revise and edit", lit: ["COM", "TH", "PS"] },
 plan: {
  objective: "Students learn was / were and the -ed spelling rules, make one revision to their Lesson 6 draft, check it against the rubric, then write the good copy and hand it in before the bell.",
  outcomes: "ELL 1: W8 · W12. ELL 2: W6 · W8 · W9. Good copy: the rubric.",
  schwerpunkt: "the good copy is written AND handed in before the bell, with the Lesson 6 draft stapled behind it.",
  schwerStep: 8,
  materials: "Deck · the Lesson 6 drafts (in duotangs) · ELL 1 and ELL 2 Lesson 7 worksheets · ELL 1 and ELL 2 Good Copy sheets (rubric printed on the back) · pens · stapler · your Lesson 6 call-up list",
  timing: "80 minutes",
  steps: [
   ["8", "Warm-up Parts A and B", "In exercise books, five items per level per Part, side by side. Part A · Vocabulary: editing words. Part B · Grammar: irregular past verbs (ELL 1 went, ate, gave; ELL 2 brought, caught, felt). Reveal one at a time, alternating levels."],
   ["4", "Say It Better", "Warm-up game (skip it if time is short). A flat sentence goes up. Partner A reads it; Partner B says it again so it SHOWS the feeling. Swap each round. English only."],
   ["1", "Title and goals", "Read the three goals: learn was and were, make your draft better, write and hand in your good copy."],
   ["2", "Draft check catch-up", "Anyone not called up in Lesson 6 brings the draft and plan to your desk now. The rest open their Lesson 6 draft."],
   ["6", "Was or were?", "Teaching, BOTH levels, never skipped. I / he / she / it / one name / everyone → was. We / you / they / two names → were. Then the past continuous: We were singing when the lights went out. ELL 2 Part A practises it."],
   ["4", "-ed: four spelling rules", "Teaching, BOTH levels, never skipped. Most verbs + ed (watched); ends in e + d (danced); one vowel + one consonant, double it (stop → stopped); consonant + y → ied (cry → cried). ELL 2 Part B practises it."],
   ["5", "Revise: one change", "Teaching. ELL 1: add a time word or join two sentences with and, but or so. ELL 2: turn ONE told feeling into a shown one. Write the change in the space above your draft line."],
   ["18", "Worksheet Parts", "ELL 1: Part A fix the past verbs; Part B your revision, ending with I need help with (answer those as you circulate); Part C the rubric ticks. ELL 2: Part A was or were; Part B spell the past; Part C your revision; Part D the rubric ticks."],
   ["28", "Write your good copy", "Good Copy sheet. Every change is in; indent the first line; the tick boxes at the foot are the rubric on the back in student words. ★ Collect at the bell — no good copy goes home."],
   ["3", "Exit ticket and hand in", "Exit ticket: one change from draft to good copy. Staple the Lesson 6 draft BEHIND the Good Copy sheet and hand both in."],
   ["1", "Next class and agendas", "Next class is the Unit 3 quiz."] ],
  diff: "Support: ELL 1 students may copy their draft sentence by sentence and make only one change. Extension: ELL 2 early finishers read the good copy aloud quietly once and fix anything that sounds wrong.",
  assess: "★ SUMMATIVE (Term 2): collect every Good Copy sheet with the draft stapled behind it. Mark the good copy ON ITS OWN with the rubric on the back. The draft is not marked. Evidence: ELL 1 W12 = the I need help with line; ELL 2 W9 = the Part B revision.",
  homework: "None. The good copy is handed in today. Study for the Unit 3 quiz.",
  watch: "ELL 2 writing we was / they was. Students copying the draft with no change made. The good copy written as a list. ELL 1 leaving I need help with blank — prompt one real question. Anyone still writing at the bell: collect it anyway." },
 shape: [["Warm-up: words and grammar", "quick practice"], ["Say It Better", "warm-up game"], ["Was or were?", "mini-lesson"], ["-ed: four spelling rules", "mini-lesson"],
   ["Revise: one change", "mini-lesson"], ["Worksheet Parts", "worksheet"], ["Write your good copy", "independent writing"],
   ["Exit ticket and hand in", "hand-in"]],
 sequence: [
  { type: "drill", part: "A", kind: "Vocabulary", lvls: [
    { lvl: "ELL 1", bankLabel: "Editing words", bank: "edit · capital · good copy · end mark · change",
      items: [["A period is an ____.", "end mark"], ["To fix mistakes is to ____.", "edit"],
        ["A big letter is a ____.", "capital"], ["One thing you make different: a ____", "change"], ["The neat final one: the ____", "good copy"]] },
    { lvl: "ELL 2", bankLabel: "Editing words", bank: "quotation marks · revise · check · edit · good copy",
      items: [["Make ideas better: ____", "revise"], ["“ ” around spoken words: ____", "quotation marks"],
        ["Fix mistakes: ____", "edit"], ["The version you hand in: the ____", "good copy"], ["Look again carefully: ____", "check"]] } ] },
  { type: "drill", part: "B", kind: "Grammar", lvls: [
    { lvl: "ELL 1", bankLabel: "Past verbs", bank: "gave · went · saw · ate · made",
      items: [["go → ____", "went"], ["eat → ____", "ate"], ["give → ____", "gave"], ["see → ____", "saw"], ["make → ____", "made"]] },
    { lvl: "ELL 2", bankLabel: "Irregular past", bank: "felt · brought · threw · caught · began",
      items: [["bring → ____", "brought"], ["catch → ____", "caught"], ["feel → ____", "felt"], ["begin → ____", "began"], ["throw → ____", "threw"]] } ] },
  { type: "rows", label: "Say It Better", tag: "Warm-up game", head: "Say It Better: how to play", englishOnly: true, rows: [
    ["1", "A flat sentence goes on the screen."], ["2", "Partner A reads it."],
    ["3", "Partner B says it again so it SHOWS the feeling."], ["4", "Swap each round."]] },
  { type: "rows", label: "Say It Better: the sentences", tag: "Warm-up game", head: "Say it better", englishOnly: true, rows: [
    ["1", "I was happy."], ["2", "I was nervous."], ["3", "My brother was angry."], ["4", "My grandma was proud."], ["5", "We were tired."]] },
  { type: "rows", label: "Say It Better: one way", tag: "Warm-up game · examples", head: "One way to say it better", rows: [
    ["1", "I jumped up and hugged my sister."], ["2", "My hands shook when I held the cake."],
    ["3", "My brother slammed the door."], ["4", "My grandma smiled and took a photo."], ["5", "We fell asleep in the car."]] },
  { type: "title", label: "Today's lesson" },
  { type: "goals", label: "Today's goals", items: [
    "Learn was / were and the -ed spelling rules.", "Make your Lesson 6 draft better.", "Write and hand in your good copy."] },
  { type: "rows", label: "Draft check catch-up", tag: "Before we start", head: "Open your Lesson 6 draft", rows: [
    ["Everyone", "Open your duotang: your Lesson 6 draft and your Lesson 5 plan."],
    ["Not called up?", "Bring your draft and plan to Mr. Reid's desk now."]] },
  { type: "rows", label: "Was or were?", tag: "Teaching 1 of 3", head: "Was or were?", rows: [
    ["was", "I · he · she · it · one name · everyone"], ["were", "we · you · they · two names"],
    ["Example", "My aunt was tired. My cousins were excited."],
    ["Was / were + ing", "We were singing when the lights went out."]] },
  { type: "rows", label: "Was or were? Watch out", tag: "Teaching 1 of 3", head: "Was or were? Watch out", rows: [
    ["Not", "We was happy.  →  We were happy."], ["Not", "My cousins was there.  →  My cousins were there."],
    ["Not", "Everyone were dancing.  →  Everyone was dancing."]] },
  { type: "rows", label: "-ed: four spelling rules", tag: "Teaching 2 of 3", head: "-ed: four spelling rules", rows: [
    ["Most verbs: + ed", "watch → watched · open → opened"], ["Ends in e: + d", "dance → danced · smile → smiled"],
    ["Short: double it", "stop → stopped · plan → planned"], ["Consonant + y: ied", "cry → cried · carry → carried"]] },
  { type: "rows", label: "Revise: one change", tag: "Teaching 3 of 3", head: "Revise: make one change", rows: [
    ["ELL 1", "We ate dinner. We danced.  →  We ate dinner, and then we danced."],
    ["ELL 2", "I was nervous.  →  My hands shook when I picked up the cake."],
    ["Where", "Write your change in the space above the line on your draft."]] },
  { type: "handout", label: "Hand out the worksheet", note: "ELL 1 and ELL 2 worksheets. Name and date first. Your Lesson 6 draft goes beside it.",
    items: [["A", "ELL 1 fix the past verbs · ELL 2 was or were"], ["B", "ELL 1 my revision · ELL 2 spell the past"], ["C", "ELL 1 check · ELL 2 my revision"], ["D", "ELL 1 exit ticket · ELL 2 check"], ["E", "ELL 2 exit ticket", true]],
    foot: "The Good Copy sheet comes after the check." },
  { type: "walk", part: "1A-A", withExample: true }, { type: "reveals", part: "1A-A" },
  { type: "walk", part: "2A-A", withExample: true }, { type: "reveals", part: "2A-A" },
  { type: "walk", part: "2A-B", withExample: true }, { type: "reveals", part: "2A-B" },
  { type: "walk", part: "1A-B", withExample: true }, { type: "reveals", part: "1A-B", good: true },
  { type: "walk", part: "2A-C", withExample: true }, { type: "reveals", part: "2A-C", good: true },
  { type: "walk", part: "1A-C" }, { type: "walk", part: "2A-D" },
  { type: "rows", label: "Write your good copy", tag: "Independent writing", head: "Write your good copy", rows: [
    ["Use", "Your Lesson 6 draft, your change, your ticks."], ["Write", "Indent the first line. One paragraph, neatly, in pen."],
    ["Read", "Read it once more before you hand it in."], ["At the bell", "Hand it in, finished or not."]] },
  { type: "rows", label: "How your good copy is marked: ELL 1", tag: "The rubric · ELL 1", head: "ELL 1: how your good copy is marked", rows: [
    ["W4", "Your story in order: beginning, four events with time words, ending."], ["W3", "A feeling: I was ___ because ___."],
    ["W2", "Joined with and, but or so, with a comma."], ["W8", "Every verb in the past."]] },
  { type: "rows", label: "How your good copy is marked: ELL 2", tag: "The rubric · ELL 2", head: "ELL 2: how your good copy is marked", rows: [
    ["W3", "Hook, events, ending, in ONE moment. Show the feeling."], ["W4", "A transition and comma start each event."],
    ["W5", "Past tense, and was/were ___ing when … once."], ["W7", "Capitals, end marks and dialogue punctuated."]] },
  { type: "pages", label: "The whole sheet again" },
  { type: "exit", part: "1A-D" }, { type: "reveals", part: "1A-D", good: true },
  { type: "exit", part: "2A-E" }, { type: "reveals", part: "2A-E", good: true },
  { type: "rows", label: "Hand it in", tag: "Hand-in", head: "Hand in your good copy", rows: [
    ["On top", "Your Good Copy sheet, with your name."], ["Staple behind it", "Your Lesson 6 draft."],
    ["Now", "Everything goes in the tray before you leave."]] },
  { type: "nextshape", label: "Next class", head: "Next class: Unit 3 Quiz", noCountdown: true, items: [
    ["Unit quiz today", "countdown"], ["Unit 3 quiz", "quiz"], ["Mark Part A with a partner", "peer marking"]] },
  { type: "rows", label: "Agendas", tag: "Before you go", head: "Take out your agenda", icon: "icon-calendar.png", rows: [
    ["Countdown", "Unit quiz next class."],
    ["Study", "Past verbs, was / were, time words, and, but, so."],
    ["Bring", "A pencil and an eraser."]] } ],
 sheets: [
  { lvl: "ELL 1", suffix: "1A", label: "ELL 1", objective: "Fix past verbs, make one change to your draft, then write your good copy.",
    outcomes: "ELL 1  W8 Show awareness of tense  •  W12 Ask for help with editing", vocab,
    remember: "Past verbs: went, ate, saw, gave, made. Was: I, he, she, it. Were: we, you, they." },
  { lvl: "ELL 2", suffix: "2A", label: "ELL 2", objective: "Use was and were correctly, revise your draft, then write your good copy.",
    outcomes: "ELL 2  W6 Show subject/verb agreement  •  W8 Apply spelling rules  •  W9 Revise and edit", vocab,
    remember: "Was: I, he, she, it, one name, everyone. Were: we, you, they, two names. -ed: stop → stopped, cry → cried, dance → danced." } ],
 worksheet: { parts: [
  // ---------------- ELL 1 ----------------
  { key: "1A-A", lvl: "ELL 1", id: "A", title: "Fix the past verbs", kind: "lines", lines: 2,
    instr: "Each sentence has ONE verb that is not right. Write the sentence again, fixed.",
    example: { text: "Then we sing a song.  →", ans: "Then we sang a song." },
    items: [{ text: "First, we goed to the hall.  →", ans: "First, we went to the hall." },
      { text: "My cousins eated a lot of cake.  →", ans: "My cousins ate a lot of cake." },
      { text: "My uncle give me a red envelope.  →", ans: "My uncle gave me a red envelope." },
      { text: "We was very happy.  →", ans: "We were very happy." },
      { text: "Finally, we go home at midnight.  →", ans: "Finally, we went home at midnight." }],
    how: "Find the one verb that is wrong. Change it to the past. Copy the whole sentence with a capital and an end mark." },
  { key: "1A-B", lvl: "ELL 1", id: "B", title: "My revision", kind: "lines", lines: 2,
    instr: "Copy one or two sentences from your Lesson 6 draft. Make them better with a time word, or join them with and, but or so. Then ask one question.",
    example: { text: "We ate dinner. We danced.  →", ans: "We ate dinner, and then we danced." },
    items: [{ text: "From my draft  →", ans: "My cousin opened the gifts. I helped her." },
      { text: "Better  →", ans: "After that, my cousin opened the gifts, and I helped her." },
      { text: "I need help with  →", ans: "Is my ending a good last sentence?" }],
    how: "Copy, then make it better. On the last line, write one real question about your story. Mr. Reid will come and answer it." },
  { key: "1A-C", lvl: "ELL 1", id: "C", title: "Check my draft", kind: "check",
    instr: "Look at your Lesson 6 draft. Fix it, then tick each box when it is true.",
    checks: ["W4  My story is in order.", "W4  Each event starts with a time word.", "W3  I was ___ because ___.",
      "W2  I joined a sentence with and, but or so.", "W8  Every verb is in the past.", "Was / were is right."],
    how: "These are the lines of the rubric on the back of your Good Copy sheet. When every box is ticked, start your good copy." },
  { key: "1A-D", lvl: "ELL 1", id: "D", title: "Exit ticket", kind: "exit", lines: 2,
    instr: "Write one sentence. Then hand in your good copy with your draft stapled behind it.",
    items: [{ text: "One change I made from my draft to my good copy …", reveal: "I joined two sentences with and." }],
    how: "Name one real change you made today." },
  // ---------------- ELL 2 ----------------
  { key: "2A-A", lvl: "ELL 2", id: "A", title: "Was or were?", kind: "cloze",
    instr: "Write was or were on the line. Each word is used more than once.",
    bank: ["were", "was"], bankCols: 2, crossed: [],
    example: { text: "We", ans: "were", tail: " singing when the lights went out." },
    items: [{ text: "My grandmother", ans: "was", tail: " sitting by the window." },
      { text: "The candles", ans: "were", tail: " still burning." },
      { text: "Everyone", ans: "was", tail: " laughing at my cousin." },
      { text: "My sister and I", ans: "were", tail: " carrying the cake when it fell." },
      { text: "I", ans: "was", tail: " holding the camera when the music stopped." }],
    how: "Was: I, he, she, it, one name, everyone. Were: we, you, they, and two names joined with and." },
  { key: "2A-B", lvl: "ELL 2", id: "B", title: "Spell the past", kind: "cloze",
    instr: "Write the past form on the line. Watch the spelling.",
    example: { text: "plan  →", ans: "planned", tail: "" },
    items: [{ text: "cry  →", ans: "cried", tail: "" }, { text: "smile  →", ans: "smiled", tail: "" }, { text: "stop  →", ans: "stopped", tail: "" },
      { text: "hurry  →", ans: "hurried", tail: "" }, { text: "clap  →", ans: "clapped", tail: "" }, { text: "open  →", ans: "opened", tail: "" }],
    how: "Most verbs add -ed. Ends in e: add d. A short verb with one vowel and one consonant: double the last letter. Consonant + y: change y to ied." },
  { key: "2A-C", lvl: "ELL 2", id: "C", title: "My revision", kind: "lines", lines: 2,
    instr: "Find ONE told feeling in your Lesson 6 draft. Write it, then show it instead, then say why your change is better.",
    example: { text: "I was nervous.  →", ans: "My hands shook when I picked up the cake." },
    items: [{ text: "The told feeling from my draft  →", ans: "I was very surprised." },
      { text: "The same moment, shown  →", ans: "I dropped my phone and stared at the stage." },
      { text: "Why my change is better  →", ans: "The reader sees what I did, so they feel the surprise too." }],
    how: "A told feeling names it (happy, nervous). A shown feeling is what your body did. Write the new version above the line on your draft too." },
  { key: "2A-D", lvl: "ELL 2", id: "D", title: "Check my draft", kind: "check",
    instr: "Look at your Lesson 6 draft. Fix it, then tick each box when it is true.",
    checks: ["W3  A hook inside ONE moment, and an ending that shows why it mattered.", "W3  A feeling shown with no feeling word.", "W4  A transition and comma start each event.",
      "W5  Past tense, and was/were ___ing when … once.", "W6  Was and were are right.", "W7  My dialogue: quotation marks, comma inside, said."],
    how: "These are the lines of the rubric on the back of your Good Copy sheet. When every box is ticked, start your good copy." },
  { key: "2A-E", lvl: "ELL 2", id: "E", title: "Exit ticket", kind: "exit", lines: 2,
    instr: "Write one sentence. Then hand in your good copy with your draft stapled behind it.",
    items: [{ text: "The best change I made today, and why …", reveal: "I showed my surprise instead of naming it, so the moment feels real." }],
    how: "Name one change and say why it helped." } ] },
 goodCopy: [
  { lvl: "ELL 1", suffix: "1A", lines: 14, title: "A Celebration I Remember: Good Copy",
    steps: "Write your whole story again, neatly, in pen. Use your Lesson 6 draft and your change. Indent the first line. Write on every line.",
    checks: ["My story is in order, with time words.", "I was ___ because ___.", "I joined a sentence with and, but or so.", "Every verb is in the past."],
    rubric: RUB1 },
  { lvl: "ELL 2", suffix: "2A", lines: 15, gap: 260, title: "A Celebration I Remember: Good Copy",
    steps: "Write your whole moment again, neatly, in pen. Use your Lesson 6 draft and your revision. Indent the first line. Write on every line.",
    checks: ["A hook, one moment, and an ending that shows why it mattered.", "A transition and comma start each event.", "Past tense, and was/were ___ing when … once.", "Capitals, end marks and dialogue checked."],
    rubric: RUB2 } ]
};
