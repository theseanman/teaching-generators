// ENG8 U4 L02 (Class 2) — Case 002: Who Is It For? Outline approved by Sean Dec 22 2026. Fri Jan 8 2027, 81-minute block.
// THE WORKSHEET WAS PRINTED Dec 18 2026: printed/ENG8_U04_L02.pdf (Sean confirmed Dec 22 he changed nothing). Do not reword a Part without reprinting.
// The printed Part D (exit ticket) is answered on the phone check-out. Questwork is an invented app.
// CURRICULUM CHECK (BC ELA 8): Comprehend & Connect — recognize how audience and purpose shape texts; evaluate texts. Create & Communicate — plan for a purpose and audience.
// Build: ALLOW_WARN=1 bash build_printed.sh lessons/ENG8_U04_L02.js v1
const AD = [
  "Homework that actually slaps.",
  "Turn every assignment into a quest. Earn XP, unlock skins and beat your friends on the weekly leaderboard.",
  "Join 500,000 students who already lock in every night.",
  "Free to download. Go Premium for $4.99 a month to unlock every skin.",
  "Ask a parent to tap Download. Ages 13+."];
const vocab = [["audience", "the people a text is made for"], ["target", "the person or group you aim at"], ["placement", "where an ad appears"], ["clue", "a detail that helps you solve something"],
  ["appeal", "to be interesting to someone"], ["benefit", "to get something good from it"], ["subscription", "paying again every month or year"], ["profile", "a short description of a group"]];
module.exports = {
 course: "ENG8", printed: "printed/ENG8_U04_L02.pdf",
 meta: { unit: 4, unitTitle: "Case Files: The Agency", lesson: 2, title: "Case 002: Who Is It For?", subtitle: "Every ad is aimed at someone. Find out who.", month: "January" },
 banner: { obj: "Identify a text’s target audience, prove it with clues, and profile your own audience.",
   std: "Comprehend & Connect: audience and purpose  ·  evidence  •  Create & Communicate: plan for an audience", lit: ["COM", "TH", "PS"] },
 plan: {
  intent: { goal: "Students can prove who a text is aimed at, because their own ad has to be aimed at someone.",
   keySteps: ["Every student copies the line that shows the ad is for teens.", "Every student names a picture or placement clue.", "Every agency has an audience profile."],
   endState: "Every student can say who Questwork is for and point to the proof. Each agency has one clear audience, and each student has a stamp. On my desk: all Class 2 sheets." },
  objective: "Students crack Case 002, an app ad aimed at teens, using clues from its words, picture and placement. Then each agency profiles the audience for its own product.",
  outcomes: "Comprehend & Connect: audience, purpose, evidence · Create & Communicate: planning for an audience",
  schwerpunkt: "every student proves the audience with a clue they can point to. Won in Part A, questions 2 and 3.",
  schwerStep: 3,
  prep: [["role cards", "the same cards as Class 1; cut them now if you used uncut pages on Monday", "Fri Jan 8, Block F"],
   ["correction strips", "print and cut them, if you photographed page 1 of the Class 1 sheets", "Fri Jan 8, Block F"]],
  materials: "Deck · Kahoot open in a second tab · Class 2 worksheet and Investigator’s Toolkit, one each · role cards · correction strips from Class 1 · Product Licences · stamp · timer.",
  timing: "80 minutes",
  steps: [
   ["7", "Kahoot — today’s words", "Launch it before the bell so the game PIN is up as they walk in. Eight words, 20 seconds each. Then phones away, face down, until the check-out. Show the vocabulary slide and lock in audience, target and placement."],
   ["6", "New roles and licences", "Teams sit together. Every role moves one person to the left. Hand back the Class 1 correction strips if they are ready. Agencies without a signed Product Licence finish it now; sign it."],
   ["9", "Briefing — who is it for?", "Three places to look: the words, the picture, the placement. Then the four quick ads: teams call out an audience AND the clue. No clue, no point. One point each."],
   ["20", "Case 002 — investigate (Part A)", "★ Schwerpunkt. Hand out the worksheet. Read where the ad appeared and what the picture shows, then the words. Teams answer Part A; everyone writes. Circulate to questions 2 and 3: a copied line in quotation marks, then a clue from the picture or placement."],
   ["7", "Verdicts and the reveal", "Presenters give a verdict in about 30 seconds each. Reveal Part A one answer at a time, score it and update the leaderboard. Accept any clue students can point to."],
   ["22", "Agency studio — audience profile (Part B)", "Read the TrailGlow example. Agencies profile the audience for their OWN product; everyone writes a copy. Push for one narrow group: “everyone” is not an audience. Stamp each student’s folder cover when all six answers are there."],
   ["9", "Check your work, Toolkit, check-out and agendas", "Part C tick boxes. Hand out the Toolkit: fill in Tool 1 (purpose) and Tool 2 (audience). Leave Part D blank: it is on the phone check-out. Collect every Class 2 sheet."]],
  diff: "Support: the evidence officer underlines teen words in the ad before anyone writes; for Part B, finish “Our audience is ___ who ___.” Extension: name a second audience for the same product and explain what the ad would have to change.",
  assess: "Formative; the audience profile is stamped, not marked. Watch question 4: students who see that a parent must say yes have found the ad’s second audience.",
  homework: "A missing stamp is homework (this is what the folder cover says). The Toolkit stays in the duotang.",
  watch: "“Everyone” as an audience. Describing the picture without saying why it points to teens. A profile written about the agency instead of its customers. One student writing for the team. If time runs short, the Toolkit moves to the start of Class 3." },
 shape: [["Kahoot", "vocabulary game"], ["New roles", "teams"], ["Who is it for?", "briefing"], ["Case 002", "team investigation"], ["Verdicts", "team speaking"],
   ["Audience profile", "agency studio"], ["Toolkit", "notes"], ["Check-out", "on your phone"]],
 sequence: [
  { type: "rows", label: "Kahoot", tag: "Vocabulary", head: "Kahoot: today’s words", icon: "icon-pen.png", rows: [
    ["1", "Phones out. Join with the game PIN."], ["2", "Use your real first name."], ["3", "Eight words. Twenty seconds each."], ["4", "When it ends: phones away, face down."]] },
  { type: "vocab", label: "Key vocabulary", head: "Key vocabulary", words: vocab },
  { type: "title", label: "Today’s lesson" },
  { type: "goals", label: "Today’s goals", items: ["Find out who an ad is aimed at.", "Prove it with clues.", "Profile the audience for your own product."] },
  { type: "rows", label: "New roles", tag: "Case Files", head: "New case, new roles", icon: "icon-folder.png", rows: [
    ["Sit", "With your agency."], ["Move", "Every role moves one person to the left."], ["Licence", "Not signed yet? Finish it now."]] },
  { type: "rows", label: "Four roles", tag: "Case Files", head: "Four roles", rows: [
    ["Lead", "Reads the case aloud. Keeps us on task."], ["Evidence officer", "Finds the exact line that proves it."], ["Recorder", "Writes the team’s answers."], ["Presenter", "Gives the team’s verdict."]] },
  { type: "rows", label: "Three places to look", tag: "Briefing", head: "Tool 2: who is it for?", icon: "icon-read.png", rows: [
    ["Words", "Who talks like this?"], ["Picture", "Who is in it? What are they doing?"], ["Placement", "Who would see it there?"]] },
  { type: "rows", label: "Quick ads", tag: "Briefing · one point each", head: "Who is it for? What is the clue?", rows: [
    ["1", "“Easy on the knees. Easy to put on.”"], ["2", "“First apartment? We deliver the couch.”"], ["3", "“Snack time, solved. Fits every lunch box.”"], ["4", "A poster for goalie pads, at the rink."]] },
  { type: "rows", label: "Quick ads: answers", tag: "Briefing · possible answers", head: "Who is it for? The clues", rows: [
    ["1", "Older adults. Clue: “easy on the knees.”"], ["2", "Young adults. Clue: “first apartment.”"], ["3", "Parents. Clue: “lunch box.”"], ["4", "Hockey players. Clue: it is at the rink."]] },
  { type: "handout", label: "Your worksheet", note: "Name on every page. Start with Case 002.", foot: "Leave Part D blank. You will answer it on your phone at the end." },
  { type: "rows", label: "Case 002: the scene", tag: "Case 002 · before you read", head: "Where was it? What does it show?", rows: [
    ["Headline", "QUESTWORK: Homework, but make it a game."],
    ["Where", "A 15-second ad between gaming videos, at 9:30 p.m. on a school night."],
    ["Picture", "Three teens in hoodies laughing at their phones on a school bus."],
    ["Close-up", "One phone says “LVL 12 MATH BOSS” under a gold trophy."]] },
  { type: "text", text: "ad", label: "Case 002", continues: "Case 002 continues", budget: 260 },
  { type: "walk", part: "A", note: "Copy evidence lines exactly." },
  { type: "speaking", label: "Verdicts", head: "Verdicts: 30 seconds each", icon: "icon-friends.png", big: "Presenters, you are up.",
    prompt: "Who is Case 002 for, and what does it want them to do?",
    frames: ["Case 002 is aimed at ______.", "One clue is ______.", "It wants them to ______."] },
  { type: "reveals", part: "A" },
  { type: "rows", label: "Example: TrailGlow", tag: "Part B · example", head: "TrailGlow: a headlamp for kids who camp", rows: [
    ["Audience", "Kids 9 to 12 whose families go camping."], ["Want", "To explore after dark."], ["Worry", "Getting lost or scared in the dark."],
    ["See it", "A camping store flyer; a family camping video channel."], ["Words", "“Own the night.”"]] },
  { type: "walk", part: "B", note: "One clear group. “Everyone” is not an audience." },
  { type: "speaking", label: "Test your profile", head: "Test your profile", icon: "icon-friends.png", big: "Ask your team.",
    prompt: "Read your profile aloud. Could you picture one real person?",
    frames: ["Our audience is ______ who ______.", "They want ______.", "They worry about ______."] },
  { type: "walk", part: "C", note: "Tick a box only when it is true." },
  { type: "rows", label: "Investigator’s Toolkit", tag: "Toolkit", head: "Fill in Tools 1 and 2", icon: "icon-pen.png", rows: [
    ["Tool 1", "Purpose: what does it want from me? Who benefits?"], ["Tool 2", "Audience: who is it for, and what shows it?"], ["Write", "Your own words, plus one clue you found."]] },
  { type: "checkout", label: "Check-out", canDo: "I can prove who an ad is for.",
    question: "How can you tell who an ad is for, even when it never says it?",
    answer: "Look for clues in the words, in the picture, or in where the ad appears (placement). Any one of the three, explained, is correct.",
    accept: ["the words it uses", "slang", "the picture", "the people in the picture", "where it appears", "placement", "what time it is shown", "the price"],
    activities: ["Kahoot", "Who is it for?", "Case 002", "Verdicts", "Audience profile", "Toolkit"] },
  { type: "nextshape", label: "Next class", head: "Next class (Tuesday): Case 003", noCountdown: true, items: [
    ["Kahoot", "vocabulary game"], ["Techniques", "briefing"], ["Case 003", "team investigation"], ["Your ad", "agency studio"]] },
  { type: "rows", label: "Agendas", tag: "Before you go", head: "Take out your agenda", icon: "icon-calendar.png", rows: [
    ["Hand in", "Your Class 2 worksheet, now."], ["No stamp?", "Finish your audience profile at home."], ["Tuesday", "January 12: Case 003. Bring your duotang."]] }],
 texts: { ad: { title: "The Questwork ad", lines: AD, unit: "line" } },
 worksheet: {
  objective: "Identify a text’s target audience and prove it with clues from its words, pictures and placement. Build your agency’s audience profile.",
  outcomes: "Comprehend & Connect: audience and purpose  •  evidence",
  parts: [
   { id: "A", title: "Investigate Case 002", kind: "lines", instr: "Answer from the case. Copy evidence lines exactly, inside quotation marks.",
     example: { text: "What is Questwork?", ans: "It is a homework app that turns assignments into a game." },
     items: [
      { text: "Who is the target audience? Give an age group and one interest.", ans: "It is for teens 13 and up who like games." },
      { text: "Copy one line that shows the ad is speaking to teens.", ans: "“Homework that actually slaps.”" },
      { text: "Name one clue from the picture or the placement.", ans: "It ran between gaming videos at 9:30 p.m." },
      { text: "Who has to say yes, and which line proves it?", ans: "A parent does: “Ask a parent to tap Download.”" },
      { text: "Who benefits if a teen believes this ad?", ans: "Questwork benefits from every Premium sale." },
      { text: "Your team’s verdict in one sentence.", ans: "It is for teen gamers, and it wants their money." }],
     how: "Find the clue first, then write. You must be able to point to it." },
   { id: "B", title: "Our audience profile", kind: "open", items: [{ text: "Our product: its name and what it does" }, { text: "Our audience: age group, and who they are" }, { text: "What our audience wants" }, { text: "What our audience worries about" }, { text: "Where they would see our ad" }, { text: "Words that would grab them" }],
     instr: "Work with your agency on your licensed product. Everyone writes their own copy.", how: "Choose one group you can picture. Show me all six answers for your stamp." },
   { id: "C", title: "Check your work", kind: "check", instr: "Read your answers back. Tick each box when it is true.",
     checks: ["I named an age group and an interest.", "My evidence is in quotation marks.", "I used a picture or placement clue.", "I said who says yes, and who benefits.", "Our profile names one clear group.", "We wrote what they want AND worry about."],
     how: "Fix anything you cannot tick. Leave Part D blank: you will answer it on your phone." }] }
};
