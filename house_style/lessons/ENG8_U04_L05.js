// ENG8 U4 L05 (Class 5) — The Solo Case. Mon Jan 18 2027, 80 min. MARKED (reading): individual, in class. Unit plan approved by Sean Dec 22 2026.
// Three rubric lines agreed Dec 3: purpose and audience · technique with evidence · reliability. StudyPods and StudyTipsDaily are invented.
// The answers fit one face (page 2) so one photo per student is enough; the rubric prints on the last page.
// CURRICULUM (BC ELA 8): evaluate relevance, accuracy and reliability; recognize how language persuades.
// WILD CARD: Sean's own real ad goes on the "Wild card" slide; he had not chosen one on Dec 22.
// Build: ALLOW_WARN=1 bash build.sh lessons/ENG8_U04_L05.js v1 v1
const C = require("./u04_common.js"), LV = ["Emerging", "Developing", "Proficient", "Extending"];
const POST = ["I used to get Cs. Then I found StudyPods, and in one week everything changed.", "StudyPods are earbuds that play a special focus sound. Students everywhere are calling them life-changing.", "In a survey, 11 out of 12 customers said they felt more focused.", "If you are still studying in silence, you are already falling behind.", "Order before midnight and save $30. Your parents will thank you!", "Posted by StudyTipsDaily. This page earns money from every pair sold through its link."];
module.exports = {
 course: "ENG8",
 meta: { unit: 4, unitTitle: "Case Files: The Agency", lesson: 5, title: "The Solo Case", subtitle: "One case. One investigator. You.", month: "January" },
 banner: { obj: "Investigate a new case on your own and prove every answer.", std: "Comprehend & Connect: evaluate reliability · audience and purpose · evidence", lit: ["TH", "PS"] },
 countdown: "Pitch Day in four classes",
 plan: {
  intent: { goal: "Each student shows alone what they can prove about a text, because this is the unit’s reading mark.",
   keySteps: ["Everyone learns the reliability questions first.", "Everyone works alone and in silence for 35 minutes.", "Every paper is collected with a name on the answer page."],
   endState: "Every student has handed in a finished solo case. On my desk: all papers, answer page up, ready to photograph." },
  objective: "Students learn the last tool, reliability, then investigate one unseen post alone and in class. It is marked for reading.",
  outcomes: "Comprehend & Connect: reliability, purpose, audience, evidence",
  schwerpunkt: "every student works alone and finishes Part A. Won in the 35 silent minutes.", schwerStep: 3,
  prep: [["wild card", "choose one real ad or post and paste a picture of it on the wild card slide (or delete that slide)", "Mon Jan 18, Block F"]],
  materials: "Deck · Class 5 solo case paper, one each · Investigator’s Toolkit (in duotangs) · wild card on its slide · timer.", timing: "80 minutes",
  steps: [["3", "Settle and set up", "No Kahoot today. Students sit in test places, not with their agency. Out: a pen and the Toolkit. Away: phones, face down."],
   ["12", "Briefing — can you trust it?", "Tool 5. Three questions: who made it, what is the proof, who gains? Then the three quick posts: hands up for trust, hands down for not, and one reason each. Fill in Tool 5."],
   ["5", "How the solo case is marked", "Hand out the papers. Turn to the last page and read the three lines. Point out what lifts Developing to Proficient: the copied line."],
   ["35", "The solo case (Part A)", "★ Schwerpunkt. Silent and alone. Read the post aloud once, then start the timer. The Toolkit is allowed; talking is not. Answer questions about instructions only. Call 15 and 5 minutes."],
   ["5", "Check and hand in", "Part B tick boxes. Check the name on the answer page. Collect every paper before anyone talks about the answers."],
   ["12", "Wild card — a real one", "Back with agencies. Show the real ad. Five tools, two minutes a tool, leaderboard points for each proven answer. If you have no wild card, teams use this time on their ad plans."],
   ["8", "Bring list, check-out and agendas", "Next class is studio day: markers, pencil crayons and a ruler. Check-out. Agendas."]],
  diff: "Support: read the post aloud a second time to any student who asks; students may answer questions 1 to 4 first. Extra time at lunch is fine. Extension: explain in question 6 what would have to change to make the post trustworthy.",
  assess: "★ SUMMATIVE (reading). Photograph the answer page, one per student. Three lines, one level each, by the printed descriptors. Overall = the level that comes up most often; on a tie, the middle level. A student who is absent writes it on return.",
  homework: "None. Bring markers, pencil crayons and a ruler on Wednesday.",
  watch: "Answers with no copied line. Naming a technique and not explaining it. “You can’t trust it because it’s an ad” with no proof. Talking after the first papers come in." },
 shape: [["Can you trust it?", "briefing"], ["How it is marked", "instruction"], ["The solo case", "independent, for marks"], ["Check and hand in", "tick boxes"], ["Wild card", "team game"], ["Check-out", "on your phone"]],
 sequence: [{ type: "title", label: "Today’s lesson" }, { type: "goals", label: "Today’s goals", items: ["Learn the last tool: reliability.", "Solve one case on your own.", "Prove every answer."] },
  C.rows("Can you trust it?", "Briefing", "Tool 5: reliability", [["Who?", "Who made it? Do they sell something?"], ["Proof?", "Who was asked? How many?"], ["Gain?", "Who gets money if I believe it?"]], "icon-read.png"),
  C.rows("Trust it or not?", "Briefing · hands up or down", "Trust it or not?", [["1", "A shoe company says its shoes are the best."], ["2", "The school website says Friday is a holiday."], ["3", "A stranger’s post: “This tea cured my cold!”"]]),
  C.rows("Trust it or not: reasons", "Briefing · reasons", "Trust it or not? Why?", [["1", "No. The company gains if you believe it."], ["2", "Yes. The school makes the calendar and gains nothing."], ["3", "No. One person, no proof, and we do not know who."]]),
  { type: "handout", label: "The solo case", note: "Name on page 1 AND on page 2.", foot: "On your own. Your Toolkit is allowed." },
  { type: "cards", label: "How it is marked", tag: "For marks", head: "How the solo case is marked", icon: "icon-read.png", big: "See the last page.", cards: [{ title: "Purpose and audience", body: "What it wants, who it is for, and a clue for each." }, { title: "Technique", body: "Its name, its exact line, and what it does." }, { title: "Reliability", body: "Who made it, what the proof is worth, and who gains.", tone: "teal" }] },
  { type: "text", text: "post", label: "The solo case", continues: "The solo case continues", budget: 260 },
  { type: "walk", part: "A", note: "Work alone. Copy lines exactly." },
  C.rows("Work time", "For marks", "Solo case: 35 minutes", [["Silent", "No talking. Hand up if instructions are not clear."], ["Allowed", "Your Toolkit and the post."], ["Proof", "Copy the line, in quotation marks."], ["Done?", "Read it again. Is every answer proven?"]], "icon-pen.png"),
  { type: "walk", part: "B" },
  C.rows("Wild card", "Wild card · a real one", "Wild card: use all five tools", [["1", "Purpose: what does it want?"], ["2", "Audience: who is it for?"], ["3", "Technique: what is the trick?"], ["4", "Left out: what is missing?"], ["5", "Reliability: can we trust it?"]]),
  C.rows("Bring next class", "Do not forget", "Bring these on Wednesday", [["Bring", "Markers or pencil crayons."], ["Bring", "A ruler and an eraser."], ["Bring", "Your duotang with your Class 4 plan."]], "icon-folder.png"),
  { type: "checkout", label: "Check-out", canDo: "I can decide if a text is reliable.", question: "A post says a drink gives you energy. The post was made by the drink company. Why should you be careful?", answer: "The company gains money if you believe it (it is selling the drink).", accept: ["they want to sell it", "they make money", "the company benefits", "it is an ad", "they are biased"], activities: ["Can you trust it?", "The solo case", "Wild card"] },
  C.next("Next class (Wednesday): studio day", [["Kahoot", "technique review"], ["Draft both ads", "studio"], ["Test your ads", "partner check"]]),
  C.agenda([["Handed in?", "Your solo case, with your name on page 2."], ["Wednesday", "January 20: studio day 1."], ["Bring", "Markers or pencil crayons, a ruler, your duotang."]])],
 texts: { post: { title: "How I Fixed My Grades", lines: POST, unit: "line" } },
 worksheet: { text: "post", objective: "Investigate a new case on your own and prove every answer.", outcomes: "Comprehend & Connect: purpose, audience, technique, reliability, evidence",
  parts: [
   { id: "A", title: "The solo case (for marks)", kind: "lines", lines: 2, newPage: true, instr: "Work alone. Use full sentences. Copy evidence lines exactly, inside quotation marks.",
     example: { text: "What kind of text does this look like?", ans: "It looks like a student’s own story about studying." },
     items: [{ text: "What does this post really want? Copy the line that proves it." }, { text: "Who is it for? Give one clue." }, { text: "Name one technique and copy its line." }, { text: "What does that technique make a reader feel or do?" }, { text: "Look at line 3. Is it good proof? Explain." }, { text: "Can you trust this post? Say who made it and who gains.", lines: 3 }], how: "Read each question twice. Answer, then prove it with a line." },
   { id: "B", title: "Check before you hand in", kind: "check", newPage: true, instr: "Tick each box when it is true.", checks: ["I proved the purpose with a copied line.", "I gave a clue for the audience.", "I named a technique and copied its line.", "I said what the technique does.", "I judged the proof in line 3.", "I said who made it and who gains."], how: "Fix anything you cannot tick. Then hand it in." }],
  rubric: { title: "How your solo case is marked", intro: "Mr. Reid circles one level on each line.", levels: LV, criteria: [
   { code: "1", name: "Purpose and audience (questions 1 and 2)", d: ["The purpose or the audience is missing or wrong.", "Both are named, but the proof is missing or does not fit.", "Both are correct, each with a copied line or a clear clue.", "Both are correct and proven, and you show how the post hides its purpose."] },
   { code: "2", name: "Technique and its effect (questions 3 and 4)", d: ["No technique is named, or the name does not match the line.", "The technique and line match, but the effect is missing or very general.", "The technique and line match, and you explain what it does to a reader.", "You explain why that technique works on this audience in particular."] },
   { code: "3", name: "Reliability (questions 5 and 6)", d: ["You say yes or no with no reason.", "You give a reason, but do not use who made it or how strong the proof is.", "You use who made it, who gains, and the small survey to judge the post.", "You weigh all of these and say what proof would make it trustworthy."] }] } }
};
