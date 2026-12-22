// ELL12 U4 L01 (Class 1) — Here and There. Unit 4 "Between Two Cultures Museum". Timing approved by Sean Dec 21 2026.
// THE WORKSHEETS WERE PRINTED Dec 18 2026: printed/ELL12_U04_L01_1A.pdf and _2A.pdf. Do not reword a Part without reprinting.
// ELL 1's printed Part G (exit ticket) is answered on the phone check-out by BOTH levels (Sean, Dec 21: "let's give it a try").
// Topic board = the printed sign-up sheet, same numbers as the In Canada cards.
// CURRICULUM: RSS writing outcomes ELL 1 W3 W4 W5; ELL 2 W2 W4 W7.
// Build: ALLOW_WARN=1 bash build_printed.sh lessons/ELL12_U04_L01.js v1
const T1 = ["My name is Minjun. I am fifteen. I come from Seoul.",
  "In Seoul, my school made lunch for everyone. We ate rice, soup and vegetables on a metal tray. We ate in the cafeteria with our class.",
  "Here, I bring lunch from home. I eat a sandwich in the hallway with two friends. Lunch is short, so I eat quickly.",
  "I miss the hot soup because it was warm in winter. But here I can choose my food. I like both lunches."];
const T2 = ["My name is Minjun, and I moved from Seoul to Richmond last year. Many things are different here, but the biggest surprise was lunch.",
  "At my school in Seoul, the school cooked a hot lunch for every student. We lined up with metal trays and got rice, soup and several side dishes. Everyone ate the same food, and we ate together in the cafeteria with our class.",
  "In Richmond, however, most students bring their own lunch from home or buy something small. My friends eat sandwiches, noodles or leftovers, while I usually bring rice in a container. We eat in the hallway or outside, and nobody tells us where to sit.",
  "I miss the hot soup in winter because it warmed me up before afternoon classes. However, I like choosing my own food here. Lunch is different in the two places, but both feel like home to me now."];
const B1 = "During the break, I ate noodles at home. In Seoul, I would eat rice cake soup with my grandparents. Here, I stayed inside. There, I would visit my cousins.";
const B2 = "During the break, I stayed home and ate noodles with my brother. In Seoul, however, I would visit my grandparents and eat rice cake soup. Here the streets were quiet, while there the markets would be full of people. I liked the quiet, but I missed the noise.";
const vocab = [["custom", "what people in a place usually do"], ["different", "not the same"], ["cafeteria", "the room where students eat"], ["tray", "you carry food on it"],
  ["leftovers", "food from an earlier meal"], ["surprise", "something you did not expect"], ["museum", "a place that shows special things"], ["exhibit", "one thing a museum shows"]];
const both = "ELL 1 and ELL 2";
module.exports = {
 course: "ELL12", printed: { "ELL 1": "printed/ELL12_U04_L01_1A.pdf", "ELL 2": "printed/ELL12_U04_L01_2A.pdf" },
 meta: { unit: 4, unitTitle: "Between Two Cultures Museum", lesson: 1, title: "Here and There", subtitle: "The same thing can be different in two places.", month: "January" },
 banner: { obj: "Write about two places and choose your museum topic.",
   std: "ELL 1: W4 a basic paragraph · W3 because · W5 end marks  •  ELL 2: W2 connecting ideas · W4 transitions · W7 punctuation", lit: ["COM", "TH", "PS"] },
 plan: {
  intent: { goal: "Students compare here and there in writing, because every museum exhibit is one comparison.",
   keySteps: ["Everyone writes about the break in two places.", "Everyone reads Minjun’s lunch text.", "Everyone chooses a topic and a “there” place."],
   endState: "Every student has a topic, with a name on the topic board, and a “there” place. On my desk: all worksheets, so I can photograph page 2." },
  objective: "Students write about one thing in two places, read about lunch in Seoul and Richmond, and choose the custom for their museum exhibit.",
  outcomes: "ELL 1: W4 · W3 · W5. ELL 2: W2 · W4 · W7.",
  schwerpunkt: "every student writes sentences that hold BOTH places: here and there. Won in Part B, One thing, two places.",
  schwerStep: 2,
  prep: [],
  materials: "Deck · Kahoot open in a second tab · Class 1 worksheets, ELL 1 and ELL 2 · museum folder covers · topic board sign-up (your copy) · timer.",
  timing: "80 minutes",
  steps: [
   ["7", "Kahoot — today’s words", "Launch before the bell so the game PIN is up. Eight words, 20 seconds each, both levels together. Phones away, face down, until the check-out. Show the vocabulary slide."],
   ["12", "Part A — Find Someone Who", "Hand out the worksheets: ask each level to raise their hands. Teach the question first: slept becomes “Did you sleep?” Students walk and collect a different name for each box. English only. Stop at 10 minutes; full boards are not needed."],
   ["16", "Part B — One Thing, Two Places", "★ Schwerpunkt. ELL 1 writes four sentences; ELL 2 writes five to seven with but, however or while. Read each example aloud. Circulate and check ONE thing: are both places in the writing? “There” can be another city or another school."],
   ["15", "Class text — lunch in two places", "Read the ELL 1 text aloud, then the ELL 2 text. Show them side by side. Each student reads their own again. Ask: what does Minjun miss, and what does he like?"],
   ["12", "Parts C and D — questions and sentences", "Part C: reveal answers one at a time, ELL 1 then ELL 2. Part D: students write about their own lives; show one good answer for each level."],
   ["10", "Part E — choose a museum topic", "Show the two topic board slides. Two students for each topic. Write names on the sign-up sheet. Students fill in topic, “there” place and one difference."],
   ["8", "Check, check-out and agendas", "Part F tick boxes. ELL 1 leaves Part G blank: it is on the phone check-out for both levels. Collect all worksheets."]],
  diff: "Support: ELL 1 students can start each sentence with Here, or In ___. Partners may talk in a first language while planning Part B. Extension: ELL 2 early finishers add a sentence with although.",
  assess: "Formative; nothing goes in the gradebook. Photograph page 2 (Part B) for correction strips. Watch for papers with only one place.",
  homework: "None. A student with no topic chooses one at the start of Class 2.",
  watch: "“Did you slept?” in Part A. Writing about only one place. Students who have always lived here: “there” can be another school or another city. Nobody has to explain why their family moved." },
 shape: [["Kahoot", "vocabulary game"], ["Find Someone Who", "walking game"], ["One Thing, Two Places", "independent writing"], ["Lunch in two places", "reading"],
   ["Questions and sentences", "worksheet"], ["Choose your topic", "decision"], ["Check-out", "on your phone"]],
 sequence: [
  { type: "rows", label: "Kahoot", tag: "Vocabulary", head: "Kahoot: today’s words", icon: "icon-pen.png", rows: [
    ["1", "Phones out. Join with the game PIN."], ["2", "Use your real first name."], ["3", "Eight words. Twenty seconds each."], ["4", "When it ends: phones away, face down."]] },
  { type: "vocab", label: "Key vocabulary", head: "Key vocabulary", words: vocab },
  { type: "title", label: "Today’s lesson" },
  { type: "goals", label: "Today’s goals", items: ["Ask classmates about their break.", "Write about one thing in two places.", "Choose your museum topic."] },
  { type: "handout", label: "Hand out the worksheet", note: "ELL 1 and ELL 2 sheets. Name on every page.",
    items: [["A", "Find someone who…"], ["B", "One thing, two places"], ["C", "Understand the text"], ["D", "Here and there sentences"], ["E", "My exhibit topic"], ["F", "Check your work"]],
    foot: "ELL 1: leave Part G blank. You will answer it on your phone at the end." },
  { type: "walk", part: "A" },
  { type: "rows", label: "Make the question", tag: "Part A · make the question", head: "Did you + verb?", rows: [
    ["slept", "Did you sleep past noon?"], ["ate", "Did you eat the same food for three days?"], ["spoke", "Did you speak two languages in one day?"], ["went", "Did you go shopping?"]] },
  { type: "speaking", label: "Find Someone Who", head: "Find Someone Who", icon: "icon-friends.png", big: "Stand up. Walk. Ask.", englishOnly: true,
    prompt: "Write a different name in each box.",
    frames: ["Did you ______ during the break?", "Yes, I did. / No, I didn’t.", "How do you spell your name?"] },
  { type: "walk", part: "1A-B" }, { type: "prose", text: "b1", label: "Example (ELL 1)" },
  { type: "walk", part: "2A-B" }, { type: "prose", text: "b2", label: "Example (ELL 2)" },
  { type: "prose", one: true, text: "t1", label: "Class text (ELL 1)" }, { type: "prose", text: "t2", label: "Class text (ELL 2)" },
  { type: "text2", a: "t1", b: "t2", label: "Class text: side by side", tag: "Class text · both levels", head: "Lunch in two places" },
  { type: "walk", part: "1A-C", withExample: true }, { type: "reveals", part: "1A-C" },
  { type: "walk", part: "2A-C", withExample: true }, { type: "reveals", part: "2A-C" },
  { type: "walk", part: "1A-D", withExample: true }, { type: "reveals", part: "1A-D", good: true },
  { type: "walk", part: "2A-D", withExample: true }, { type: "reveals", part: "2A-D", good: true },
  { type: "menu", label: "Topic board: school and home", tag: "Topic board · 1 to 17", head: "School and home", items: ["School lunch", "What you call your teacher", "Getting to school", "Homework", "The school day", "Uniforms and clothes", "Who cleans the classroom", "Tests and report cards", "Clubs and sports", "Changing rooms", "Shoes in the house", "Dinner time", "Breakfast", "Chores", "Weekends", "Bedtime and sleep", "Pets"] },
  { type: "menu", label: "Topic board: town and people", tag: "Topic board · 18 to 30", head: "Town and people", from: 18, items: ["Convenience stores", "Buses and trains", "Shopping and paying", "Restaurants", "Street food and snacks", "Parks", "Weather and clothes", "Greetings", "Birthdays", "After school", "Giving gifts", "Visiting someone’s home", "New Year"] },
  { type: "walk", part: "E" },
  { type: "walk", part: "1A-F" }, { type: "walk", part: "2A-F" },
  { type: "checkout", label: "Check-out", canDo: "I can write about one thing in two places.",
    question: "What is one thing that is different here and in another place you know?",
    answer: "Any one real difference that names both places, for example: In Seoul the school cooks lunch, but here students bring lunch from home.",
    accept: ["any custom compared in two places", "lunch", "school", "shoes", "greetings", "weather"],
    activities: ["Kahoot", "Find Someone Who", "One Thing, Two Places", "Lunch in two places", "Questions and sentences", "Choosing a topic"] },
  { type: "nextshape", label: "Next class", head: "Next class: Who and How Many", noCountdown: true, items: [
    ["Kahoot", "vocabulary game"], ["Who and how many", "mini-lesson"], ["Your claim or thesis", "independent writing"], ["Check-out", "on your phone"]] },
  { type: "rows", label: "Agendas", tag: "Before you go", head: "Take out your agenda", icon: "icon-calendar.png", rows: [
    ["Hand in", "Your Class 1 worksheet."], ["Block E", "Next class: Wednesday, January 6."], ["Block A", "Next class: Thursday, January 7."], ["Bring", "Your duotang."]] }],
 texts: { b1: { lvl: "ELL 1", title: "One thing, two places (example)", body: B1 }, b2: { lvl: "ELL 2", title: "One thing, two places (example)", body: B2 },
  t1: { lvl: "ELL 1", title: "My Lunch", body: T1.join(" "), paras: T1 }, t2: { lvl: "ELL 2", title: "Lunch Here, Lunch There", body: T2.join(" "), paras: T2 } },
 sheets: [{ lvl: "ELL 1", suffix: "1A", label: "ELL 1" }, { lvl: "ELL 2", suffix: "2A", label: "ELL 2" }],
 worksheet: { parts: [
  { key: "A", lvl: both, id: "A", title: "Find someone who…", kind: "open", items: [{ text: "Walk around the room." }, { text: "Ask a question from a box." }, { text: "If the answer is yes, write the name." }, { text: "Use a different name in each box." }],
    instr: "Ask “Did you … during the break?” Write a different name in each box.", how: "Change the verb to make the question. English only, please." },
  { key: "1A-B", lvl: "ELL 1", id: "B", title: "One thing, two places", kind: "open", items: [{ text: "During the break, I ______." }, { text: "In ______, I would ______." }, { text: "Here, I ______." }, { text: "There, I would ______." }],
    instr: "Write four sentences. What did you do here? What would you do in another place you know?", how: "Use Here for Richmond. Use There for the other place." },
  { key: "2A-B", lvl: "ELL 2", id: "B", title: "One thing, two places", kind: "open", items: [{ text: "One thing you did during the break here" }, { text: "How it would be different there" }, { text: "Use but, however or while" }, { text: "Which place you liked more, and why" }],
    instr: "Write five to seven sentences about one thing in two places.", how: "Keep to ONE thing. Put both places in your writing." },
  { key: "1A-C", lvl: "ELL 1", id: "C", title: "Understand the text", kind: "lines", instr: "Answer in full sentences.",
    example: { text: "Where does Minjun come from?", ans: "He comes from Seoul." },
    items: [{ text: "Where did Minjun eat lunch in Seoul?", ans: "He ate lunch in the cafeteria with his class." }, { text: "What does he eat here?", ans: "He eats a sandwich." },
      { text: "Why does he miss the hot soup?", ans: "He misses it because it was warm in winter." }], how: "Find the answer in the text first. Start with He." },
  { key: "2A-C", lvl: "ELL 2", id: "C", title: "Understand the text", kind: "lines", instr: "Answer in full sentences.",
    example: { text: "Where does Minjun come from?", ans: "He comes from Seoul." },
    items: [{ text: "Give two differences between lunch in Seoul and lunch in Richmond.", ans: "In Seoul the school cooks lunch and the class eats together, while in Richmond students bring lunch and sit anywhere." },
      { text: "What does Minjun miss, and why?", ans: "He misses the hot soup because it warmed him up before afternoon classes." }], how: "Use while or but when you give a difference." },
  { key: "1A-D", lvl: "ELL 1", id: "D", title: "Here and there", kind: "lines", instr: "Finish each pair of sentences about your own life.",
    example: { text: "", ans: "In Seoul, students eat in the cafeteria. Here, students eat in the hallway." },
    items: [{ text: "Lunch", reveal: "In Manila, I ate rice at lunch. Here, I eat a sandwich." }, { text: "Getting to school", reveal: "In Manila, I walked to school. Here, I take the bus." },
      { text: "Weekends", reveal: "In Manila, I played with my cousins. Here, I play games online." }], how: "Write one sentence with In. Write one sentence with Here." },
  { key: "2A-D", lvl: "ELL 2", id: "D", title: "Here and there", kind: "lines", instr: "Write one sentence for each topic. Compare two places. Use the word in brackets.",
    example: { text: "Lunch (while)", ans: "In Seoul the school cooks lunch, while here students bring their own." },
    items: [{ text: "Getting to school (but)", reveal: "In Manila I walked to school, but here I take two buses." },
      { text: "Weekends (however)", reveal: "In Manila I saw my cousins every weekend. However, here I call them on Sundays." }], how: "Put a comma before but. Put a comma after However." },
  { key: "E", lvl: both, id: "E", title: "My exhibit topic", kind: "open", items: [{ text: "My topic" }, { text: "My “there” place" }, { text: "One thing I already know is different" }],
    instr: "Choose a topic from the topic board. This is your checkpoint for today.", how: "“There” can be a country, a city or another school." },
  { key: "1A-F", lvl: "ELL 1", id: "F", title: "Check your work", kind: "check", instr: "Tick each box when it is true.",
    checks: ["I have a name in every box.", "I wrote about my break in two places.", "I answered in full sentences.", "My sentences compare here and there.", "I chose my exhibit topic.", "I chose my “there” place."],
    how: "Fix anything you cannot tick. Leave Part G blank: you will answer it on your phone." },
  { key: "2A-F", lvl: "ELL 2", id: "F", title: "Check your work", kind: "check", instr: "Tick each box when it is true.",
    checks: ["I have a name in every box.", "I wrote about my break in two places.", "I answered in full sentences.", "My sentences compare here and there."], how: "Fix anything you cannot tick." }] }
};
