// ELL12 U4 L05 (Class 5) — Build the Exhibit. Thu Jan 14 (E, 66 min) and Fri Jan 15 (A, 80 min) 2027. Fitted to 66. Outline approved by Sean Dec 18 and Dec 22 2026.
// FORMATIVE READ 1: the placard so far is COLLECTED FOR COMMENTS. Separate handout: ELL12_U04_ExhibitPanel_v1 (one each, single-sided). Artwork is never marked.
// CURRICULUM: ELL 1 W4 W10; ELL 2 W3 W2. Build: ALLOW_WARN=1 bash build_ell12.sh lessons/ELL12_U04_L05.js v1 v1
const C = require("./u04_common.js"), { L1, L2 } = C;
module.exports = {
 course: "ELL12", countdown: "Unit quiz in three classes",
 meta: { unit: 4, unitTitle: "Between Two Cultures Museum", lesson: 5, title: "Build the Exhibit", subtitle: "Show it. Label it. Explain it.", month: "January" },
 banner: { obj: "Make your exhibit panel and write the next part of your placard.", std: "ELL 1: W4 paragraph · W10 plurals and pronouns  •  ELL 2: W3 body paragraphs · W2 connecting ideas", lit: ["COM", "TH", "PS"] },
 plan: {
  intent: { goal: "Every student has a panel for the museum and more of the placard, ready for my comments.", keySteps: ["Everyone draws there and here with three labels each.", "Everyone writes the next difference.", "Everyone hands in the writing."],
   endState: "On my desk: the Class 4 and Class 5 writing, stapled together, to read for comments. Panels stay in the duotangs, finished or almost finished." },
  objective: "Students draw and label an exhibit panel for two places, write a caption for each, then write the second difference for the placard.", outcomes: "ELL 1: W4 · W10. ELL 2: W3 · W2.",
  schwerpunkt: "the WRITING is done before the bell. Drawing stops at 24 minutes, finished or not.", schwerStep: 4, prep: [],
  materials: "Deck · Kahoot open in a second tab · Exhibit panel, one each · Class 5 worksheets, ELL 1 and ELL 2 · pencil crayons and markers (spares for students who forgot) · stapler · stamp · timer.", timing: "66 minutes. Block A has 80: give the writing the extra 14.",
  steps: [["6", "Kahoot — today’s words", "Launch before the bell, both levels together. Eight questions, 20 seconds each. Phones away, face down, until the check-out. Show the vocabulary slide."],
   ["6", "Labels and captions", "Whole class. A label is one or two words. A caption is one full sentence. Show Minjun’s exhibit and ask: what does the caption tell you that the picture cannot?"],
   ["5", "Part A — quick practice", "ELL 1 fixes labels. ELL 2 turns labels into captions. Reveal, ELL 1 first."],
   ["24", "My exhibit panel", "Pictures, labels, one caption for each side, three key words. Stick figures are fine: the art is not marked. Call 12 minutes and 5 minutes left. Then colours DOWN."],
   ["18", "The next part of my placard", "★ Schwerpunkt. Part B. ELL 1 writes the second difference, ELL 2 writes body paragraph 2. Quiet. Stamp the folder cover."],
   ["7", "Check, check-out and agendas", "Tick boxes, check-out on phones. Staple the Class 4 writing behind today’s sheet and hand it in. Panels go in the duotang."]],
  diff: "Support: give students a list of six words for their topic to choose labels from. Extension: ELL 1 adds a third difference; ELL 2 starts body paragraph 3.",
  assess: "★ FORMATIVE READ 1, comments only. Read Class 4 and Class 5 writing together. Comment on ONE thing. ELL 1: is there an example from both places? ELL 2: is there an explanation? Hand back in Class 6.",
  homework: "Panel not finished? Finish the drawing before Class 8, not the writing.",
  watch: "Students who draw for the whole class. Labels in a first language: ask for English beside it. Copied pictures from a phone: phones are away. If time runs short, cut the key words." },
 shape: [["Kahoot", "vocabulary game"], ["Labels and captions", "mini-lesson"], ["Quick practice", "worksheet"], ["My exhibit panel", "studio time"], ["The next part of my placard", "independent writing"], ["Check-out", "on your phone"]],
 sequence: [C.kahoot(),
  C.vocab([["exhibit", "something people look at in a museum"], ["panel", "one flat page of an exhibit"], ["label", "one or two words that name a thing"], ["caption", "one sentence about a picture"], ["key word", "an important word a visitor needs"], ["curator", "the person who makes an exhibit"], ["title", "the name at the top"], ["detail", "a small, exact piece of information"]]),
  { type: "title", label: "Today’s lesson" }, C.goals(["Draw and label two places.", "Write a caption for each picture.", "Write the next part of your placard."]),
  C.rows("Label or caption?", "Mini-lesson", "Label or caption?", [["Label", "metal tray"], ["Label", "hallway"], ["Caption", "In Seoul, every student eats the same hot lunch."], ["Caption", "In Richmond, students eat where they like."]]),
  C.rows("Minjun’s exhibit", "Example exhibit", "School lunch: Seoul and Richmond", [["There", "metal tray · hot soup · long tables"], ["Here", "sandwich · container · hallway"], ["Key words", "cafeteria, tray, leftovers"]]),
  { type: "handout", label: "Two sheets", note: "Your worksheet and your exhibit panel.", items: [["A", "Fix the label  /  Write the caption"], ["B", "The next part of my placard"], ["C", "Check your work"]], foot: "Do Part A first. Then the panel. Then Part B." },
  { type: "walk", part: "1A-A" }, { type: "walk", part: "2A-A", withExample: true }, { type: "reveals", part: "1A-A" }, { type: "reveals", part: "2A-A", good: true },
  C.rows("My exhibit panel", "Studio time · 24 minutes", "Make your panel", [["Title", "Your topic and your two places."], ["Pictures", "There on the left. Here on the right."], ["Labels", "At least three on each side."], ["Captions", "One full sentence for each picture."], ["Key words", "Three words a visitor needs."]], "icon-pen.png"),
  C.rows("Colours down", "Now", "Colours down. Pens up.", [["Panel", "Put it in your duotang."], ["Take out", "Your Class 4 writing."], ["Now", "Write the next part."]]),
  C.rows("ELL 1: example", "ELL 1 · Part B example", "The second difference", [["Point", "The place is different too."], ["There", "In Seoul, we ate at long tables in the cafeteria."], ["Here", "In Richmond, my friends and I sit on the floor."], ["Because", "I like the cafeteria because it was warm."]]),
  { type: "walk", part: "1A-B" },
  C.rows("ELL 2: example", "ELL 2 · Part B example", "Body paragraph 2", [["Point", "Second, the place is different."], ["Example", "In Seoul we ate at long tables, while here we sit in the hallway."], ["Explain", "This means that I meet fewer people at lunch now."]]),
  { type: "walk", part: "2A-B" }, { type: "walk", part: "1A-C" }, { type: "walk", part: "2A-C" },
  { type: "checkout", label: "Check-out", canDo: "I can label a picture and write a caption.", question: "What is the difference between a label and a caption?", answer: "A label is one or two words that name a thing. A caption is a full sentence about the picture.", accept: ["a label is a word", "a caption is a sentence", "a label names a thing", "a caption explains the picture"], activities: ["Kahoot", "Labels and captions", "My exhibit panel", "The next part of my placard"] },
  C.next("Next class: Drafting", [["Kahoot", "vocabulary game"], ["Read my comment", "one quick fix"], ["Finish my draft", "independent writing"], ["The rubric", "how it is marked"]]),
  C.agenda([["Countdown", "Unit quiz in three classes."], ["Hand in", "Class 4 and Class 5 writing, stapled."], ["Block E", "Next class: Monday, January 18."], ["Block A", "Next class: Tuesday, January 19."]])],
 texts: {},
 sheets: [
  { lvl: "ELL 1", suffix: "1A", label: "ELL 1", objective: "Fix labels, then write the second difference for your placard.", outcomes: "ELL 1  W10 Plurals and pronouns  •  W4 Write a basic paragraph", collected: true },
  { lvl: "ELL 2", suffix: "2A", label: "ELL 2", objective: "Write captions, then write body paragraph 2 of your placard.", outcomes: "ELL 2  W2 Connect ideas  •  W3 Introduction, body and conclusion", collected: true }],
 worksheet: { parts: [
  L1(C.lines("A", "Fix the label", "Each label has ONE mistake. Write it again.", ["two tray", "two trays"], [["a orange", "an orange"], ["three sandwich", "three sandwiches"], ["an backpack", "a backpack"], ["many country", "many countries"]], "Check the plural. Check a or an.", { lines: 1 })),
  L1(C.open("B", "The next part of my placard", "This is your checkpoint. Write four sentences about your SECOND difference.", 9, ["Point: what is different", "There, with one example", "Here, with one example", "One sentence with because"], "Use He, She, It, They or We when you can.")),
  L1(C.check("C", ["My panel has labels on both sides.", "I wrote two captions.", "I wrote about my second difference.", "I used because.", "I stapled my Class 4 writing behind.", "Mr. Reid has seen my writing."])),
  L2(C.lines("A", "Write the caption", "Turn each label into one full sentence about here or there.", ["metal tray", "In Seoul, every student carries a metal tray."], [{ text: "yellow bus", reveal: "Here, some students ride a yellow bus to school." }, { text: "shoes at the door", reveal: "In my family, everyone leaves their shoes at the door." }], "Say where it is and what people do.", { lines: 1 })),
  L2(C.open("B", "Body paragraph 2", "This is your checkpoint. Write five to seven sentences about your SECOND difference.", 13, ["Point: Second, …", "Example from there, then from here", "A linking word: however, but or while", "Explanation: This means that …"], "Use a different linking word from the one in paragraph 1.")),
  L2(C.check("C", ["My panel has labels on both sides.", "I wrote two captions.", "I have an example from each place.", "I explained why it matters.", "I stapled my Class 4 writing behind.", "Mr. Reid has seen my writing."])) ] }
};
