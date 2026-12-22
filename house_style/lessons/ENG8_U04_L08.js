// ENG8 U4 L08 (Class 8) — The Case Key. Tue Jan 26 2027, 80 min. MARKED (writing), individual, in class. Unit plan approved by Sean Dec 22 2026.
// Conventions line marked by printed descriptors; CAP: no overall above Developing when writing and conventions is Emerging (Sean, Nov 30). Artwork is not marked.
// Build: ALLOW_WARN=1 bash build.sh lessons/ENG8_U04_L08.js v1 v1  then  node make_goodcopy.js lessons/ENG8_U04_L08.js out/ENG8_U04_L08 v1
const C = require("./u04_common.js"), LV = ["Emerging", "Developing", "Proficient", "Extending"];
const KEY = require("./ENG8_U04_L07.js").texts.key;
module.exports = {
 course: "ENG8",
 meta: { unit: 4, unitTitle: "Case Files: The Agency", lesson: 8, title: "The Case Key", subtitle: "Explain exactly how your ad works.", month: "January" },
 banner: { obj: "Write a three-paragraph case key that explains your manipulative ad.", std: "Create & Communicate: multi-paragraph composition · evidence · conventions", lit: ["COM", "TH", "PS"] },
 countdown: "Pitch Day next class",
 plan: {
  intent: { goal: "Each student explains their own tricks in writing, because this is the unit’s writing mark.", keySteps: ["Everyone writes alone, from the plan.", "Everyone checks for run-ons and fragments before handing in.", "Everyone practises the pitch once."],
   endState: "Every student has handed in a case key with a name on it. On my desk: all case keys. Students keep both ads for Thursday." },
  objective: "Students write the case key for their manipulative ad in class, check it, hand it in for marks, then rehearse a 60-second pitch.", outcomes: "Create & Communicate: multi-paragraph composition, conventions",
  schwerpunkt: "the case key is written AND handed in. Won in the 45 silent minutes.", schwerStep: 3, prep: [],
  materials: "Deck · Class 8 worksheet, one each · Case Key sheet with the rubric on the back, one each · second sheets · students’ plans and ads · stapler · timer.", timing: "80 minutes",
  steps: [["5", "How the case key is marked", "No Kahoot today. Hand out the Case Key sheet. Read the four lines on the back in student words."],
   ["7", "Part A — find it and fix it", "Three sentences with one mistake each, all common in Unit 3. Students fix them, then check their own writing for the same three."],
   ["3", "Plans out", "Plans and manipulative ads on desks. Remind them: copy your ad’s lines exactly, in quotation marks."],
   ["45", "Write the case key", "★ Schwerpunkt. Silent, in pen, three indented paragraphs. The plan and the ads are allowed. Second sheets at the front. Call 20 and 5 minutes left."],
   ["4", "Part B — check and hand in", "Six tick boxes. Fix anything not ticked. Collect every case key."],
   ["12", "Practise the pitch (Part C)", "Show the 60-second shape. Three minutes of notes, then two turns each with a partner, timed. Announce the order for Thursday."],
   ["4", "Check-out and agendas", "Check-out on phones. Both ads must come on Thursday."]],
  diff: "Support: a student may write paragraphs 1 and 2 and one sentence for paragraph 3, and say so on the sheet. Extension: explain how the picture works as a technique.",
  assess: "★ SUMMATIVE (writing). Photograph the sheets. Four lines, printed descriptors. Cap: no overall above Developing when Writing and conventions is Emerging. Overall = the level that comes up most often; on a tie, the middle level. Term 2 interim levels are due Friday, January 29.",
  homework: "Practise the pitch once aloud. Bring both ads on Thursday.", watch: "Case keys that describe the ad and never explain it. Lines with no quotation marks. Sentences copied from the TrailGlow model. Anyone still writing at 45 minutes: collect it anyway." },
 shape: [["How it is marked", "instruction"], ["Find it and fix it", "warm-up"], ["Write your case key", "independent, for marks"], ["Check and hand in", "tick boxes"], ["Practise your pitch", "partner speaking"], ["Check-out", "on your phone"]],
 sequence: [{ type: "title", label: "Today’s lesson" }, { type: "goals", label: "Today’s goals", items: ["Know how your case key is marked.", "Write three paragraphs and hand them in.", "Practise your pitch once."] },
  { type: "cards", label: "How it is marked", tag: "For marks", head: "How your case key is marked", cards: [{ title: "Purpose and audience", body: "Who the ad is for and what it wants." }, { title: "Techniques", body: "The line, the name and the effect." }, { title: "Honest or not", body: "What you hid, and what the honest ad says.", tone: "teal" }, { title: "Writing", body: "Three paragraphs. Correct sentences.", tone: "teal" }] },
  { type: "handout", label: "Two sheets", note: "Today’s worksheet and the Case Key sheet.", foot: "Your drawing is not marked. Your explanation is." },
  { type: "walk", part: "A" }, { type: "reveals", part: "A" },
  { type: "text", text: "key", label: "The model again", continues: "The model continues", budget: 330 },
  C.rows("Write your case key", "For marks · 45 minutes", "Write your case key", [["1", "Who the ad is for, and what it wants."], ["2", "Two techniques: line, name, effect."], ["3", "What it hides, and what the honest ad says."], ["Use", "Your plan and your two ads."]], "icon-pen.png"),
  { type: "walk", part: "B" },
  C.rows("Your 60-second pitch", "Pitch Day", "Your 60-second pitch", [["10 sec", "Your product, and who it is for."], ["25 sec", "Show the honest ad. Say why it is fair."], ["15 sec", "Show the other ad. Ask: what is the trick?"], ["10 sec", "Give the answer."]]),
  { type: "walk", part: "C" },
  { type: "speaking", label: "Practise", head: "Practise with a partner", icon: "icon-friends.png", big: "Two turns each.", prompt: "Stand up. Look at your partner, not at your paper.", frames: ["This is ______. It is for ______.", "My honest ad tells you ______.", "Now look at this one. What is the trick?"] },
  { type: "checkout", label: "Check-out", canDo: "I can explain how my ad works on a reader.", question: "Fix this run-on: “The ad uses fear it makes you hurry.”", answer: "The ad uses fear. It makes you hurry. (Also correct: a comma and “and” or “so,” or a semicolon.)", accept: ["The ad uses fear. It makes you hurry.", "The ad uses fear, and it makes you hurry.", "The ad uses fear, so it makes you hurry."], activities: ["Find it and fix it", "Write your case key", "Practise your pitch"] },
  C.next("Next class (Thursday): Pitch Day", [["Set up", "both ads ready"], ["Pitches", "speaking, for marks"], ["Final leaderboard", "team awards"]]),
  C.agenda([["Handed in?", "Your case key, with your name."], ["Thursday", "January 28: Pitch Day."], ["Bring", "BOTH ads."], ["Practise", "Your pitch, once, aloud."]])],
 texts: { key: KEY },
 goodCopy: [{ lvl: "English 8", title: "My Case Key", lines: 13, gap: 300, extraLines: 19, steps: "Explain how your manipulative ad works. Three paragraphs, in pen, each indented: (1) who it is for and what it wants, (2) two techniques, each with its line and its effect, (3) what it hides and what your honest ad says. Need more room? Take a second sheet.",
   checks: ["I named the audience and what the ad wants.", "I copied two lines and named each technique.", "I explained the effect of each technique.", "I said what is hidden, and checked my sentences."],
   rubric: { title: "How your case key is marked", intro: "Mr. Reid circles one level on each line. Your drawing is not marked.", levels: LV, criteria: [
    { code: "1", name: "Purpose and audience", d: ["The audience or the purpose is missing.", "Both are named, but in a general way, such as “everyone.”", "You name a clear audience and explain what the ad wants from them.", "You also link the ad to what that audience wants or worries about."] },
    { code: "2", name: "Techniques and their effect", d: ["No technique is named, or the names do not match the lines.", "Techniques are named, but a line or an effect is missing.", "Two techniques, each with its exact line and its effect on a reader.", "You explain why each technique works on this audience in particular."] },
    { code: "3", name: "Honest or manipulative", d: ["You do not compare the two ads.", "You say they are different, but not what was hidden.", "You say what the ad hides and what the honest ad tells instead.", "You explain how hiding it changes what a reader decides."] },
    { code: "4", name: "Writing and conventions", d: ["One block of writing, or errors make it hard to read.", "Paragraphs are there, but run-ons, fragments or other errors get in the way.", "Three paragraphs; sentences, spelling and punctuation are mostly correct.", "Three clear paragraphs that connect smoothly, with almost no errors."] }] } }],
 worksheet: { objective: "Warm up, check your case key, then plan your pitch.", outcomes: "Create & Communicate: conventions  •  speaking to an audience",
  parts: [
   { id: "A", title: "Find it and fix it", kind: "lines", lines: 2, instr: "Each sentence has ONE mistake. Write it again, fixed.", example: { text: "my ad is for skaters.", ans: "My ad is for skaters." }, items: [{ text: "The headline uses fear it makes you worry.", ans: "The headline uses fear. It makes you worry." }, { text: "Because everyone has one.", ans: "You want one because everyone has one." }, { text: "The ad hide the price.", ans: "The ad hides the price." }], how: "Look for a run-on, a fragment and a verb that does not match." },
   { id: "B", title: "Check before you hand in", kind: "check", instr: "Read your case key back. Tick each box when it is true.", checks: ["I named the audience and the purpose.", "I copied two lines in quotation marks.", "I explained the effect of each line.", "I said what the ad hides.", "I wrote three indented paragraphs.", "I fixed run-ons and fragments."], how: "Fix anything you cannot tick." },
   { id: "C", title: "My pitch notes", kind: "lines", lines: 1, instr: "Key words only. You will not read this aloud.", example: { text: "My product, and who it is for", ans: "TrailGlow, kids who camp" }, items: [{ text: "My product, and who it is for:" }, { text: "Why my honest ad is fair:" }, { text: "The trick in my other ad:" }], how: "Three notes. The rest comes from you." }] }
};
