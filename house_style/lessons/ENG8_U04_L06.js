// ENG8 U4 L06 (Class 6) — Studio Day 1: Two Ads. Wed Jan 20 2027, SHORT BLOCK 66 min. Unit plan approved by Sean Dec 22 2026.
// Each student makes their OWN honest ad and manipulative ad for the agency's product (individual, so the case key and pitch marks are each student's own).
// CURRICULUM (BC ELA 8): Create & Communicate — transform ideas into original texts for an audience and purpose. Build: ALLOW_WARN=1 bash build.sh lessons/ENG8_U04_L06.js v1 v1
const C = require("./u04_common.js");
module.exports = {
 course: "ENG8",
 meta: { unit: 4, unitTitle: "Case Files: The Agency", lesson: 6, title: "Studio Day 1: Two Ads", subtitle: "Same product. Same audience. Two very different ads.", month: "January" },
 banner: { obj: "Write and sketch an honest ad and a manipulative ad for one product.", std: "Create & Communicate: original texts for a purpose and audience  •  persuasive language", lit: ["COM", "TH", "PS"] },
 countdown: "Pitch Day in three classes",
 plan: {
  intent: { goal: "Everyone writes both ads today, because the case key and the pitch are about them.", keySteps: ["Everyone writes the honest ad’s words.", "Everyone writes the manipulative ad’s words with two techniques.", "Everyone gets one partner check."],
   endState: "Each student has the full wording of two ads and a rough sketch of each. The sheets stay with the students, in the duotang, for Friday." },
  objective: "Students write the wording for both of their ads from the Class 4 plan, sketch the layouts, and have a partner test them.", outcomes: "Create & Communicate: original texts, audience, purpose",
  schwerpunkt: "the words of BOTH ads are finished before anyone draws. Won in Parts A and B.", schwerStep: 3, prep: [],
  materials: "Deck · Kahoot open in a second tab · Class 6 worksheet, one each · blank letter paper, three sheets each · Class 4 sheets to hand back · spare markers · stamp · timer.", timing: "66 minutes (Wednesday block is short)",
  steps: [C.kahootStep(6, "headline, claim and call to action"),
   ["7", "Two example ads", "Hand back the Class 4 plans. Read the two TrailGlow ads aloud. Ask: which one tells you it needs charging? Which one uses fear?"],
   ["3", "What each ad needs", "Four things on every ad: headline, claims, picture, call to action. The rule again: no false facts in either ad."],
   ["30", "Write both ads (Parts A and B)", "★ Schwerpunkt. Words first, drawing later. Honest ad first, 13 minutes, then the manipulative ad, 13 minutes. Circulate and ask each student one question: which line uses the technique? Early finishers sketch layouts on blank paper."],
   ["12", "Partner test (Part C)", "Swap with someone from a DIFFERENT agency. The partner names the two techniques and guesses what was left out. If the partner cannot find a technique, the line needs work."],
   ["8", "Check, check-out and agendas", "Part D tick boxes. Stamp students who have both ads written. Sheets go in the duotang, NOT to you: they need them on Friday."]],
  diff: "Support: use the frames on the example slides and change the product words. Extension: make the manipulative ad aim at a second audience, such as parents.", assess: "Formative; stamped, not marked. Look for ads whose two versions are nearly the same.",
  homework: "No stamp? Finish the words of both ads before Friday. Drawing can wait.", watch: "Drawing before the words are done. False claims in the manipulative ad. Real brand names or copied logos. If time runs short, the partner test moves to Friday." },
 shape: [["Kahoot", "vocabulary game"], ["Two example ads", "reading together"], ["What each ad needs", "briefing"], ["Honest ad", "independent writing"], ["Manipulative ad", "independent writing"], ["Partner test", "partner check"], ["Check-out", "on your phone"]],
 sequence: [C.kahoot(),
  { type: "vocab", label: "Key vocabulary", head: "Key vocabulary", words: [["claim", "something an ad says is true"], ["call to action", "words that tell the reader what to do"], ["layout", "how words and pictures are placed"], ["draft", "a first version you can change"], ["version", "one way of telling something"], ["honest", "telling what a buyer should know"], ["original", "your own idea, not copied"], ["sketch", "a quick, rough drawing"]] },
  { type: "title", label: "Today’s lesson" }, { type: "goals", label: "Today’s goals", items: ["Write the words of your honest ad.", "Write the words of your manipulative ad.", "Test both on a partner."] },
  C.rows("Example: the honest ad", "Example · honest", "TrailGlow: the honest ad", [["Headline", "See the trail. Find your tent."], ["Claims", "Shines for six hours on one charge. Costs $24."], ["Picture", "A girl walks a dark path beside her dad."], ["Action", "Try one at Alder Camping this weekend."]]),
  C.rows("Example: the manipulative ad", "Example · manipulative", "TrailGlow: the manipulative ad", [["Headline", "Don’t be the one left in the dark!"], ["Claims", "Every real camper has one. Fearless. Blazing."], ["Picture", "One scared boy, alone. His friends all glow."], ["Action", "Tonight only. Order before the sun goes down!"]]),
  C.rows("What each ad needs", "Briefing", "Four parts of an ad", [["Headline", "Ten words or fewer."], ["Claims", "Two lines. Nothing false."], ["Picture", "Who is in it? What do they feel?"], ["Action", "Tell the reader what to do."]], "icon-pen.png"),
  { type: "handout", label: "Your worksheet", note: "Use your Class 4 plan. Words first, drawing later.", foot: "Keep this sheet. You need it on Friday." },
  { type: "walk", part: "A" }, { type: "walk", part: "B" }, { type: "walk", part: "C" },
  { type: "speaking", label: "Partner test", head: "Crack my ad", icon: "icon-friends.png", big: "Swap with another agency.", prompt: "Read your partner’s manipulative ad. Name the tricks.", frames: ["I think you used ______ because ______.", "You left out ______.", "This line did not work on me because ______."] },
  { type: "walk", part: "D" },
  { type: "checkout", label: "Check-out", canDo: "I can sell one product in two different ways.", question: "What is the call to action in this ad? “GlowCup. Bright mornings. Warm hands. Pick one up today!”", answer: "“Pick one up today!”", accept: ["Pick one up today", "pick one up"], activities: ["Kahoot", "Two example ads", "Honest ad", "Manipulative ad", "Partner test"] },
  C.next("Next class (Friday): studio day 2", [["Finish both ads", "studio"], ["Read a case key", "reading together"], ["Plan your case key", "planning"]]),
  C.agenda([["Keep", "Your ads and this sheet, in your duotang."], ["No stamp?", "Finish the words of both ads."], ["Friday", "January 22: studio day 2. Bring markers again."]])],
 texts: {},
 worksheet: { objective: "Write the words of an honest ad and a manipulative ad for one product, then test them.", outcomes: "Create & Communicate: original texts for a purpose and audience",
  parts: [
   { id: "A", title: "My honest ad", kind: "lines", lines: 2, instr: "Write the words. Use the plan you made in Class 4.", example: { text: "Headline", ans: "See the trail. Find your tent." }, items: [{ text: "Headline:" }, { text: "Two claims a buyer can check:" }, { text: "What the picture shows:" }, { text: "Call to action:", lines: 1 }], how: "Tell the buyer what they need to know, even the part that is not perfect." },
   { id: "B", title: "My manipulative ad", kind: "lines", lines: 2, newPage: true, instr: "Nothing false. Mislead with techniques and with what you leave out.", example: { text: "Headline", ans: "Don’t be the one left in the dark! (fear)" }, items: [{ text: "Headline, and the technique it uses:" }, { text: "Two more lines, and the technique in each:", lines: 3 }, { text: "What the picture shows, and what it hides:" }, { text: "Call to action:", lines: 1 }, { text: "What I left out on purpose:" }], how: "Choose at least two different techniques from Tool 3." },
   { id: "C", title: "Partner test", kind: "lines", lines: 1, instr: "Your partner fills this in about YOUR manipulative ad.", example: { text: "Technique I found", ans: "Fear, in “left in the dark.”" }, items: [{ text: "Two techniques I found:" }, { text: "I think you left out:" }, { text: "Tested by:" }], how: "If your partner cannot find a technique, change that line." },
   { id: "D", title: "Check your work", kind: "check", instr: "Tick each box when it is true.", checks: ["Both ads are for the same audience.", "My honest ad has two facts to check.", "My manipulative ad uses two techniques.", "Nothing in either ad is false.", "A partner tested my ad.", "Mr. Reid has seen both ads."], how: "Fix anything you cannot tick." }] }
};
