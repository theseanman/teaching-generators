// ENG8 U4 L09 (Class 9) — Pitch Day. Thu Jan 28 2027, SHORT BLOCK 66 min. MARKED (speaking), individual 60-second pitches; F has 24 students, H has 30.
// Time: 30 pitches x 90 seconds including changeover = 45 min. Unit plan approved by Sean Dec 22 2026. No Kahoot today.
// CURRICULUM (BC ELA 8): Create & Communicate — oral language for a purpose and audience. Build: ALLOW_WARN=1 bash build.sh lessons/ENG8_U04_L09.js v1 v1
const C = require("./u04_common.js"), LV = ["Emerging", "Developing", "Proficient", "Extending"];
module.exports = {
 course: "ENG8",
 meta: { unit: 4, unitTitle: "Case Files: The Agency", lesson: 9, title: "Pitch Day", subtitle: "Sixty seconds. Two ads. One trick to crack.", month: "January" },
 banner: { obj: "Pitch your two ads in 60 seconds and crack other people’s.", std: "Create & Communicate: speaking to an audience  •  Comprehend & Connect: persuasive language", lit: ["COM", "TH", "PS"] },
 plan: {
  intent: { goal: "Every student speaks alone for a minute, because this is the unit’s speaking mark.", keySteps: ["Every student pitches today.", "The class calls the trick after every pitch.", "Every level is circled before the next speaker stands up."],
   endState: "Every student has pitched and has three levels circled. On my desk: all Pitch Day sheets, with the rubric on the back." },
  objective: "Students each give a 60-second pitch showing both ads. The audience names the technique in each manipulative ad.", outcomes: "Create & Communicate: oral presentation · Comprehend & Connect: persuasive language",
  schwerpunkt: "every student pitches. Won by keeping each turn to 90 seconds with changeover.", schwerStep: 2, prep: [],
  materials: "Deck · Class 9 sheet with the rubric on the back, one each · timer everyone can see · tape or magnets for ads · speaking order on the board (leave it up for the feedback form).", timing: "66 minutes (Thursday block is short)",
  steps: [["4", "Set up", "Collect the sheets from the FIRST FIVE speakers so you have their rubrics in hand. Each speaker hands you the sheet before standing up. Next two speakers wait at the side."],
   ["3", "How it runs", "Sixty seconds, then the timer stops them. The class calls out the technique. Applause covers the changeover."],
   ["46", "Pitches", "★ Schwerpunkt. Ninety seconds each with changeover: 30 students take 45 minutes, 24 take 36. Circle three levels on the back of the speaker’s sheet during the applause. Give the sheet back so they can keep logging."],
   ["6", "Final leaderboard", "Add the last points. Awards are for fun only: best honest ad, sneakiest trick, best detective team."],
   ["7", "Feedback, check-out and agendas", "Phones out. Each student fills in Pitch Day Feedback about the person who spoke right after them, then the check-out. Tick boxes. Collect every sheet. Partner talk (Look back) only if there is time: in Block H, skip it."]],
  diff: "Support: a student who cannot face the class may pitch to you and a small group at lunch, on the same rubric. Notes are allowed; reading them out is not. Extension: take one audience question.",
  assess: "★ SUMMATIVE (speaking). Three lines on the back of each sheet, circled live. Overall = the level that comes up most often. Absent students pitch on return. Interim levels are due tomorrow (January 29): enter the solo case and case key first.",
  homework: "None. The unit is finished.", watch: "Pitches that run long: stop them kindly at 60 seconds. Speakers who face the ad and not the class. An audience that calls out before the speaker asks. In Block F you have about nine spare minutes: use them for questions." },
 shape: [["Set up", "both ads ready"], ["How it runs", "instruction"], ["Pitches", "speaking, for marks"], ["Final leaderboard", "team awards"], ["Look back", "partner talk"], ["Classmate feedback", "on your phone"], ["Check-out", "on your phone"]],
 sequence: [{ type: "title", label: "Today’s lesson" }, { type: "goals", label: "Today’s goals", items: ["Pitch both ads in 60 seconds.", "Crack other people’s ads.", "Look back at what you learned."] },
  { type: "handout", label: "Your Pitch Day sheet", note: "Name on both sides. The rubric is on the back.", foot: "Give me this sheet just before you speak." },
  C.rows("Your 60-second pitch", "Pitch Day", "Your 60 seconds", [["10 sec", "Your product, and who it is for."], ["25 sec", "Show the honest ad. Say why it is fair."], ["15 sec", "Show the other ad. Ask: what is the trick?"], ["10 sec", "Give the answer."]]),
  { type: "cards", label: "How it is marked", tag: "For marks", head: "How your pitch is marked", icon: "icon-friends.png", big: "Look at us, not at your notes.", cards: [{ title: "Message", body: "Product, audience and both ads are clear." }, { title: "Explaining", body: "Why one is fair, and how the other tricks." }, { title: "Delivery", body: "Loud, clear, eyes up, on time.", tone: "teal" }] },
  C.rows("Audience jobs", "Pitch Day", "Your job in the audience", [["Watch", "Eyes on the speaker. Phones away."], ["Wait", "Speak only when the speaker asks."], ["Crack", "Call the technique. Points for your team."], ["Clap", "While the next speaker walks up."]], "icon-friends.png"),
  { type: "walk", part: "A" },
  C.rows("Keep this up", "Pitches · keep this slide up", "Bandwagon? Testimonial? Statistic?", [["Techniques", "Bandwagon. Testimonial. Statistic. Fear. Loaded words."], ["Speaker", "60 seconds. Show both ads."], ["Class", "Name the trick when you are asked."]]),
  C.rows("Final leaderboard", "Awards", "Awards from the leaderboard", [["Best honest ad", "It told us what we needed to know."], ["Sneakiest trick", "It almost worked on us."], ["Best detectives", "The team with the most points."]]),
  { type: "speaking", label: "Reflect", head: "Look back", icon: "icon-friends.png", big: "Tell a partner.", prompt: "Which technique works best on YOU? Be honest.", frames: ["______ works best on me because ______.", "I saw it last in ______.", "Next time I will ______."] },
  { type: "walk", part: "B" },
  { type: "form", label: "Classmate feedback", tag: "Pitch Day · on your phone", head: "Feedback for one classmate", formName: "Pitch Day Feedback", formUrl: "https://forms.cloud.microsoft/r/HUkCZPpgAH", when: "after the last pitch, before the check-out",
    lines: ["Write about the person who spoke right after you.", "Did you speak last? Write about the first speaker.", "Be kind. Give one example."] },
  { type: "checkout", label: "Check-out", canDo: "I can spot a trick in an ad.", question: "“Everyone at school has this app. You don’t?” Which technique is this?", answer: "Bandwagon.", accept: ["bandwagon", "band wagon", "peer pressure"], activities: ["Pitches", "Cracking the ads", "Final leaderboard", "Reflect"] },
  C.next("Next class: a new unit", [["New unit", "introduction"], ["Your marks", "Unit 4 comes back"]]),
  C.agenda([["Hand in", "Your Pitch Day sheet."], ["Take home", "Both of your ads."], ["Done", "Unit 4 is finished. Well done, detectives."]])],
 texts: {},
 worksheet: { objective: "Pitch your two ads and crack other people’s.", outcomes: "Create & Communicate: speaking  •  Comprehend & Connect: persuasive language",
  parts: [
   { id: "A", title: "Crack the ads", kind: "lines", lines: 1, instr: "Choose four pitches from other agencies. Write the product and the technique you caught.", example: { text: "Product and technique", ans: "TrailGlow: fear (“left in the dark”)" }, items: [{ text: "Product and technique:" }, { text: "Product and technique:" }, { text: "Product and technique:" }, { text: "Product and technique:" }], how: "Write during the applause, not during the pitch." },
   { id: "B", title: "Check your work", kind: "check", instr: "Tick each box when it is true.", checks: ["I pitched both ads.", "I logged four techniques.", "I waited for the speaker to ask.", "I gave a speaker my full attention."], how: "Then hand in your sheet." }],
  rubric: { title: "How your pitch is marked", intro: "Mr. Reid circles one level on each line while you speak.", levels: LV, criteria: [
   { code: "1", name: "Message", d: ["The product or the audience is not clear, or an ad is missing.", "Both ads are shown, but the audience or the difference is not clear.", "The product, the audience and both ads are clear.", "Everything is clear, and each choice fits the audience."] },
   { code: "2", name: "Explaining the ads", d: ["You show the ads and do not explain them.", "You name a technique or say one ad is honest, but not why.", "You say why one ad is fair and how the other one tricks a reader.", "You also explain why that trick works on this audience."] },
   { code: "3", name: "Delivery", d: ["Very hard to hear, or read from the page the whole time.", "Sometimes clear; often looking at notes or the ad; far from 60 seconds.", "Clear voice, eyes mostly on the audience, close to 60 seconds.", "Confident and natural; voice and pauses hold the audience."] }] } }
};
