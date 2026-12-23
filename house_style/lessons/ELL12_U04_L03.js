// ELL12 U4 L03 (Class 3) — The Outsider Interview. Fri Jan 8 (E) and Mon Jan 11 (A) 2027, 80 min. Outline approved by Sean Dec 18 and Dec 22 2026.
// THE WORKSHEETS WERE PRINTED Dec 18 2026: printed/ELL12_U04_L03_1A.pdf and _2A.pdf (rebuilt from the same source, four pages). Do not reword a Part without reprinting.
// Partners interview each other, never family (Sean, Nov 30). CURRICULUM: ELL 1 W10 W5; ELL 2 W2 W9. Build: ALLOW_WARN=1 bash build_printed.sh lessons/ELL12_U04_L03.js v1
const C = require("./u04_common.js"), { L1, L2 } = C;
const intv = f => f({ id: "B", title: "Interview your partner", kind: "open", instr: "Write short notes, not full sentences. English only, please.", items: [{ text: "What is your topic? What place is “there”?" }, { text: "What do people do there? What do people do here?" }, { text: "Which do you like more, and why?" }], how: "Ask, listen, then write key words." });
const card = f => f({ id: "C", title: "My “In Canada” card", kind: "open", instr: "Read the card for your topic. This is your checkpoint for today.", items: [{ text: "Two facts from my card, in my own words" }, { text: "Is this true for what YOU see? Say why." }], how: "Read one fact. Turn the card over. Write it your way." });
const chk = f => f(C.check("E", ["I finished Part A.", "I have notes for every question.", "I wrote two card facts in my own words.", "I said if the card is true for me.", "I wrote about my partner’s custom.", "Mr. Reid has seen my notes."], "Fix anything you cannot tick. Leave Part F blank."));
module.exports = {
 course: "ELL12", printed: { "ELL 1": "printed/ELL12_U04_L03_1A.pdf", "ELL 2": "printed/ELL12_U04_L03_2A.pdf" },
 meta: { unit: 4, unitTitle: "Between Two Cultures Museum", lesson: 3, title: "The Outsider Interview", subtitle: "An outsider asks what you forgot to say.", month: "January" },
 banner: { obj: "Interview a partner, take notes, and read your “In Canada” card.", std: "ELL 1: W10 pronouns · W5 capitals and end marks  •  ELL 2: W2 connecting ideas · W9 revising with new information", lit: ["COM", "TH", "PS"] },
 plan: {
  intent: { goal: "Every student finds out what a visitor needs to know, so the exhibit has real information.", keySteps: ["Everyone can make a question.", "Everyone interviews and is interviewed.", "Everyone writes two card facts in their own words."],
   endState: "Every student has notes about a partner and two Canada facts for their own topic. On my desk: all worksheets. In Canada cards back in the box." },
  objective: "Students practise making questions, interview a partner about the partner’s exhibit topic, then read the Canada card for their own topic and compare it with what they see.", outcomes: "ELL 1: W10 · W5. ELL 2: W2 · W9.",
  schwerpunkt: "every student writes two facts from the Canada card in their OWN words. Won in Part C.", schwerStep: 5,
  prep: [["in canada cards", "print 4 sets, cut each page in four and sort by topic number", "Fri Jan 8, Block E"]],
  materials: "Deck · Kahoot open in a second tab · Class 3 worksheets (printed), ELL 1 and ELL 2 · In Canada cards · stamp · timer.", timing: "80 minutes",
  steps: [["6", "Kahoot — today’s words", "Launch before the bell, both levels together. Eight questions, 20 seconds each. Phones away, face down, until the check-out. Show the vocabulary slide."],
   ["8", "Question Tennis", "Partner game. A asks a question, B answers and asks one back. No question twice. Two rounds with a new topic each. English only. Pair an ELL 1 with an ELL 2 where you can."],
   ["8", "Two mini-lessons", "ELL 2 starts Part A alone while you teach ELL 1 the question words (4 min). Then ELL 1 does Part A while you teach ELL 2 follow-up questions (4 min)."],
   ["6", "Check Part A", "Reveal one answer at a time, ELL 1 first. ELL 2: many answers are right if they start with Why or How."],
   ["18", "Part B — the interview", "New partner, a DIFFERENT topic. Eight minutes, swap, eight minutes. Notes only: key words, no sentences. Walk and listen for full questions."],
   ["18", "Part C — my In Canada card", "★ Schwerpunkt. Hand out cards by topic number. Read, turn the card over, write. Then number 3: is it true for you? Both answers are fine. Check for copied sentences. Stamp the folder cover."],
   ["10", "Part D — tell it back", "ELL 1 writes two sentences, ELL 2 writes three. The partner reads them and says if they are true."],
   ["6", "Check, check-out and agendas", "Part E tick boxes. Leave Part F blank: it is on the phone check-out. Collect worksheets and cards."]],
  diff: "Support: ELL 1 students may point to the question on the sheet and read it. Partners may check one word in a first language, then go back to English. Extension: ask a third follow-up question and add the answer.",
  assess: "Formative; stamped, not marked. Look at Part C: copied sentences mean the student needs the turn-the-card-over routine again in Class 4.",
  homework: "None. No stamp? Finish Part C at the start of Class 4.",
  watch: "Partners with the same topic. Full sentences in the notes, which slow the interview. The cards say “many” and “often”: accept a student who sees something different. If time runs short, cut Part D to one sentence." },
 shape: [["Kahoot", "vocabulary game"], ["Question Tennis", "partner game"], ["Two mini-lessons", "one for each level"], ["Interview your partner", "speaking and notes"], ["My In Canada card", "reading"], ["Tell it back", "writing"], ["Check-out", "on your phone"]],
 sequence: [C.kahoot(),
  C.vocab([["outsider", "a person who is new to a place"], ["interview", "to ask someone questions to learn more"], ["custom", "something people usually do in a place"], ["notes", "short words that help you remember"], ["follow-up", "one more question about an answer"], ["visitor", "a person who comes to see something"], ["usually", "most of the time"], ["true", "right; not false"]]),
  { type: "title", label: "Today’s lesson" }, C.goals(["Ask good questions.", "Take short notes.", "Write card facts in your own words."]),
  { type: "speaking", label: "Question Tennis", head: "Question Tennis", icon: "icon-friends.png", big: "Ask. Answer. Ask back.", englishOnly: true, prompt: "Answer your partner, then ask a new question. Do not ask the same question twice.", frames: ["A: What do you eat for breakfast?", "B: I eat toast. Where do you eat breakfast?", "A: I eat at home. When do you …?"] },
  C.rows("Tennis: topics", "Question Tennis", "Two rounds", [["Round 1", "Food"], ["Round 2", "Weekends"], ["Start with", "What · Where · When · Who · Why · How · Do"]]),
  { type: "handout", label: "Hand out the worksheet", note: "ELL 1: listen first. ELL 2: start Part A.", items: [["A", "Make the question  /  Ask a follow-up question"], ["B", "Interview your partner"], ["C", "My “In Canada” card"], ["D", "Tell it back"], ["E", "Check your work"]], foot: "Leave Part F blank. You will answer it on your phone at the end." },
  C.rows("ELL 1: question words", "ELL 1 · mini-lesson", "Which question word?", [["What", "a thing: What do you eat?"], ["Where", "a place: Where do you eat?"], ["When", "a time: When do you eat?"], ["Who", "a person: Who cooks?"], ["Do", "yes or no: Do you like it?"]]),
  C.rows("ELL 2: follow-up questions", "ELL 2 · mini-lesson", "One more question", [["Answer", "“We take our shoes off at the door.”"], ["Why", "Why do people take them off?"], ["How", "How do guests know what to do?"]]),
  { type: "walk", part: "1A-A" }, { type: "walk", part: "2A-A" }, { type: "reveals", part: "1A-A" }, { type: "reveals", part: "2A-A", good: true },
  C.rows("How to interview", "Part B", "How to interview", [["Ask", "Read the question. Look at your partner."], ["Listen", "Wait for the whole answer."], ["Write", "Key words only: hot soup, metal tray."], ["Swap", "After eight minutes."]], "icon-friends.png"),
  { type: "walk", part: "1A-B" }, { type: "walk", part: "2A-B" },
  C.rows("In your own words", "Part C · example", "In your own words", [["Card", "Many students bring lunch from home."], ["Turn it over", "Say the fact to yourself."], ["My words", "A lot of students carry their own lunch to school."]], "icon-read.png"),
  { type: "walk", part: "1A-C" }, { type: "walk", part: "2A-C" },
  { type: "walk", part: "1A-D" }, C.rows("ELL 1: example", "ELL 1 · Part D example", "Tell it back", [["1", "In Seoul, students eat in the cafeteria."], ["2", "They eat hot food on trays."]]),
  { type: "walk", part: "2A-D" }, C.rows("ELL 2: example", "ELL 2 · Part D example", "Tell it back", [["while", "In Seoul the school cooks lunch, while here students bring their own."], ["However", "Minjun misses the hot soup. However, he likes choosing his food."]]),
  { type: "walk", part: "1A-E" }, { type: "walk", part: "2A-E" },
  { type: "checkout", label: "Check-out", canDo: "I can ask questions and take notes.", question: "What is one new thing you learned from your partner today?", answer: "Any true sentence about the partner’s custom or place. Personal answer: no key.", accept: ["In his country, people", "She eats", "They go to school", "My partner"], activities: ["Kahoot", "Question Tennis", "Mini-lesson", "Interview your partner", "My In Canada card", "Tell it back"] },
  C.next("Next class: A, An, The and There Is", [["Kahoot", "vocabulary game"], ["Memory Room", "partner game"], ["Two mini-lessons", "one for each level"], ["The first part of my placard", "writing"]]),
  C.agenda([["Hand in", "Your worksheet and your card."], ["Block E", "Next class: Tuesday, January 12."], ["Block A", "Next class: Wednesday, January 13."], ["Bring", "Your duotang."]])],
 texts: {},
 sheets: [{ lvl: "ELL 1", suffix: "1A", label: "ELL 1" }, { lvl: "ELL 2", suffix: "2A", label: "ELL 2" }],
 worksheet: { parts: [
  L1(C.lines("A", "Make the question", "Finish each question with Do, What, Where, When or Who.", ["…… do you eat for lunch?", "What"], [["…… do you eat lunch?  (In the hallway.)", "Where"], ["…… you take your shoes off at home?", "Do"], ["…… cooks dinner in\nyour family?", "Who"], ["…… do you go to bed?  (At eleven.)", "When"], ["…… do people say when they meet?", "What"]], "Look at the answer. Is it a place, a time, a person or a thing?")),
  intv(L1), card(L1), L1(C.open("D", "Tell it back", "Write two sentences about your partner’s custom. Use he, she or they.", 4, ["What people do there", "One more sentence with He, She or They"], "Use your notes from Part B.")), chk(L1),
  L2(C.lines("A", "Ask a follow-up question", "Read each answer. Write one more question that starts with Why or How.", ["“In my country, we take our shoes off at the door.”", "Why do people take their shoes off?"], [{ text: "“At my old school, students cleaned the classroom.”", reveal: "How long did it take every day?" }, { text: "“On my birthday, I eat a special soup.”", reveal: "Why is the soup special?" }, { text: "“Here, I take two buses to school.”", reveal: "How long does the trip take?" }], "Ask about something in the answer.")),
  intv(L2), card(L2), L2(C.open("D", "Tell it back", "Write three sentences about your partner’s custom. Use but, however or while.", 6, ["There and here in one sentence", "One thing your partner likes or misses", "One linking word: but, however or while"], "Use your notes from Part B.")), chk(L2) ] }
};
