// ELL12 U4 L02 (Class 2) — Who and How Many. Outline approved by Sean Dec 22 2026 at 80 min; REFITTED TO 66 because Wed Jan 6 (E) and Thu Jan 7 (A) are short blocks.
// THE WORKSHEETS WERE PRINTED Dec 18 2026: printed/ELL12_U04_L02_1A.pdf and _2A.pdf (Sean confirmed Dec 22 he changed nothing). Do not reword a Part without reprinting.
// The printed Part F (exit ticket) differs by level; both questions go on the one phone check-out.
// CURRICULUM: RSS writing outcomes ELL 1 W10 W5; ELL 2 W3 W2. Pronoun Relay follows Sentence Relay, which Sean asked to see more of (Nov 30).
// Build: ALLOW_WARN=1 bash build_printed.sh lessons/ELL12_U04_L02.js v1
const vocab = [["plural", "a word for more than one"], ["pronoun", "a short word for a name: he, she, it"], ["claim", "a sentence that says what you think is true"], ["thesis", "one sentence with your main points"],
  ["compare", "to say how things are the same or different"], ["difference", "a way that two things are not the same"], ["guest", "a person you invite"], ["distance", "how far one place is from another"]];
module.exports = {
 course: "ELL12", printed: { "ELL 1": "printed/ELL12_U04_L02_1A.pdf", "ELL 2": "printed/ELL12_U04_L02_2A.pdf" },
 meta: { unit: 4, unitTitle: "Between Two Cultures Museum", lesson: 2, title: "Who and How Many", subtitle: "Say who. Say how many. Say what is different.", month: "January" },
 banner: { obj: "Write the claim (ELL 1) or thesis (ELL 2) for your museum exhibit.",
   std: "ELL 1: W10 plurals and pronouns · W5 end marks  •  ELL 2: W3 introduction, body, conclusion · W2 connecting ideas", lit: ["COM", "TH"] },
 plan: {
  intent: { goal: "Every student writes the one sentence their exhibit will prove, because the placard grows from it.",
   keySteps: ["ELL 1 writes plurals and pronouns correctly.", "ELL 2 writes a thesis with three differences.", "Everyone gets a stamp for a claim or a thesis."],
   endState: "Every ELL 1 student has a claim that names two places. Every ELL 2 student has a thesis that lists three differences. On my desk: all worksheets." },
  objective: "ELL 1 students practise plurals and pronouns and write a claim. ELL 2 students learn the three-point thesis and write one. Both are for the exhibit topic they chose in Class 1.",
  outcomes: "ELL 1: W10 · W5. ELL 2: W3 · W2.",
  schwerpunkt: "every student writes ONE sentence that names the topic and both places. Won in ELL 1 Part D and ELL 2 Part C.",
  schwerStep: 4,
  prep: [],
  materials: "Deck · Kahoot open in a second tab · Class 2 worksheets, ELL 1 and ELL 2 · topic board sign-up (your copy) · stamp · timer.",
  timing: "66 minutes (Wednesday and Thursday blocks are short)",
  steps: [
   ["6", "Kahoot — today’s words", "Launch before the bell so the game PIN is up. Eight words, 20 seconds each, both levels together. Phones away, face down, until the check-out. Show the vocabulary slide."],
   ["8", "Pronoun Relay", "Partners build a story aloud, one sentence each. Each sentence starts with the next pronoun on the slide. Pair an ELL 1 with an ELL 2 where you can. Two rounds, about three minutes each. English only. Ask one pair to share."],
   ["10", "Two mini-lessons", "Hand out the worksheets. ELL 2 reads the yellow box and starts Part A alone while you teach ELL 1 the plural rules and pronouns (5 min). Then ELL 1 starts Part A while you teach ELL 2 the three-point thesis (5 min)."],
   ["15", "Practice, by level", "ELL 1 does Parts A and B, then C. ELL 2 does Parts A and B. Then reveal answers one at a time, ELL 1 first. ELL 1 students who are not done with C leave it and move to D."],
   ["20", "Exhibit claim or thesis", "★ Schwerpunkt. ELL 1 Part D, ELL 2 Parts C and D. Show each level’s example. Circulate and check ONE thing: does the sentence name the topic and both places? Stamp the folder cover."],
   ["7", "Check, check-out and agendas", "Part E tick boxes. Everyone leaves Part F blank: it is on the phone check-out, with one question for each level. Collect all worksheets."]],
  diff: "Support: ELL 1 students can copy the frame “___ is different in ___ and in ___.” Partners may plan in a first language. Extension: ELL 1 early finishers add a sentence with because; ELL 2 early finishers write the thesis a new way.",
  assess: "Formative; stamped, not marked. If you have the Class 1 page 2 corrections, hand them back while students write. Watch for claims with one place, and theses with three points that are really the same point.",
  homework: "None. A student with no stamp finishes the sentence at the start of Class 3.",
  watch: "“Lunchs” and “countrys.” “They” for one person is correct when a person uses it; accept it. ELL 1 Part C number 1 says six: a class count from an old school is fine. ELL 2 points that are too long: one or two words each. If time runs short, cut the second relay round." },
 shape: [["Kahoot", "vocabulary game"], ["Pronoun Relay", "partner game"], ["Two mini-lessons", "one for each level"], ["Practice", "worksheet"],
   ["My claim or my thesis", "independent writing"], ["Check-out", "on your phone"]],
 sequence: [
  { type: "rows", label: "Kahoot", tag: "Vocabulary", head: "Kahoot: today’s words", icon: "icon-pen.png", rows: [
    ["1", "Phones out. Join with the game PIN."], ["2", "Use your real first name."], ["3", "Eight words. Twenty seconds each."], ["4", "When it ends: phones away, face down."]] },
  { type: "vocab", label: "Key vocabulary", head: "Key vocabulary", words: vocab },
  { type: "title", label: "Today’s lesson" },
  { type: "goals", label: "Today’s goals", items: ["Tell a story with pronouns.", "ELL 1: write plurals and a claim.", "ELL 2: write a three-point thesis."] },
  { type: "speaking", label: "Pronoun Relay", head: "Pronoun Relay", icon: "icon-friends.png", big: "One sentence each.", englishOnly: true,
    prompt: "Build a silly story with a partner. Start each sentence with the next pronoun.",
    frames: ["A: He opened his lunch box.", "B: It was full of socks!", "A: They all laughed."] },
  { type: "rows", label: "Relay: round 1", tag: "Pronoun Relay · round 1", head: "Minjun’s strange first day", englishOnly: true, rows: [
    ["1", "He …"], ["2", "It …"], ["3", "She …"], ["4", "They …"], ["5", "We …"], ["6", "He …"]] },
  { type: "rows", label: "Relay: round 2", tag: "Pronoun Relay · round 2", head: "The worst lunch ever", englishOnly: true, rows: [
    ["1", "We …"], ["2", "They …"], ["3", "It …"], ["4", "He …"], ["5", "She …"], ["6", "They …"]] },
  { type: "handout", label: "Hand out the worksheet", note: "ELL 1: listen first. ELL 2: read the yellow box, then start Part A.",
    items: [["A", "How many?  /  Thesis or not?"], ["B", "Who?  /  Finish the thesis"], ["C", "Both together  /  My thesis"], ["D", "My exhibit claim  /  Order the points"], ["E", "Check your work"]],
    foot: "Leave Part F blank. You will answer it on your phone at the end." },
  { type: "rows", label: "ELL 1: how many?", tag: "ELL 1 · mini-lesson", head: "More than one", rows: [
    ["+ s", "friend → friends, tray → trays"], ["+ es", "lunch → lunches, dish → dishes, class → classes"], ["y → ies", "country → countries"], ["Look", "tray has a vowel before y, so just add s."]] },
  { type: "rows", label: "ELL 1: who?", tag: "ELL 1 · mini-lesson", head: "Use a pronoun", rows: [
    ["he …", "Minjun, my brother"], ["she …", "my mother, my sister"], ["it …", "the soup, one tray"], ["they …", "the students, the sandwiches"], ["we …", "my friends and I"]] },
  { type: "rows", label: "ELL 2: three-point thesis", tag: "ELL 2 · mini-lesson", head: "One sentence, three parts", rows: [
    ["Topic", "School lunch is different"], ["Two places", "in Seoul and Richmond"], ["Three differences", "in three ways: the food, the place and the time."]] },
  { type: "walk", part: "1A-A" }, { type: "walk", part: "1A-B" }, { type: "walk", part: "1A-C", withExample: true },
  { type: "walk", part: "2A-A" }, { type: "walk", part: "2A-B", withExample: true },
  { type: "reveals", part: "1A-A" }, { type: "reveals", part: "1A-B" }, { type: "reveals", part: "1A-C", good: true },
  { type: "reveals", part: "2A-A" }, { type: "reveals", part: "2A-B", good: true },
  { type: "walk", part: "1A-D" },
  { type: "rows", label: "ELL 1: example claim", tag: "ELL 1 · Part D example", head: "Topic + two places", rows: [
    ["Claim", "School lunch is different in Seoul and in Richmond."], ["Different", "The trays and the tables are different."], ["Check", "Capital letter. Period. Two places."]] },
  { type: "walk", part: "2A-C" },
  { type: "rows", label: "ELL 2: example thesis", tag: "ELL 2 · Part C example", head: "Make it clearer", rows: [
    ["First try", "School lunch is different in Seoul and Richmond."], ["Test it", "It names both places. Where are the three differences?"], ["Second try", "School lunch is different in Seoul and Richmond in three ways: the food, the place and the time."]] },
  { type: "walk", part: "2A-D" },
  { type: "walk", part: "1A-E" }, { type: "walk", part: "2A-E" },
  { type: "checkout", label: "Check-out", canDo: "I can write my claim or thesis.",
    question: "ELL 1: Write one sentence about your topic. Use they.  ELL 2: What three things does a three-point thesis tell the reader?",
    answer: "ELL 1: any complete sentence about the topic that uses they for a plural noun or a person. ELL 2: the topic, the two places and the three differences.",
    accept: ["ELL 1: a sentence with they", "ELL 2: topic, places, differences", "ELL 2: my three points", "ELL 2: the three differences I will explain"],
    activities: ["Kahoot", "Pronoun Relay", "Mini-lesson", "Practice", "My claim or thesis"] },
  { type: "nextshape", label: "Next class", head: "Next class: The Outsider Interview", noCountdown: true, items: [
    ["Kahoot", "vocabulary game"], ["Make the question", "mini-lesson"], ["Interview your partner", "speaking"], ["My “In Canada” card", "reading"]] },
  { type: "rows", label: "Agendas", tag: "Before you go", head: "Take out your agenda", icon: "icon-calendar.png", rows: [
    ["Hand in", "Your Class 2 worksheet."], ["Block E", "Next class: Friday, January 8."], ["Block A", "Next class: Monday, January 11."], ["Bring", "Your duotang."]] }],
 texts: {},
 sheets: [{ lvl: "ELL 1", suffix: "1A", label: "ELL 1" }, { lvl: "ELL 2", suffix: "2A", label: "ELL 2" }],
 worksheet: { parts: [
  { key: "1A-A", lvl: "ELL 1", id: "A", title: "How many?", kind: "lines", instr: "Write the plural. Add -s, add -es, or change -y to -ies.",
    example: { text: "one tray → two …", ans: "trays" },
    items: [["one friend → three …", "friends"], ["one lunch → two …", "lunches"], ["one sandwich → four …", "sandwiches"], ["one dish → five …", "dishes"], ["one country → two …", "countries"], ["one class → six …", "classes"]].map(x => ({ text: x[0], ans: x[1] })),
    how: "Look at the last letters of the word first." },
  { key: "1A-B", lvl: "ELL 1", id: "B", title: "Who?", kind: "lines", instr: "Write the sentence again. Change the words in [brackets] to he, she, it, they or we.",
    example: { text: "[Minjun] eats lunch in the hallway.", ans: "He eats lunch in the hallway." },
    items: [["[The students] line up with trays.", "They line up with trays."], ["[The soup] was hot.", "It was hot."], ["[My friends and I] eat outside.", "We eat outside."], ["[My mother] makes rice for me.", "She makes rice for me."], ["[The sandwiches] are in my bag.", "They are in my bag."]].map(x => ({ text: x[0], ans: x[1] })),
    how: "Ask: one or more than one? Am I in the group?" },
  { key: "1A-C", lvl: "ELL 1", id: "C", title: "Both together", kind: "lines", instr: "Finish each sentence with a plural noun. Then write one more sentence that starts with a pronoun.",
    example: { text: "", ans: "In Seoul, students carry metal trays. They get rice and soup." },
    items: [{ text: "At my school, we have six ______ every day.", reveal: "At my school, we have six classes every day. They are short." }, { text: "My friends bring ______ from home.", reveal: "My friends bring sandwiches from home. They eat them in the hallway." },
      { text: "I have lived in two ______.", reveal: "I have lived in two countries. They are very different." }], how: "First a plural noun. Then a new sentence with They, It or We." },
  { key: "1A-D", lvl: "ELL 1", id: "D", title: "My exhibit claim", kind: "open", items: [{ text: "My claim: ___ is different in ___ and in ___." }, { text: "My claim again, as one full sentence" }, { text: "Two things that are different (plural nouns)" }],
    instr: "This is your checkpoint for today. Show Mr. Reid before you leave.", how: "Use the topic and the “there” place you chose in Class 1." },
  { key: "1A-E", lvl: "ELL 1", id: "E", title: "Check your work", kind: "check", instr: "Tick each box when it is true.",
    checks: ["I wrote every plural in Part A.", "I used the right pronoun in Part B.", "My Part C sentences start with a capital.", "My sentences end with a period.", "My claim names two places.", "Mr. Reid has seen my claim."], how: "Fix anything you cannot tick. Leave Part F blank." },
  { key: "2A-A", lvl: "ELL 2", id: "A", title: "Thesis or not?", kind: "lines", instr: "Label each one: thesis, topic or fact.",
    example: { text: "“Birthdays in two countries.”", ans: "topic" },
    items: [["“Richmond is a city in British Columbia.”", "fact"], ["“Birthdays are different in Brazil and Canada in three ways: the food, the songs and the guests.”", "thesis"], ["“Shoes.”", "topic"], ["“Getting to school is different in Manila and Richmond because of the distance, the traffic and the weather.”", "thesis"]].map(x => ({ text: x[0], ans: x[1] })),
    how: "Count the points. A thesis here has three." },
  { key: "2A-B", lvl: "ELL 2", id: "B", title: "Finish the thesis", kind: "lines", instr: "Add two more points to finish each thesis. Use your own ideas.",
    example: { text: "", ans: "Weekends are different in Seoul and Richmond in three ways: the homework, the shopping and the time with family." },
    items: [{ text: "Greetings are different in my home country and in Canada in three ways: the words, …", reveal: "…the words, the bow and the distance between people." }, { text: "The school day is different in my old school and at Richmond Secondary in three ways: the start time, …", reveal: "…the start time, the lunch break and the homework." },
      { text: "Dinner time is different in my family here and there in three ways: the hour, …", reveal: "…the hour, the food and the guests." }], how: "Keep each point to one or two words. Put and before the last one." },
  { key: "2A-C", lvl: "ELL 2", id: "C", title: "My thesis", kind: "open", items: [{ text: "My topic and my two places" }, { text: "Three differences I can explain" }, { text: "My thesis, first try" }, { text: "Test it: tick the four boxes" }, { text: "My thesis, second try" }],
    instr: "This is your checkpoint for today. Show Mr. Reid before you leave.", how: "Use the topic and the “there” place you chose in Class 1." },
  { key: "2A-D", lvl: "ELL 2", id: "D", title: "Order the points", kind: "open", items: [{ text: "Which difference will you explain first, second and third?" }, { text: "Say why in one sentence." }],
    instr: "Which difference will you explain first, second and third? Say why in one sentence.", how: "Try your strongest point last: readers remember the end." },
  { key: "2A-E", lvl: "ELL 2", id: "E", title: "Check your work", kind: "check", instr: "Tick each box when it is true.",
    checks: ["I labelled every item in Part A.", "My Part B points are short.", "My thesis is one sentence.", "My thesis lists three differences.", "I wrote a second, better try.", "Mr. Reid has seen my thesis."], how: "Fix anything you cannot tick. Leave Part F blank." }] }
};
