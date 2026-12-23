// ELL3 U4 L08 (Class 8) — Cold Write and Explainer Expo. Fri Jan 22 (G) and Mon Jan 25 (C) 2027, 80 min. Outline approved by Sean Dec 18 and Dec 22 2026.
// COLD WRITE = SUMMATIVE, one paragraph, unseen fact card; a DIFFERENT card for each block (G: Mona Lisa; C: pulling the goalie), facts checked Dec 22 2026
// (Smithsonian, History.com, RNZ; NHL.com, Deseret News, Big Think). Rubric W7 · W5/W9 · W12/W14: the essay lines without W6. The Expo is not marked.
// Build: ALLOW_WARN=1 bash build.sh lessons/ELL3_U04_L08.js v1 v1  then  node make_goodcopy.js lessons/ELL3_U04_L08.js out/ELL3_U04_L08 v1
const C = require("./u04_common.js");
module.exports = {
 course: "ELL3",
 meta: { unit: 4, unitTitle: "The Why Files", lesson: 8, title: "Cold Write and Explainer Expo", subtitle: "Write alone. Then teach us something.", month: "January" },
 banner: { obj: "Write one paragraph that explains a new question, then teach your own.", std: "W7 thesis  ·  W5 · W9 explaining  ·  W12 · W14 sentences", lit: ["COM", "TH", "PS"] },
 plan: {
  intent: { goal: "Show what each student can write alone, then celebrate what they learned.", keySteps: ["Everyone writes one paragraph with a thesis, alone.", "Everyone explains their question to a small group.", "Everyone asks another student a question."],
   endState: "On my desk: every cold write with a name on it, and every fact card. Every student has spoken for about two minutes." },
  objective: "Students write one expository paragraph from a fact card they have never seen, then explain their own question in a small group.", outcomes: "W5 · W7 · W9 · W12 · W14",
  schwerpunkt: "every student writes the cold write alone, in quiet, with the full 25 minutes. The Expo never takes time from it.", schwerStep: 1,
  prep: [["fact cards", "print the cold-write card for the block, one each: G has the Mona Lisa, C has the goalie. No cutting. Do not show them before class", "Fri Jan 22, Block G"]],
  materials: "Deck · Cold Write sheet with the rubric on the back, one each · cold-write fact cards for the block · Class 8 worksheet, one each · Expo notes from Class 7 · timer.", timing: "80 minutes",
  steps: [["5", "How the cold write works", "No Kahoot. Cold means you have not seen it before. One new question, one new card, one paragraph. Read the three rubric lines on the back. Hand out the cards face down."],
   ["25", "Cold write", "★ Schwerpunkt. Silent. Pen. No phones, no duotang, no help with ideas; you may read one word aloud if asked. Call ten and three minutes left. Collect sheets AND cards."],
   ["8", "Practise your explainer", "Take out the Expo notes. One turn each with a partner, two minutes, timed. Talk, do not read."],
   ["26", "Explainer Expo", "Groups of four. Two minutes to explain, one minute of questions, then the next person. When all four are done, mix the groups if there is time. Listeners fill in Part A."],
   ["8", "Looking back (Part B)", "Two sentences in Part B, then share one with the room."],
   ["8", "Check-out and agendas", "Check-out on phones, then agendas. Collect the worksheets."]],
  diff: "Support for the cold write: extra time while others practise. For the Expo: a student may explain to one partner. Extension: answer the group’s question with a fact from the card.",
  assess: "★ SUMMATIVE (cold write), Term 2: three lines, printed descriptors. Compare it with the essay: a big gap tells you how much support the student still needs. The Expo is not marked. Interim levels are due Friday, January 29.",
  homework: "None.",
  watch: "Students who copy facts in order with no thesis: point to the first rubric line, say nothing else. Block G telling Block C about the test: the questions are different. Students reading their notes word for word in the Expo." },
 shape: [["How the cold write works", "instructions"], ["Cold write", "one paragraph, for marks"], ["Practise your explainer", "partner speaking"], ["Explainer Expo", "small groups"], ["Looking back", "worksheet"], ["Check-out", "on your phone"]],
 sequence: [{ type: "title", label: "Today’s lesson" }, C.goals(["Write one paragraph alone.", "Explain your “why” question.", "Ask someone a good question."]),
  C.rows("How it works", "Cold write · for marks", "How the cold write works", [["New", "A question and a fact card you have never seen."], ["Write", "ONE paragraph, seven to ten sentences."], ["Time", "25 minutes."], ["Alone", "No phones, no notes, no talking."]]),
  C.rows("What your paragraph needs", "Cold write · for marks", "What your paragraph needs", [["Thesis", "First sentence. Answer the question with because."], ["Facts", "Two or three that support it. Not every fact helps."], ["Connect", "After each fact, say what it shows."], ["End", "One closing sentence."]], "icon-pen.png"),
  C.rows("Write now", "Cold write · 25 minutes", "Turn over your card. Write.", [["First 5 min", "Read the card. Choose your facts."], ["Next 17 min", "Write your paragraph in pen."], ["Last 3 min", "Read it again. Fix it."]]),
  C.rows("Hand it in", "Cold write", "Pens down. Hand in two things.", [["1", "Your paragraph, with your name on it."], ["2", "Your fact card."]]),
  { type: "speaking", label: "Practise", head: "Practise your explainer", icon: "icon-friends.png", big: "Two minutes each.", englishOnly: true, prompt: "Use your notes. Look at your partner.", frames: ["My question is: Why ______?", "The answer is that ______.", "This means that ______."] },
  C.rows("How the Expo works", "Explainer Expo", "Explainer Expo", [["Groups of 4", "One explains. Three listen."], ["2 minutes", "Explain your “why” question."], ["1 minute", "Listeners ask questions."], ["Then", "The next person starts."]], "icon-friends.png"),
  { type: "handout", label: "Your worksheet", note: "Listeners: write one line about each speaker.", foot: "Part B comes after the Expo." },
  { type: "walk", part: "A", withExample: true }, { type: "walk", part: "B", withExample: true }, { type: "walk", part: "C" },
  { type: "checkout", label: "Check-out", canDo: "I can explain why something happens, in writing and aloud.", question: "What is the most interesting thing you learned from another student today?", answer: "Any fact or idea from a classmate’s explainer. Personal answer: no key.", accept: ["I learned that", "the reason is", "because"], activities: ["Cold write", "Practise your explainer", "Explainer Expo", "Looking back"] },
  C.next("Next class", [["To come", "Mr. Reid will tell you"]]),
  C.agenda([["Finished", "Unit 4: The Why Files."], ["Coming back", "Your essay and your paragraph, with feedback."], ["Homework", "None tonight."]])],
 texts: {},
 goodCopy: [{ lvl: "ELL 3", title: "Cold Write: One Paragraph", lines: 14, gap: 300, steps: "Read the question on your fact card. Write ONE paragraph of seven to ten sentences that answers it. Start with a thesis that uses because. Choose two or three facts that support it, and say what each one shows.",
  checks: ["My first sentence is my thesis.", "I chose facts that support it.", "I said what each fact shows.", "Complete sentences, capitals and periods."], rubric: C.coldRubric }],
 worksheet: { objective: "Listen to three explainers, then look back at the unit.", outcomes: "W15 revise and self-edit (looking back at my own writing)",
  parts: [C.lines("A", "What I learned at the Expo", "Write one line about each speaker in your group.", ["Speaker and question", "Mina: Why does popcorn pop?"], ["Speaker 1 and question, and one thing I learned:", "Speaker 2 and question, and one thing I learned:", "Speaker 3 and question, and one thing I learned:"], "Listen for the reason. Write it in your own words."),
   C.lines("B", "Looking back at The Why Files", "Write one full sentence for each.", ["Something I can do now", "I can write a sentence that says what a fact shows."], ["One thing I can do now that I could not do in Class 1:", "One thing I will practise in my next piece of writing:"], "Think about your thesis, your facts and your connecting sentences."),
   Object.assign(C.check("C", ["I handed in my paragraph.", "I handed in my fact card.", "I explained my question.", "I asked someone a question."]), {})] }
};
