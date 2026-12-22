// ENG8 U4 L07 (Class 7) — Studio Day 2: Finish and Plan. Fri Jan 22 2027, 80 min. The added studio day (Dec 18 decision).
// NOTE: the printed folder cover lists the case key as Class 7 and Pitch Day as Class 8. With this extra day they are Classes 8 and 9; a slide tells students to change the numbers.
// CURRICULUM (BC ELA 8): Create & Communicate — multi-paragraph compositions, planning. Build: ALLOW_WARN=1 bash build.sh lessons/ENG8_U04_L07.js v1 v1
const C = require("./u04_common.js");
const KEY = ["TrailGlow is a rechargeable headlamp for kids aged 9 to 12 whose families go camping. My manipulative ad wants those kids to beg their parents for one tonight. Kids this age want to explore after dark, but they worry about getting lost, so I aimed at that worry.",
 "The ad uses two techniques. The headline, “Don’t be the one left in the dark!”, uses fear. It makes a reader picture being alone, so buying the lamp feels like staying safe. The line “Every real camper has one” is bandwagon. It makes a child without a TrailGlow feel left out of the group.",
 "The ad also hides something. It never says that the lamp stops after six hours and needs charging. My honest ad says this in its first claim, and it gives the price. A reader of the honest ad can decide. A reader of the other ad can only react."];
module.exports = {
 course: "ENG8",
 meta: { unit: 4, unitTitle: "Case Files: The Agency", lesson: 7, title: "Studio Day 2: Finish and Plan", subtitle: "Finish the ads. Then explain the tricks.", month: "January" },
 banner: { obj: "Finish both ads and plan the case key that explains them.", std: "Create & Communicate: design · multi-paragraph planning  •  persuasive language", lit: ["COM", "TH", "PS"] },
 countdown: "Pitch Day in two classes",
 plan: {
  intent: { goal: "Everyone leaves with two ads and a full plan, because Tuesday’s case key is for marks.", keySteps: ["Both ads are finished on clean paper.", "Everyone reads the model case key.", "Everyone completes the plan in Part B."],
   endState: "Each student has two finished ads and a completed case key plan with a stamp. Ads and plans stay in the duotang." },
  objective: "Students finish the good versions of both ads, study a model case key, and plan their own three paragraphs.", outcomes: "Create & Communicate: design, planning a multi-paragraph text",
  schwerpunkt: "every student has a line, a technique and an effect written in the plan. Won in Part B.", schwerStep: 4, prep: [],
  materials: "Deck · Class 7 worksheet, one each · blank letter paper · markers, pencil crayons, rulers · students’ Class 6 sheets · stamp · timer.", timing: "80 minutes",
  steps: [["3", "Set up", "No Kahoot today, to protect studio time. Class 6 sheets out. On the folder cover, change the case key to Class 8 and Pitch Day to Class 9."],
   ["35", "Studio — finish both ads", "One sheet of paper for each ad. Words large enough to read from two metres. Name on the BACK of each. Call time at 17 minutes: move to the second ad."],
   ["6", "Gallery minute", "Ads on desks. Students walk once around the room and find one manipulative ad that almost worked on them. Three students say why."],
   ["12", "Read a case key (Part A)", "Read the TrailGlow case key aloud. Students find the line, the technique and the effect. This is the shape of Tuesday’s writing."],
   ["18", "Plan my case key (Part B)", "★ Schwerpunkt. Notes, not full sentences. Circulate and check the effect box: what does the technique do to THIS audience? Stamp completed plans."],
   ["6", "Check, check-out and agendas", "Part C tick boxes. Ads and plans go in the duotang. The plan may be used on Tuesday."]],
  diff: "Support: plan paragraphs 1 and 2 first; paragraph 3 can use the frame “My honest ad says ___, but my manipulative ad hides it.” Extension: explain how the picture works as well as the words.", assess: "Formative; stamped, not marked. The artwork is never marked.",
  homework: "Finish the plan if there is no stamp. The plan comes to class on Tuesday.", watch: "Students still colouring when the reading starts. Plans that name a technique with no line. Copying the TrailGlow key. If time runs short, cut the gallery minute." },
 shape: [["Finish both ads", "studio"], ["Gallery minute", "walk and look"], ["Read a case key", "reading together"], ["Plan my case key", "planning"], ["Check-out", "on your phone"]],
 sequence: [{ type: "title", label: "Today’s lesson" }, { type: "goals", label: "Today’s goals", items: ["Finish both ads.", "See what a case key looks like.", "Plan your own case key."] },
  C.rows("Change your cover", "Folder cover", "Fix two numbers on your cover", [["Class 8", "My case key, written in class."], ["Class 9", "Pitch Day."], ["Why?", "We added this extra studio day."]], "icon-folder.png"),
  C.rows("Studio rules", "Studio · 35 minutes", "Finish both ads", [["Paper", "One sheet for each ad."], ["Words", "Big enough to read from two metres."], ["Name", "On the BACK of each ad."], ["Halfway", "Move to your second ad."]], "icon-pen.png"),
  { type: "speaking", label: "Gallery minute", head: "Gallery minute", icon: "icon-friends.png", big: "Walk once around.", prompt: "Find one manipulative ad that almost worked on you.", frames: ["This ad almost worked on me because ______.", "The trick was ______."] },
  { type: "handout", label: "Your worksheet", note: "The model case key is on page 1.", foot: "Keep this sheet. You may use your plan on Tuesday." },
  { type: "text", text: "key", label: "A model case key", continues: "The case key continues", budget: 330 },
  { type: "walk", part: "A" }, { type: "reveals", part: "A" },
  C.rows("Three paragraphs", "Case key", "Three paragraphs, three jobs", [["1", "Who the ad is for, and what it wants."], ["2", "Two techniques: the line, the name, the effect."], ["3", "What it hides, and what the honest ad says."]], "icon-read.png"),
  { type: "walk", part: "B" }, { type: "walk", part: "C" },
  { type: "checkout", label: "Check-out", canDo: "I can plan an explanation of my ad.", question: "In a case key, what must come with the name of a technique?", answer: "The exact line from the ad and its effect on the reader. Either one, or both, is correct.", accept: ["the line", "the quotation", "evidence", "the effect", "what it does to the reader"], activities: ["Finish both ads", "Gallery minute", "Read a case key", "Plan my case key"] },
  C.next("Next class (Tuesday): the case key", [["Quick reminder", "how it is marked"], ["Write your case key", "for marks"], ["Practise your pitch", "speaking"]]),
  C.agenda([["Keep", "Both ads and your plan, in your duotang."], ["Tuesday", "January 26: write your case key, for marks."], ["Thursday", "January 28: Pitch Day."], ["No stamp?", "Finish your plan."]])],
 texts: { key: { title: "Model case key: TrailGlow", lines: KEY, unit: "paragraph" } },
 worksheet: { text: "key", objective: "Study a model case key, then plan your own three paragraphs.", outcomes: "Create & Communicate: planning a multi-paragraph text",
  parts: [
   { id: "A", title: "Study the model", kind: "lines", lines: 2, newPage: true, instr: "Use the TrailGlow case key.", example: { text: "Who is the ad for?", ans: "It is for kids aged 9 to 12 whose families go camping." }, items: [{ text: "Copy the line from the ad that uses fear.", ans: "“Don’t be the one left in the dark!”" }, { text: "What does the bandwagon line make a child feel?", ans: "It makes the child feel left out of the group." }, { text: "What does the manipulative ad hide?", ans: "It hides that the lamp stops after six hours and needs charging." }], how: "The answer to each question is in a different paragraph." },
   { id: "B", title: "Plan my case key", kind: "lines", lines: 2, instr: "Write notes. You may use this plan when you write.", example: { text: "Paragraph 1: audience, and what they want or worry about", ans: "kids 9 to 12 who camp; worry about getting lost" }, items: [{ text: "Paragraph 1: my audience, and what they want or worry about" }, { text: "Paragraph 2: my first line, its technique and its effect", lines: 3 }, { text: "Paragraph 2: my second line, its technique and its effect", lines: 3 }, { text: "Paragraph 3: what my manipulative ad hides" }, { text: "Paragraph 3: what my honest ad says instead" }], how: "Copy your ad’s lines exactly. Then write what each does to your audience." },
   { id: "C", title: "Check your work", kind: "check", instr: "Tick each box when it is true.", checks: ["Both ads are finished.", "My name is on the back of each.", "I have two lines copied from my ad.", "I named a technique for each line.", "I wrote the effect of each technique.", "Mr. Reid has seen my plan."], how: "Fix anything you cannot tick." }] }
};
