// ELL3 U4 L02 (Class 2) — What a Thesis Is. Outline approved by Sean Dec 22 2026 at 80 min; REFITTED TO 66 because Wed Jan 6 (G) and Thu Jan 7 (C) are short blocks.
// THE WORKSHEET WAS PRINTED Dec 18 2026: printed/ELL3_U04_L02.pdf (Sean confirmed Dec 22 he changed nothing). Do not reword a Part without reprinting.
// The printed Part F (exit ticket) is answered on the phone check-out.
// CURRICULUM: RSS ELL3 writing outcomes W7 thesis statement in the introduction, W5 sentences with because.
// Build: ALLOW_WARN=1 bash build_printed.sh lessons/ELL3_U04_L02.js v1
const vocab = [["thesis", "one sentence that answers your question"], ["topic", "what a text is about: no full sentence"], ["announcement", "words that say what you will do"], ["evidence", "facts that show something is true"],
  ["convince", "to make someone believe you"], ["shift", "to move or change a little"], ["exact", "correct and clear, not general"], ["support", "to help show that an idea is right"]];
module.exports = {
 course: "ELL3", printed: "printed/ELL3_U04_L02.pdf",
 meta: { unit: 4, unitTitle: "The Why Files", lesson: 2, title: "What a Thesis Is", subtitle: "One sentence that you can prove.", month: "January" },
 banner: { obj: "Write a thesis for your “why” question and test it.", std: "W7 thesis statement in the introduction  ·  W5 sentences with because", lit: ["COM", "TH"] },
 plan: {
  intent: { goal: "Every student leaves with a thesis they can prove, because the whole essay is built on it.",
   keySteps: ["Everyone can tell a thesis from a topic, a fact and an announcement.", "Everyone writes a first and a second try.", "Everyone reads a fact card."],
   endState: "Every student has a tested thesis with my stamp, and the numbers of facts that could support it. On my desk: all Class 2 worksheets. Fact cards back in the box." },
  objective: "Students sort theses from topics, facts and announcements, repair weak ones, then write and test the thesis for their own question.",
  outcomes: "W7 · W5",
  schwerpunkt: "every student writes ONE sentence that answers their question with because. Won in Part C, the second try.",
  schwerStep: 5,
  prep: [["fact cards", "print two of each and set them out by number; no cutting. Add cards for students who wrote their own question", "Wed Jan 6, Block G"],
   ["correction strips", "print and cut them, if you photographed page 2 of the Class 1 sheets", "Wed Jan 6, Block G"]],
  materials: "Deck · Kahoot open in a second tab · Class 2 worksheet, one each · fact cards · correction strips from Class 1 · question menu sign-up (your copy) · stamp · timer.",
  timing: "66 minutes (Wednesday and Thursday blocks are short)",
  steps: [
   ["6", "Kahoot — today’s words", "Launch before the bell so the game PIN is up. Eight words, 20 seconds each. Phones away, face down, until the check-out. Show the vocabulary slide and lock in thesis, topic and announcement."],
   ["4", "Why Chain corrections", "Hand back the correction strips from the Class 1 paragraph. Students read their first sentence only: does it give the real reason? They fix that one sentence. No strips yet? Read the first sentence from memory to a partner."],
   ["7", "Mini-lesson — what a thesis is", "Hand out the worksheet and read the yellow box. A thesis is not a topic, a fact or an announcement. Then the two tests: would a reader need convincing, and could evidence show it is right?"],
   ["6", "Part A — thesis or not?", "Five items; the example is done. Two minutes alone, then reveal one at a time. Ask which test each one fails."],
   ["9", "Part B — fix it", "Read the lunch line example. Students repair the weak ones, using because. Do 1 and 2 with everyone; number 3 is for students who finish. Show the good answers after they have written."],
   ["17", "Part C — my thesis", "★ Schwerpunkt. Hand out fact cards by question number. First try, test it, read the card, second try, fact numbers. Circulate and check ONE thing: does it answer the question with because? Stamp the folder cover."],
   ["10", "Part D — thesis bracket", "Groups of four. Two theses go head to head while the other pair judges with the two tests; then swap. Each group sends one thesis to the board, and the class votes for the winner. Everyone fills in Part D after their own match."],
   ["7", "Check, check-out and agendas", "Part E tick boxes. Leave Part F blank: it is on the phone check-out. Collect worksheets and fact cards."]],
  diff: "Support: use the frame “______ because ______.” and copy the words of the question first. Extension: write a thesis with two reasons, then decide whether it is clearer or weaker.",
  assess: "Formative; stamped, not marked. The second try shows who can answer a question in one sentence. Note any thesis that no fact on the card supports; that student needs a conference in Class 3.",
  homework: "None. A student with no stamp finishes the thesis at the start of Class 3.",
  watch: "Announcements (“I will explain why…”). A thesis that repeats the question without because. Theses copied from the card’s first fact. In the bracket, votes for the friend instead of the test: ask which test decided it. If time runs short, skip the class vote, not Part C." },
 shape: [["Kahoot", "vocabulary game"], ["Why Chain corrections", "one quick fix"], ["What a thesis is", "mini-lesson"], ["Thesis or not?", "quick sort"], ["Fix it", "worksheet"],
   ["My thesis", "independent writing"], ["Thesis bracket", "class game"], ["Check-out", "on your phone"]],
 sequence: [
  { type: "rows", label: "Kahoot", tag: "Vocabulary", head: "Kahoot: today’s words", icon: "icon-pen.png", rows: [
    ["1", "Phones out. Join with the game PIN."], ["2", "Use your real first name."], ["3", "Eight words. Twenty seconds each."], ["4", "When it ends: phones away, face down."]] },
  { type: "vocab", label: "Key vocabulary", head: "Key vocabulary", words: vocab },
  { type: "title", label: "Today’s lesson" },
  { type: "goals", label: "Today’s goals", items: ["Tell a thesis from a topic, a fact and an announcement.", "Write a thesis for your “why” question.", "Test it twice."] },
  { type: "rows", label: "Why Chain corrections", tag: "Your Class 1 paragraph", head: "Fix one sentence", icon: "icon-pen.png", rows: [
    ["Read", "Only your first sentence."], ["Ask", "Does it give the real reason?"], ["Fix", "Write that one sentence again."]] },
  { type: "handout", label: "Your worksheet", note: "Name on every page. Start with the yellow box.", foot: "Leave Part F blank. You will answer it on your phone at the end." },
  { type: "rows", label: "What a thesis is", tag: "Mini-lesson", head: "Same subject, four sentences", rows: [
    ["Topic", "The lunch line."], ["Fact", "Lunch is 45 minutes long today."], ["Announcement", "I will talk about the lunch line."], ["Thesis", "The lunch line is slow because everyone arrives at the same time."]] },
  { type: "rows", label: "Two tests", tag: "Mini-lesson", head: "Two tests for a thesis", icon: "icon-read.png", rows: [
    ["Test 1", "Would a reader need convincing?"], ["Test 2", "Could evidence show that it is right?"], ["Pass?", "It must pass BOTH."]] },
  { type: "walk", part: "A" }, { type: "reveals", part: "A" },
  { type: "walk", part: "B" },
  { type: "rows", label: "Example: fix it", tag: "Part B · example", head: "From weak to strong", rows: [
    ["Weak", "This essay is about the lunch line."], ["Problem", "It is an announcement. It does not say why."], ["Thesis", "The lunch line is slow because everyone arrives at the same time."]] }, { type: "reveals", part: "B", good: true },
  { type: "walk", part: "C", note: "Show me before you leave." },
  { type: "rows", label: "Example: first and second try", tag: "Part C · example", head: "Make it clearer", rows: [
    ["Question", "Why is the lunch line so slow?"], ["First try", "The lunch line is slow because of students."], ["Test it", "It is too general. What do the students do?"], ["Second try", "The lunch line is slow because everyone arrives at the same time."]] },
  { type: "rows", label: "Your fact card", tag: "Part C · number 5", head: "How to use your fact card", icon: "icon-read.png", rows: [
    ["Read", "All the facts, once."], ["Ask", "Does this fact show my thesis is right?"], ["Write", "Only the numbers. Not every fact will help."]] },
  { type: "rows", label: "Thesis bracket: how it works", tag: "Part D · class game", head: "Thesis bracket", icon: "icon-friends.png", rows: [
    ["Groups of 4", "Two compete. Two judge. Then swap."], ["Judges", "Use the two tests, not the topic."], ["Final", "One thesis from each group goes on the board. We vote."]] },
  { type: "speaking", label: "Thesis bracket", head: "Head to head", icon: "icon-friends.png", big: "Read. Judge. Swap.", englishOnly: true,
    prompt: "Read both theses aloud. Judges choose one.",
    frames: ["I choose this thesis because ______.", "It passes test ___ because ______.", "The other one does not say why ______."] },
  { type: "walk", part: "D" },
  { type: "walk", part: "E" },
  { type: "checkout", label: "Check-out", canDo: "I can write a thesis that answers my question.",
    question: "What is the difference between a topic and a thesis?",
    answer: "A topic only names the subject. A thesis is a full sentence that answers the question and can be proved.",
    accept: ["a topic is not a sentence", "a thesis is a full sentence", "a thesis answers the question", "a thesis gives the reason", "a thesis can be proved", "a topic is just what it is about"],
    activities: ["Kahoot", "Why Chain corrections", "Thesis or not?", "Fix it", "My thesis", "Thesis bracket"] },
  { type: "nextshape", label: "Next class", head: "Next class: The Model", noCountdown: true, items: [
    ["Kahoot", "vocabulary game"], ["Why You Can’t Stop Scrolling", "reading"], ["Map the essay", "worksheet"], ["My evidence notes", "fact cards"]] },
  { type: "rows", label: "Agendas", tag: "Before you go", head: "Take out your agenda", icon: "icon-calendar.png", rows: [
    ["Hand in", "Your worksheet and your fact card."], ["Block G", "Next class: Friday, January 8."], ["Block C", "Next class: Monday, January 11."], ["Bring", "Your duotang."]] }],
 texts: {},
 worksheet: {
  objective: "Tell a thesis from a topic, a fact and an announcement. Write a thesis for your own “why” question and test it.", outcomes: "W7 · W5",
  parts: [
   { id: "A", title: "Thesis or not?", kind: "lines", instr: "Label each one: thesis, topic, fact or announcement.",
     example: { text: "“In this essay I will talk about buses.”", ans: "announcement" },
     items: [{ text: "“Sleep and teenagers.”", ans: "topic" }, { text: "“Teenagers fall asleep later than children because their body clocks shift as they grow.”", ans: "thesis" },
       { text: "“Richmond is a city in British Columbia.”", ans: "fact" }, { text: "“I am going to explain why leaves change colour.”", ans: "announcement" },
       { text: "“Leaves change colour in fall because their green colour breaks down and other colours show.”", ans: "thesis" }], how: "Ask: is it a full sentence? Does it say why?" },
   { id: "B", title: "Fix it", kind: "lines", instr: "Turn each weak sentence into a thesis that passes both tests. Use because.",
     example: { text: "“This essay is about the lunch line.”", ans: "The lunch line is slow because everyone arrives at the same time." },
     items: [{ text: "Weak: “Phones and sleep.”", reveal: "Phones make it hard to sleep because one more video always feels short." },
       { text: "Weak: “I will explain why students are tired on Mondays.”", reveal: "Students are tired on Mondays because they stay up late all weekend." },
       { text: "Weak: “Many students take the bus.”", reveal: "Many students take the bus because their parents leave for work early." }], how: "Say what happens, then because, then the reason. Your own ideas are fine." },
   { id: "C", title: "My thesis", kind: "open", items: [{ text: "My “why” question" }, { text: "My thesis, first try" }, { text: "Test it: tick the four boxes" }, { text: "My thesis, second try" }, { text: "Fact numbers that could support it" }],
     instr: "This is your checkpoint for today. Show Mr. Reid before you leave.", how: "Start with the words of your question. Then add because." },
   { id: "D", title: "Thesis bracket", kind: "open", items: [{ text: "My thesis went against the thesis of…" }, { text: "Which thesis won, and which test decided it?" }],
     instr: "Two theses go head to head. The class votes using the two tests.", how: "Fill this in after your own match." },
   { id: "E", title: "Check your work", kind: "check", instr: "Tick each box when it is true.",
     checks: ["I labelled every item in Part A.", "My Part B sentences use because.", "My thesis is one sentence.", "My thesis passed both tests.", "I wrote a second, better try.", "Mr. Reid has seen my thesis."],
     how: "Fix anything you cannot tick. Leave Part F blank: you will answer it on your phone." }] }
};
