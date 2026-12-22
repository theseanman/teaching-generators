// ELL3 U4 L01 (Class 1) — Say It First. Unit 4 "The Why Files" (expository). Timing approved by Sean Dec 21 2026.
// THE WORKSHEET WAS PRINTED Dec 18 2026: printed/ELL3_U04_L01.pdf. The Parts repeat its wording; do not reword without reprinting.
// The printed Part G (exit ticket) is answered on the phone check-out (Sean, Dec 21: "let's give it a try").
// Question menu = the printed sign-up sheet v2 (Dec 18), same order as the fact cards.
// CURRICULUM: RSS ELL3 writing outcomes W8 recognize essay styles, W7 thesis statement, W5 because-sentences.
// Build: ALLOW_WARN=1 bash build_printed.sh lessons/ELL3_U04_L01.js v1
const vocab = [["explanation", "words that tell why or how"], ["reason", "why something happens"], ["point", "the main idea you want to say"],
  ["chain", "things joined one after another"], ["surprising", "not what you expected"], ["fact", "something you can prove is true"],
  ["lie", "something that is not true"], ["dense", "heavy for its size"]];
const CHAIN = "I slept until noon almost every day of the break because my cousin lives in Seoul. He is awake when it is night here, so we played games together until 3:00 in the morning. That is why I was never up before lunch.";
const ICE = "Ice floats because it is less dense than liquid water. When water freezes, its molecules lock into an open pattern that takes up more space. The same amount of water becomes about nine percent bigger when it turns into ice. Because the ice is lighter for its size than the water around it, it rises to the top. This is why a lake freezes from the top down.";
const EVERYDAY = ["Why does everything cost $9.99?", "Why is the candy at the checkout?", "Why is movie popcorn so expensive?", "Why does your voice sound strange on a recording?",
  "Why do video games reward you for logging in every day?", "Why do we forget what we study the night before a test?", "Why do we get nervous before speaking in front of people?",
  "Why does a phone battery die faster in the cold?", "Why do so many sales end “today only”?", "Why does spicy food feel hot?", "Why do some sneakers sell out in minutes?", "Why is it so hard to wake up on Monday morning?"];
const SCIENCE = ["Why does Vancouver get so much rain?", "Why do earthquakes happen in British Columbia?", "Why do salmon return to the river where they were born?", "Why do we see lightning before we hear thunder?",
  "Why do onions make us cry?", "Why does popcorn pop?", "Why do we get goosebumps?", "Why do steel ships float?", "Why does metal feel colder than wood?", "Why do volcanoes erupt?", "Why is the sky blue?", "Why do apples turn brown after you cut them?"];
module.exports = {
 course: "ELL3", printed: "printed/ELL3_U04_L01.pdf",
 meta: { unit: 4, unitTitle: "The Why Files", lesson: 1, title: "Say It First", subtitle: "A story saves the point. An explanation starts with it.", month: "January" },
 banner: { obj: "Start an explanation with its point, and choose your “why” question.",
   std: "W8 recognize essay styles  ·  W7 thesis statement  ·  W5 sentences with because", lit: ["COM", "TH"] },
 plan: {
  intent: { goal: "Students put the point first in an explanation, because every thesis in this unit starts there.",
   keySteps: ["Everyone writes a Why Chain paragraph that starts with the real reason.", "Everyone finds the point of the ice text.", "Everyone chooses a question."],
   endState: "Every student has a “why” question on the sign-up sheet or on a slip. On my desk: all worksheets, so I can photograph page 2, plus the question slips." },
  objective: "Students turn a surprising true sentence about their break into an explanation, find the point of a short explainer, and choose their unit question.",
  outcomes: "W8 · W7 · W5",
  schwerpunkt: "every student writes a paragraph whose FIRST sentence gives the real reason. Won in Part B, the Why Chain.",
  schwerStep: 2,
  prep: [["question slips", "cut each page into 4", "Mon Jan 4, Block G"]],
  materials: "Deck · Kahoot open in a second tab · Class 1 worksheet and Why Files folder cover, one each · question menu sign-up (your copy) · question slips, cut · timer.",
  timing: "80 minutes",
  steps: [
   ["7", "Kahoot — today’s words", "Launch before the bell so the game PIN is up. Eight words, 20 seconds each. Phones away, face down, until the check-out. Show the vocabulary slide and lock in reason, point and explanation."],
   ["14", "Part A — Two Truths and a Lie", "Hand out the worksheet. Read the example. Five minutes to write three sentences. Then partners read aloud and guess, using the frames. Record the partner’s guess in number 4. English only. Any ordinary moment works."],
   ["16", "Part B — the Why Chain", "★ Schwerpunkt. Take the most surprising TRUE sentence. Ask Why? three times, then write the paragraph. Circulate and check ONE thing: does the first sentence give the real reason, with because?"],
   ["8", "Mini-lesson — the point comes first", "A story saves its point for the end. An explanation says it first, so the reader knows what every fact is for. Point back to their own first sentences."],
   ["8", "Part C — story or explanation?", "Three items; the example is done. S or E. Reveal one at a time and ask which word gave it away."],
   ["10", "Part D — find the point", "Read the ice explainer aloud, then students read it again alone. Two questions. Reveal one at a time."],
   ["10", "Part E — choose a “why” question", "Show both menu slides. No more than two students for each question: write names on the sign-up sheet. A student with their own question fills in a slip. Finish Part E."],
   ["7", "Check, check-out and agendas", "Part F tick boxes. Leave Part G blank: it is on the phone check-out. Collect worksheets and slips. Tonight: photograph the slips so the fact cards can be ready for Class 2."]],
  diff: "Support: say the chain aloud to a partner before writing; use the frame “I ___ because ___.” Extension: add a fourth Why? and decide which link is the real reason.",
  assess: "Formative; nothing goes in the gradebook. Photograph page 2 (the Why Chain paragraph) for correction strips. Watch Part D number 1: students who copy the last sentence still think like storytellers.",
  homework: "None. A student with no question chooses one at the start of Class 2.",
  watch: "Paragraphs that retell the break in order and give the reason last. Becauses that repeat the same idea. Own questions that are medical, political or a matter of opinion: offer a menu question instead." },
 shape: [["Kahoot", "vocabulary game"], ["Two Truths and a Lie", "partner game"], ["The Why Chain", "independent writing"], ["The point comes first", "mini-lesson"],
   ["Story or explanation?", "quick sort"], ["Why does ice float?", "reading"], ["Choose your question", "decision"], ["Check-out", "on your phone"]],
 sequence: [
  { type: "rows", label: "Kahoot", tag: "Vocabulary", head: "Kahoot: today’s words", icon: "icon-pen.png", rows: [
    ["1", "Phones out. Join with the game PIN."], ["2", "Use your real first name."], ["3", "Eight words. Twenty seconds each."], ["4", "When it ends: phones away, face down."]] },
  { type: "vocab", label: "Key vocabulary", head: "Key vocabulary", words: vocab },
  { type: "title", label: "Today’s lesson" },
  { type: "goals", label: "Today’s goals", items: ["Explain something surprising about your break.", "Put the point first.", "Choose your “why” question."] },
  { type: "handout", label: "Your worksheet", note: "Name on every page. Start with Part A.", foot: "Leave Part G blank. You will answer it on your phone at the end." },
  { type: "walk", part: "A" },
  { type: "rows", label: "Example: Two Truths and a Lie", tag: "Part A · example", head: "Which one is the lie?", rows: [
    ["1", "I slept until noon almost every day."], ["2", "I learned to make dumplings."], ["3", "I went skiing at Whistler."], ["Lie", "Number 3."]] },
  { type: "speaking", label: "Guess the lie", head: "Guess the lie", icon: "icon-friends.png", big: "Read. Guess. Swap.", englishOnly: true,
    prompt: "Read your three sentences aloud. Your partner guesses.",
    frames: ["I think number ___ is the lie because ______.", "You are right. / No, that one is true."] },
  { type: "walk", part: "B" },
  { type: "rows", label: "Example: the chain", tag: "Part B · example", head: "Ask “Why?” three times", rows: [
    ["True", "I slept until noon almost every day."], ["Why?", "Because I was awake until 3:00 in the morning."],
    ["Why?", "Because I was playing games with my cousin."], ["Why?", "Because he lives in Seoul, so he is awake when it is night here."]] },
  { type: "prose", text: "chain", label: "Example: the paragraph" },
  { type: "rows", label: "The point comes first", tag: "Mini-lesson", head: "Where does the point go?", rows: [
    ["Story", "The point comes at the end."], ["Explanation", "The point comes FIRST."],
    ["Why?", "Then the reader knows what each fact is for."], ["Look back", "Does your first sentence give the real reason?"]] },
  { type: "walk", part: "C" }, { type: "reveals", part: "C" },
  { type: "prose", one: true, text: "ice", label: "Why does ice float?" },
  { type: "walk", part: "D" }, { type: "reveals", part: "D" },
  { type: "menu", label: "Question menu: everyday", tag: "Question menu · everyday", head: "Everyday questions", items: EVERYDAY },
  { type: "menu", label: "Question menu: science", tag: "Question menu · science", head: "Science questions", from: 13, items: SCIENCE },
  { type: "rows", label: "How to choose", tag: "Part E", head: "Choose your “why” question", icon: "icon-pen.png", rows: [
    ["Choose", "One you really want to answer."], ["Sign up", "Two students for each question."], ["Your own?", "Write it on a slip. Facts must answer it."]] },
  { type: "walk", part: "E" },
  { type: "walk", part: "F" },
  { type: "checkout", label: "Check-out", canDo: "I can put the point first when I explain.",
    question: "In an explanation, where does the point go, and why?",
    answer: "The point goes first (at the beginning), so the reader knows what the facts are for.",
    accept: ["first", "at the beginning", "at the start", "first sentence", "so the reader knows the main idea", "so the reader knows what the facts prove"],
    activities: ["Kahoot", "Two Truths and a Lie", "The Why Chain", "Story or explanation?", "Why does ice float?", "Choosing a question"] },
  { type: "nextshape", label: "Next class", head: "Next class: What a Thesis Is", noCountdown: true, items: [
    ["Kahoot", "vocabulary game"], ["What a thesis is", "mini-lesson"], ["Your fact card", "reading"], ["Thesis bracket", "class game"]] },
  { type: "rows", label: "Agendas", tag: "Before you go", head: "Take out your agenda", icon: "icon-calendar.png", rows: [
    ["Hand in", "Your worksheet and your slip."], ["Block G", "Next class: Wednesday, January 6."], ["Block C", "Next class: Thursday, January 7."], ["Bring", "Your duotang."]] }],
 texts: { chain: { lvl: "Part B example", title: "Example: the paragraph", body: CHAIN }, ice: { lvl: "Explainer", title: "Why Does Ice Float?", body: ICE } },
 worksheet: {
  objective: "Build a why chain, find the point of an explanation, and choose your question.", outcomes: "W8 · W7 · W5",
  parts: [
   { id: "A", title: "Two Truths and a Lie", kind: "open", items: [{ text: "One sentence about your break" }, { text: "Another sentence" }, { text: "Another sentence" }, { text: "Which one did your partner choose, and why?" }],
     instr: "Write three sentences about your break. Two are true and one is a lie. Make the lie hard to find.", how: "Keep all three ordinary, so the lie can hide. Then read them to a partner." },
   { id: "B", title: "The Why Chain", kind: "open", items: [{ text: "My true sentence" }, { text: "Why? Because …" }, { text: "Why? Because …" }, { text: "Why? Because …" }, { text: "My paragraph" }],
     instr: "Choose your most surprising TRUE sentence. Ask “Why?” three times. Then write it as a paragraph.", how: "Start the paragraph with the real reason. Use because." },
   { id: "C", title: "Story or explanation?", kind: "lines", instr: "Write S for a story (what happened). Write E for an explanation (why or how).",
     example: { text: "“Last winter my bus was late, so I ran the whole way to school.”", ans: "S" },
     items: [{ text: "“Bread rises because yeast makes gas inside the dough.”", ans: "E" }, { text: "“We missed the ferry, and my father laughed for an hour.”", ans: "S" },
       { text: "“The sky is dark at night because our side of Earth faces away from the sun.”", ans: "E" }], how: "Ask: does it tell what happened, or why?" },
   { id: "D", title: "Find the point", kind: "lines", instr: "Read the explanation twice. Then answer in full sentences.",
     example: { text: "What question does this explanation answer?", ans: "It answers the question “Why does ice float?”" },
     items: [{ text: "Copy the sentence that states the point.", ans: "“Ice floats because it is less dense than liquid water.”" },
       { text: "Where is the point: at the beginning, in the middle or at the end?", ans: "The point is at the beginning." }], how: "Look for the one sentence that answers the title." },
   { id: "E", title: "My “why” question", kind: "open", items: [{ text: "My question" }, { text: "What I think the answer is now" }, { text: "Who would want to know the answer?" }],
     instr: "Choose a question from the menu, or write your own on a question slip.", how: "Write what you think now, before you read any facts. A wrong guess is fine." },
   { id: "F", title: "Check your work", kind: "check", instr: "Tick each box when it is true.",
     checks: ["My why chain has three becauses.", "My paragraph starts with the real reason.", "I copied the point of the ice explanation.", "I labelled every item in Part C.", "I have one clear “why” question.", "I wrote what I think the answer is."],
     how: "Fix anything you cannot tick. Leave Part G blank: you will answer it on your phone." }] }
};
