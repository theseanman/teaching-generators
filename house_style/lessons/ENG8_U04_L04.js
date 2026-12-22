// ENG8 U4 L04 (Class 4) — Case 004: What Is Left Out? Thu Jan 14 2027, SHORT BLOCK 66 min. Unit plan approved by Sean Dec 22 2026.
// Everything about the Alder Street skate park is invented. CURRICULUM (BC ELA 8): recognize perspectives and how texts are constructed; evaluate accuracy.
// Build: ALLOW_WARN=1 bash build.sh lessons/ENG8_U04_L04.js v1 v1
const C = require("./u04_common.js");
const A = ["HEADLINE A: Chaos at New Skate Park", "Teens crashed, argued and broke equipment at the opening of the Alder Street skate park on Saturday.", "Photo A shows two teens shouting, face to face."];
const B = ["HEADLINE B: Skate Park Opening a Perfect Day", "Families smiled in the sun as the Alder Street skate park opened on Saturday.", "Photo B shows a girl laughing as she holds up her board."];
const F = ["About 200 people came to the opening. The park was open for six hours.", "One skateboard broke. Three people fell, and nobody was badly hurt.", "Two teens argued over whose turn it was. The argument lasted about one minute.", "Neighbours complained that the music was loud.", "The full photo shows both moments, with a large crowd between them."];
module.exports = {
 course: "ENG8",
 meta: { unit: 4, unitTitle: "Case Files: The Agency", lesson: 4, title: "Case 004: What Is Left Out?", subtitle: "Every line can be true, and the whole can still mislead.", month: "January" },
 banner: { obj: "Find what a text leaves out, explain why, and plan two versions of your own ad.", std: "Comprehend & Connect: perspectives · accuracy · evidence  •  Create & Communicate: plan for a purpose", lit: ["COM", "TH", "PS"] },
 plan: {
  intent: { goal: "Students can say what a text left out and who gains from that, because it is the hardest trick to see.",
   keySteps: ["Every student finds one missing fact in each headline story.", "Every student explains who gains.", "Every student has a plan for two ads."],
   endState: "Every student can prove that a true story can still mislead. Each has a two-version ad plan with a stamp. On my desk: all Class 4 sheets." },
  objective: "Students compare two true stories about one event with the full report, find what each leaves out, then plan an honest and a manipulative ad for their own product.",
  outcomes: "Comprehend & Connect: perspectives, accuracy · Create & Communicate: planning",
  schwerpunkt: "every student names a missing fact AND says how it changes the story. Won in Part A, questions 3 and 4.", schwerStep: 3,
  prep: [], materials: "Deck · Kahoot open in a second tab · Class 4 worksheet, one each · Investigator’s Toolkit (in duotangs) · stamp · timer.", timing: "66 minutes (Thursday block is short)",
  steps: [C.kahootStep(6, "omit, crop and mislead"),
   ["5", "Two headlines, one day", "Show Headline A only. Ask: would you go to this park? Show Headline B. Ask again. Then say it: both stories are about the same afternoon, and every line in both is true."],
   ["5", "Briefing — three ways to leave things out", "Facts, words, pictures. A crop is leaving out with a camera."],
   ["18", "Case 004 — investigate (Part A)", "★ Schwerpunkt. Read the full report together. Teams compare it with both stories and answer Part A; everyone writes. Circulate to questions 3 and 4: the missing fact, then how it changes the story."],
   ["7", "Verdicts and the reveal", "Two teams only, 30 seconds each. Reveal one answer at a time, score it and update the leaderboard."],
   ["17", "Studio — my two versions (Part B)", "Individual from here on: each student will make their OWN two ads. Read the TrailGlow example. Students plan an honest version and a manipulative version. The manipulative one may not contain a false fact: it misleads by technique and by what it leaves out. Stamp."],
   ["8", "Check, Toolkit, check-out and agendas", "Part C tick boxes. Tool 4 on the Toolkit. Check-out. Tell them the solo case is next class. Collect every sheet."]],
  diff: "Support: number the facts in the report and have students cross out every fact that Headline A uses; what is left is what it omitted. Extension: write a fair headline for the same event.",
  assess: "Formative; stamped, not marked. This is the last practice before the marked solo case, so look for students who cannot yet copy an exact line.",
  homework: "Finish the plan if there is no stamp. Review the Toolkit for the solo case.",
  watch: "Students who say one story is a lie: nothing in either is false. Manipulative plans that invent facts. If time runs short, skip the verdicts, not Part B: next studio time is Class 6." },
 countdown: null,
 shape: [["Kahoot", "vocabulary game"], ["Two headlines, one day", "discussion"], ["Three ways to leave things out", "briefing"], ["Case 004", "team investigation"], ["Verdicts", "team speaking"], ["My two versions", "ad planning"], ["Toolkit", "notes"], ["Check-out", "on your phone"]],
 sequence: [C.kahoot(),
  { type: "vocab", label: "Key vocabulary", head: "Key vocabulary", words: [["omit", "to leave something out"], ["crop", "to cut off part of a picture"], ["mislead", "to make someone believe the wrong thing"], ["headline", "the title of a news story"], ["perspective", "the side a story is told from"], ["accurate", "correct in every detail"], ["manipulate", "to control someone in a sneaky way"], ["fair", "showing more than one side"]] },
  { type: "title", label: "Today’s lesson" }, { type: "goals", label: "Today’s goals", items: ["Find what a text leaves out.", "Explain who gains from that.", "Plan two versions of your own ad."] },
  { type: "text", text: "a", label: "Story A", budget: 300 }, { type: "text", text: "b", label: "Story B", budget: 300 },
  { type: "speaking", label: "Would you go?", head: "Would you go to this park?", icon: "icon-friends.png", big: "Tell a partner.", prompt: "Read Story A and Story B. Which one do you believe?", frames: ["Story A makes me think ______.", "Story B makes me think ______.", "I would need to know ______."] },
  C.rows("Three ways to leave things out", "Briefing", "Tool 4: what is left out?", [["Facts", "How many? How long? Who else?"], ["Words", "“Chaos” or “one argument”?"], ["Pictures", "What is outside the frame?"]], "icon-read.png"),
  { type: "handout", label: "Your worksheet", note: "Name and date. The full report is on page 1.", foot: "Stories A and B are on the screen. Leave them up." },
  { type: "text", text: "full", label: "The full report", continues: "The report continues", budget: 260 },
  C.rows("Both stories", "Case 004 · keep this up", "Two true stories", [["A", "Chaos at New Skate Park. Teens crashed, argued and broke equipment."], ["Photo A", "Two teens shouting, face to face."], ["B", "Skate Park Opening a Perfect Day. Families smiled in the sun."], ["Photo B", "A girl laughing, holding up her board."]]),
  { type: "walk", part: "A" },
  { type: "speaking", label: "Verdicts", head: "Verdicts: 30 seconds each", icon: "icon-friends.png", big: "Two teams only.", prompt: "How can a story be true and still mislead?", frames: ["Story ___ leaves out ______.", "If you knew that, you would ______.", "The person who gains is ______."] },
  { type: "reveals", part: "A" },
  C.rows("Example: honest version", "Part B · example", "TrailGlow: honest", [["Headline", "See the trail. Find your tent."], ["True facts", "Glows for six hours. Costs $24. Needs charging."], ["Action", "Try one at Alder Camping."]]),
  C.rows("Example: manipulative version", "Part B · example", "TrailGlow: manipulative", [["Headline", "Don’t be the one left in the dark!"], ["Techniques", "Fear, bandwagon, loaded words."], ["Left out", "It stops after six hours and needs charging."]]),
  { type: "walk", part: "B", note: "No false facts. Mislead by technique and by what you leave out." }, { type: "walk", part: "C" },
  C.rows("Solo case next class", "Next class · for marks", "The solo case", [["What", "One new case. On your own. In class."], ["You need", "To name purpose, audience and technique, with proof."], ["You may use", "Your Toolkit. Fill in Tools 1 to 4."]], "icon-pen.png"),
  { type: "checkout", label: "Check-out", canDo: "I can find what a text leaves out.", question: "A photo shows ten people at a concert. The hall holds 900. What did the photo leave out?", answer: "The empty hall, or how many seats were empty (or the rest of the crowd). Any answer that says the rest of the hall is not shown.", accept: ["the empty seats", "the rest of the hall", "the rest of the crowd", "how many people really came"], activities: ["Kahoot", "Two headlines", "Three ways", "Case 004", "Verdicts", "My two versions"] },
  C.next("Next class (Monday): the solo case", [["Can you trust it?", "briefing"], ["The solo case", "for marks"], ["Wild card", "a real ad"]]),
  C.agenda([["Hand in", "Your Class 4 worksheet."], ["Monday", "January 18: the solo case, for marks."], ["Study", "Tools 1 to 4 in your Toolkit."], ["Bring", "Your duotang and a pen."]])],
 texts: { a: { title: "Story A", lines: A, unit: "line" }, b: { title: "Story B", lines: B, unit: "line" }, full: { title: "The full report", lines: F, unit: "line" } },
 worksheet: { text: "full", objective: "Find what a text leaves out, explain who gains, and plan an honest and a manipulative ad.", outcomes: "Comprehend & Connect: perspectives, accuracy  •  Create & Communicate: planning",
  parts: [
   { id: "A", title: "Investigate Case 004", kind: "lines", lines: 2, instr: "Compare Story A and Story B with the full report.",
     example: { text: "Which story uses the word “chaos”?", ans: "Story A uses it, in the headline." },
     items: [{ text: "How long did the argument last?", ans: "It lasted about one minute." }, { text: "How long was the park open that day?", ans: "It was open for six hours." }, { text: "Name one fact that Story A leaves out. How does it change the story?", ans: "It leaves out that 200 people came, so one argument sounds like a riot." },
       { text: "Name one fact that Story B leaves out. How does it change the story?", ans: "It leaves out the noise complaints, so the day sounds perfect." }, { text: "What did the person who cropped Photo A cut out?", ans: "They cut out the crowd and the laughing girl." }, { text: "Who might want people to believe Story A?", ans: "A neighbour who does not want the park might." }], how: "Put your finger on the fact in the report. Then look for it in the story." },
   { id: "B", title: "Studio: my two versions", kind: "lines", lines: 2, instr: "These are YOUR two ads for your agency’s product. No false facts in either one. Show Mr. Reid for your stamp.",
     example: { text: "Something true that my manipulative ad leaves out", ans: "TrailGlow stops after six hours." },
     items: [{ text: "Honest ad: headline" }, { text: "Honest ad: two true facts a buyer should know" }, { text: "Manipulative ad: headline" }, { text: "Manipulative ad: two techniques I will use" }, { text: "Manipulative ad: what I will leave out" }], how: "Same product, same audience, two very different ads." },
   { id: "C", title: "Check your work", kind: "check", instr: "Tick each box when it is true.", checks: ["I found a missing fact in Story A.", "I found a missing fact in Story B.", "I said how it changes the story.", "I said who gains.", "My two ads use only true facts.", "Mr. Reid has seen my plan."], how: "Fix anything you cannot tick." }] }
};
