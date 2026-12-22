// ENG8 U4 L01 (Class 1) — Case 001: What Is It For? ALL content here; the renderer holds the design.
// Unit 4 "Case Files: The Agency" (media literacy). Lesson approved by Sean Dec 3 2026; Sell Your Break added Dec 17; timing approved Dec 21.
// THE WORKSHEET WAS PRINTED Dec 18 2026 from its own builder, not make_worksheet.js: printed/ENG8_U04_L01.pdf is that sheet.
// The Parts below repeat its wording exactly. Do not reword a Part here without reprinting. Build with build_printed.sh.
// The printed sheet's Part F (exit ticket) is answered on the phone check-out instead (Sean, Dec 21), so Part F is left out below.
// Case 001 is ORIGINAL and invented ("Morning Orbit" is not a real brand).
// CURRICULUM CHECK (from the Dec 3 build, BC ELA 8): Comprehend & Connect — access information for diverse purposes and evaluate
// relevance, accuracy and reliability; recognize contexts, values and perspectives in texts. Content: forms and functions of text.
// Build: bash build_printed.sh lessons/ENG8_U04_L01.js v1
const CASE = [
  "Scientists agree that breakfast matters. Students who eat in the morning often feel more awake in first period, and many say they find it easier to focus.",
  "But not every breakfast is equal. “The best breakfasts combine whole grains with a little sweetness,” says Dr. Lena Ward, nutrition advisor at Morning Orbit Foods. “That is exactly why we created Morning Orbit Honey Rings.”",
  "Morning Orbit Honey Rings are made with whole grains and real honey, and every bowl is packed with flavour. Nine out of ten families in our taste test said they would buy them again.",
  "Ready to start your mornings right? Use the code ORBIT20 for 20% off your first box at morningorbit.ca.\nSmall print at the bottom: Sponsored content. Paid for by Morning Orbit Foods."];
const NOODLES = [
  "On the first Saturday of the break, I stayed home and made instant noodles for lunch.",
  "The kitchen smelled like salt and green onion.",
  "My little brother tried to steal the egg off the top, so I guarded my bowl with my elbow.",
  "We ate on the couch and watched the rain run down the window.",
  "It was quiet, warm and completely ordinary."];
const vocab = [
  ["purpose", "the reason a text was made"],
  ["inform", "to give facts or explain something"],
  ["persuade", "to change what someone thinks or does"],
  ["entertain", "to make someone laugh or feel something"],
  ["sell", "to get someone to buy something"],
  ["media", "messages for many people: ads, posts, videos"],
  ["sponsored", "paid for by a company"],
  ["evidence", "the exact words that prove your point"]];
module.exports = {
 course: "ENG8", printed: "printed/ENG8_U04_L01.pdf",
 meta: { unit: 4, unitTitle: "Case Files: The Agency", lesson: 1, title: "Case 001: What Is It For?",
   subtitle: "Every text was made for a reason. Find it.", month: "January" },
 banner: { obj: "Identify a media text’s real purpose and prove it with evidence from the text.",
   std: "Comprehend & Connect: purposes of text  ·  evaluate sources  ·  evidence", lit: ["COM", "TH", "PS"] },
 plan: {
  intent: {
    goal: "Students can name what a text really wants and prove it, because every case this unit needs that.",
    keySteps: ["Everyone writes both versions of Sell Your Break.", "Every agency has a team and a name.", "Every student copies two evidence lines in Part D."],
    endState: "Every student can say what Case 001 really wants and point to the proof. Each agency has a signed licence. On my desk: all Class 1 sheets, so I can photograph page 1." },
  objective: "Students write one break moment two ways, learn the four purposes of a text, and crack Case 001: a “science article” that is really selling cereal.",
  outcomes: "Comprehend & Connect: evaluate relevance, accuracy and reliability · purposes of text",
  schwerpunkt: "every student can name a text’s REAL purpose and point to the exact line that proves it. Won in Part D, the evidence lines.",
  schwerStep: 6,
  prep: [["role cards", "cut each page into 4, one set per agency (or set out one uncut page per agency)", "Mon Jan 4, Block F"]],
  materials: "Deck · Kahoot open in a second tab · Class 1 worksheet and Agency Folder cover, one each · per agency: role cards and Product Licence · your team list · timer.",
  timing: "80 minutes",
  steps: [
   ["7", "Kahoot — today’s words", "Launch it before the bell so the game PIN is up as they walk in. Eight words, 20 seconds each. Then phones away, face down, until the check-out. Show the vocabulary slide and lock in purpose, sponsored and evidence."],
   ["9", "Part A — Sell Your Break, the honest version", "Hand out the worksheet. Read the noodle example aloud. Five to seven true sentences about one moment, even an ordinary one. Silent writing. A quiet day at home works as well as a trip."],
   ["6", "Part B — Sell Your Break, the ad", "Sell the SAME moment: headline, two hype claims, call to action. Then question Q: what did the ad leave out? Take three answers. That gap is the whole unit."],
   ["8", "Welcome to Case Files", "Read the team list aloud; students move. Four roles, which rotate each case. Hand out role cards. Agencies choose a name (two minutes); write the names on the board for the leaderboard. Then show the scoring."],
   ["7", "Briefing — the four purposes", "Inform, persuade, entertain, sell. Then the question that cracks most cases: who benefits? A text can LOOK like one purpose and BE another. Point back to their own ads."],
   ["6", "Part C — quick sort", "Teams sort five snippets; the example is done. Reveal one at a time, one point per team for each right answer."],
   ["17", "Case 001 — investigate (Part D)", "★ Schwerpunkt. Read the case aloud together, then teams answer Part D. Circulate: every evidence answer must be a line copied from the case in quotation marks, not a guess. Everyone fills in their own sheet."],
   ["6", "Verdicts and the reveal", "Presenters give a verdict in about 30 seconds each. Then reveal Part D one answer at a time, score it and update the leaderboard. Other lines can also be right: accept any copied line that shows selling."],
   ["8", "Product Licence", "Each agency invents one product. The five rules and twelve backup products are on the back. Sign it, or write what to fix. If time is short, this moves to the start of Class 2."],
   ["6", "Check your work, check-out and agendas", "Part E tick boxes. Leave Part F blank: it is on the phone check-out. Collect every Class 1 sheet. Next class is Friday; Wednesday is the library visit."]],
  diff: "Support: in Part A, say the moment to a partner before writing; in Part D, the evidence officer underlines lines on the case first. Extension: find a third clue in Case 001 (the expert, a number, the small print) and explain why it makes the text look trustworthy.",
  assess: "Formative; nothing goes in the gradebook. Photograph page 1 of each sheet (Part A, the honest version) for a correction strip. Watch Part D: the evidence answers show who can prove a purpose and who is guessing.",
  homework: "None. If an agency has no signed licence, it finishes at the start of Class 2.",
  watch: "Teams that answer “inform” because it looks like an article. Evidence that describes instead of copying. One student writing for everybody. Breaks that were hard: any ordinary moment is fine, and nobody has to read theirs aloud." },
 shape: [["Kahoot", "vocabulary game"], ["Sell Your Break", "independent writing"], ["Meet your agency", "teams"],
   ["The four purposes", "briefing"], ["Quick sort", "team game"], ["Case 001", "team investigation"],
   ["Product Licence", "team design"], ["Check-out", "on your phone"]],
 sequence: [
  { type: "rows", label: "Kahoot", tag: "Vocabulary", head: "Kahoot: today’s words", icon: "icon-pen.png", rows: [
    ["1", "Phones out. Join with the game PIN."],
    ["2", "Use your real first name."],
    ["3", "Eight words. Twenty seconds each."],
    ["4", "When it ends: phones away, face down."]] },
  { type: "vocab", label: "Key vocabulary", head: "Key vocabulary", words: vocab },
  { type: "title", label: "Today’s lesson" },
  { type: "goals", label: "Today’s goals", items: [
    "Write one moment two ways: true, then as an ad.",
    "Name the four purposes of a text.",
    "Crack Case 001 and prove it."] },
  { type: "handout", label: "Your worksheet", note: "Name on every page. Start with Part A.",
    foot: "Leave Part F blank. You will answer it on your phone at the end." },
  { type: "walk", part: "A" },
  { type: "text", text: "noodles", label: "Example: the honest version", continues: "The example continues", budget: 380 },
  { type: "walk", part: "B" },
  { type: "rows", label: "Example: the ad", tag: "Sell Your Break", head: "The same lunch, as an ad", rows: [
    ["Headline", "THE NOODLE EVENT OF THE YEAR!"],
    ["Hype claim 1", "Experts call it “the coziest lunch in Richmond.”"],
    ["Hype claim 2", "Nine out of ten little brothers want a bite!"],
    ["Call to action", "Don’t miss out: book your couch today!"]] },
  { type: "speaking", label: "What did you leave out?", head: "What did you leave out?", icon: "icon-friends.png", big: "Tell a partner.",
    prompt: "Answer question Q on your sheet first. Then share.",
    frames: ["My ad says ______.", "It leaves out ______.", "I left it out because ______."] },
  { type: "rows", label: "Welcome to Case Files", tag: "Case Files", head: "Welcome to Case Files", icon: "icon-folder.png", rows: [
    ["Your team", "Same team for the whole unit."],
    ["Your agency", "Choose a name for the leaderboard."],
    ["Each case", "Find out what a text really wants."],
    ["Your product", "Invent one thing, then sell it."]] },
  { type: "rows", label: "Four roles", tag: "Case Files", head: "Four roles (they rotate each case)", rows: [
    ["Lead", "Reads the case aloud. Keeps us on task."],
    ["Evidence officer", "Finds the exact line that proves it."],
    ["Recorder", "Writes the team’s answers."],
    ["Presenter", "Gives the team’s verdict."]] },
  { type: "rows", label: "How scoring works", tag: "Case Files", head: "How scoring works", icon: "icon-pen.png", rows: [
    ["2 points", "The right purpose."],
    ["2 points", "Each evidence line you copy."],
    ["1 point", "Who benefits."],
    ["Bonus", "The best explanation."]] },
  { type: "rows", label: "The four purposes", tag: "Briefing", head: "Tool 1: the four purposes", rows: [
    ["Inform", "Gives facts or explains."],
    ["Persuade", "Tries to change what you think or do."],
    ["Entertain", "Makes you enjoy, laugh or feel."],
    ["Sell", "Wants your money."]] },
  { type: "rows", label: "Who benefits?", tag: "Briefing", head: "The question that cracks the case", icon: "icon-read.png", rows: [
    ["Ask", "Who benefits if I believe this?"],
    ["Looks like", "What the text pretends to be."],
    ["Really is", "What it wants from you."]] },
  { type: "walk", part: "C", note: "Teams sort. One point for each right answer." },
  { type: "reveals", part: "C" },
  { type: "text", text: "case", label: "Case 001", continues: "Case 001 continues", budget: 360 },
  { type: "walk", part: "D", note: "Copy evidence lines exactly." },
  { type: "speaking", label: "Verdicts", head: "Verdicts: 30 seconds each", icon: "icon-friends.png", big: "Presenters, you are up.",
    prompt: "What does Case 001 look like, and what is it really?",
    frames: ["Case 001 looks like ______.", "It is really trying to ______.", "Our proof is the line “______.”"] },
  { type: "reveals", part: "D" },
  { type: "rows", label: "Product Licence", tag: "Your agency", head: "Product Licence: invent one product", icon: "icon-folder.png", rows: [
    ["Invent", "One product. No real brands, no copies."],
    ["Check", "It passes all five rules on the back."],
    ["Stuck?", "Choose a backup product and change it."],
    ["Sign", "Bring it to me before the bell."]] },
  { type: "walk", part: "E", note: "Tick a box only when it is true." },
  { type: "checkout", label: "Check-out", canDo: "I can prove what a text really wants.",
    question: "Name one clue that a text is trying to sell, even when it looks like information.",
    answer: "Any one selling clue: the words “sponsored” or “paid for by,” a discount code, a brand or product name, a website to buy from, or an expert who works for the company.",
    accept: ["sponsored", "paid for by", "discount code", "promo code", "brand name", "product name", "website", "expert works for the company", "nine out of ten claim"],
    activities: ["Kahoot", "Sell Your Break", "The four purposes", "Quick sort", "Case 001", "Verdicts", "Product Licence"] },
  { type: "nextshape", label: "Next class", head: "Next class (Friday): Case 002", noCountdown: true, items: [
    ["Kahoot", "vocabulary game"], ["Who is it for?", "briefing"],
    ["Case 002", "team investigation"], ["Audience profile", "agency work"]] },
  { type: "rows", label: "Agendas", tag: "Before you go", head: "Take out your agenda", icon: "icon-calendar.png", rows: [
    ["Hand in", "Your Class 1 worksheet, now."],
    ["Wednesday", "January 6: library visit."],
    ["Friday", "January 8: Case 002. Bring your duotang."]] }],
 texts: {
  case: { title: "The Science of Better Mornings", lines: CASE, unit: "paragraph" },
  noodles: { title: "The honest version (example)", lines: NOODLES, unit: "sentence" } },
 worksheet: {
  objective: "Write about one moment from your break, then sell it. Learn the four purposes of a text and prove what Case 001 really wants, using evidence.",
  outcomes: "Comprehend & Connect: purposes of text  •  evaluate sources  •  evidence",
  parts: [
   { id: "A", title: "Sell Your Break: honest", kind: "open", items: [
      { text: "Where were you, and when?" }, { text: "Who was there?" }, { text: "What happened, in order?" }, { text: "What did you see, hear or feel?" }],
     instr: "Choose one moment from your winter break. It can be ordinary. Write 5 to 7 sentences that tell what really happened.",
     how: "Say where you were, who was there, and one thing you saw, heard or felt. Keep it true." },
   { id: "B", title: "Sell Your Break: the ad", kind: "open", items: [
      { text: "Headline, in capital letters" }, { text: "Hype claim 1" }, { text: "Hype claim 2" }, { text: "Call to action" }, { text: "Question Q: what did you leave out?" }],
     instr: "Now sell the SAME moment. Make it sound amazing, like an ad.",
     how: "Headline in capital letters, two hype claims, and a call to action that tells the reader what to do. Then answer question Q." },
   { id: "C", title: "Quick sort", kind: "lines",
     instr: "Write the main purpose of each snippet: inform, persuade, entertain or sell.",
     example: { text: "“Buy two, get one free — this weekend only!”", ans: "sell" },
     items: [
      { text: "“The library closes at 4:00 p.m. on Fridays.”", ans: "inform" },
      { text: "“Why did the pencil quit school? It was not sharp enough.”", ans: "entertain" },
      { text: "“Please vote for Maya — she will fight for a longer lunch!”", ans: "persuade" },
      { text: "“New Turbo Sneakers: $89.99 at all Stride stores.”", ans: "sell" },
      { text: "“The Fraser River is about 1,375 kilometres long.”", ans: "inform" }],
     how: "Read each snippet and ask: what does it want from me? Write one word." },
   { id: "D", title: "Investigate Case 001", kind: "lines",
     instr: "Answer from the case. Copy evidence lines exactly, inside quotation marks.",
     example: { text: "What kind of text does Case 001 look like?", ans: "It looks like a health article with a headline." },
     items: [
      { text: "What is Case 001 REALLY trying to do?", ans: "It is trying to sell cereal." },
      { text: "Copy one line that proves it is selling.", ans: "“Use the code ORBIT20 for 20% off your first box at morningorbit.ca.”" },
      { text: "Copy one more line that proves it is selling.", ans: "“Sponsored content. Paid for by Morning Orbit Foods.”" },
      { text: "Who is the “expert” in the case, and who does she work for?", ans: "Dr. Lena Ward works for Morning Orbit Foods." },
      { text: "Who benefits if you believe this text?", ans: "Morning Orbit Foods benefits." },
      { text: "Write your team’s verdict in one sentence.", ans: "It looks like information, but it is an ad." }],
     how: "Find the line first, then write. An evidence answer is a copied line in quotation marks." },
   { id: "E", title: "Check your work", kind: "check",
     instr: "Read your answers back. Tick each box when it is true.",
     checks: ["My honest version has real details.", "My ad has all four pieces.", "Every snippet has a purpose.",
       "I named what Case 001 really wants.", "My evidence is in quotation marks.", "I said who benefits, plus a verdict."],
     how: "Fix anything you cannot tick. Leave Part F blank: you will answer it on your phone." }] }
};
