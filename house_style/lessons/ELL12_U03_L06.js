// ELL12 U3 L06 — Drafting. ALL content here; the renderer holds the design.
// Built Nov 30 2026 to the spec read back Nov 10 and approved Nov 30 ("proceed").
// Sean's choices Nov 30: FORMATIVE READ 2 is done the Lesson 2 way — Mr. Reid CALLS STUDENTS UP ONE AT A TIME while
// the class drafts, and checks ONE thing: every part of the Lesson 5 plan is in the draft. Warm-up game Sentence Relay
// ("that is awesome … more games like this in the future").
// Students write the draft from their Lesson 5 plan (Parts B and C), finished last class and kept in the duotang.
// ELL 1: the eight-sentence story; mini-lesson joins two plan sentences with and / but / so.
// ELL 2: one moment; mini-lesson mixes long and short sentences, a short one where the feeling is strongest.
// The draft is NOT collected — it stays in the duotang for Lesson 7 (revise, edit, good copy). Not evaluated: no rubric.
// The grandfather model from L5 is referenced again, so it is shown in full at both levels and side by side.
// Countdown: "Unit test in two classes" (L6 · L7, then the test).
// Outcomes: ELL 1 W4 · W2; ELL 2 W3 · W4 · W2.
// v2 Nov 30: Sean — "they should know the rubric that their good copy will be assessed on". The Unit 3 good-copy rubric
// (approved Nov 30, Term 2) prints on the back of each sheet; the Check Part becomes its lines in student words; the
// same rubric goes on the Lesson 7 Good Copy sheet. ELL 1: W4 · W3 · W2 · W8. ELL 2: W3 · W4 · W5 · W7.
// The rest of the Term 2 outcomes are carried by the unit test's Part A. More draft lines (Sean: "fill more draft lines in").
const L5 = require("./ELL12_U03_L05.js");
const LV = ["Not Yet Meeting", "Minimally Meeting", "Meeting", "Fully Meeting"];
const RUB1 = { title: "How your good copy is marked — ELL 1", intro: "Your good copy is marked on its own, in Lesson 7. Mr. Reid circles one level on each line.", levels: LV, criteria: [
  { code: "W4", name: "Your story in order", d: [
    "Your sentences are a list, or the beginning or the ending is missing.",
    "You have a beginning and some events, but a part is missing or out of order.",
    "A beginning, four events with time words, and an ending, in order, as one paragraph.",
    "Every part in order in one indented paragraph, with a different time word for each event and an ending that finishes the story."] },
  { code: "W3", name: "A feeling with because", d: [
    "No sentence uses because, or nothing full comes after because.",
    "You use because, but the part after it is missing who or a verb.",
    "I was ___ because ___, with who and a verb after because.",
    "A correct because-sentence that gives a clear, true reason, plus an action that shows a feeling."] },
  { code: "W2", name: "Joined sentences: and, but, so", d: [
    "No sentences are joined.",
    "One sentence is joined, but the comma is missing or the joining word does not fit.",
    "At least one sentence is joined correctly with and, but or so, with a comma.",
    "Two or more sentences are joined correctly, using different joining words."] },
  { code: "W8", name: "Past tense", d: [
    "Most verbs are not in the past.",
    "Some verbs are in the past and spelled correctly.",
    "Most verbs are in the past and spelled correctly, including went, ate and saw.",
    "Every verb is in the past and spelled correctly, including the irregular verbs."] } ] };
const RUB2 = { title: "How your good copy is marked — ELL 2", intro: "Your good copy is marked on its own, in Lesson 7. Mr. Reid circles one level on each line.", levels: LV, criteria: [
  { code: "W3", name: "Beginning, middle and end", d: [
    "There is no clear hook or no ending, or the story covers a whole day.",
    "You have a hook and events, but the ending only says what happened next.",
    "A hook inside the moment, events in order, and an ending that shows why the moment mattered.",
    "Every part is there in one moment, and a feeling is shown with no feeling word."] },
  { code: "W4", name: "Transition words", d: [
    "No transitions are used.",
    "One or two transitions, and some are used wrongly.",
    "A transition starts each event, with a comma after it.",
    "Varied transitions used correctly — Suddenly, For a second, By the time — with commas."] },
  { code: "W5", name: "Past tenses", d: [
    "Most verbs are not in the past.",
    "Some verbs are in the past; past continuous is missing or wrong.",
    "Simple past is correct, and past continuous is used correctly at least once: We were singing when …",
    "Every verb is correct, and simple past and past continuous are mixed to show what was happening and what interrupted it."] },
  { code: "W7", name: "Capitals and punctuation", d: [
    "Many errors make the story hard to read.",
    "Several errors, or the dialogue has no quotation marks.",
    "A few errors that do not confuse the reader; the dialogue has quotation marks.",
    "Almost no errors, and the dialogue is punctuated correctly: the comma inside, then said."] } ] };
const vocab = [
  ["draft", "your first full try at a piece of writing"], ["paragraph", "sentences about one idea, one after another"],
  ["indent", "start the first line a little to the right"], ["event", "one thing that happens in a story"],
  ["hook", "the first sentence that makes the reader want more"], ["ending", "the last part of a story"],
  ["show", "let the reader see a feeling through what someone does"], ["plan", "notes you write before the story"]];

module.exports = {
 course: "ELL12",
 countdown: "Unit test in two classes",
 meta: { unit: 3, unitTitle: "A Celebration I Remember", lesson: 6, title: "Drafting", subtitle: "From plan to story", month: "November" },
 banner: { obj: "Turn your Lesson 5 plan into a draft of your celebration story.",
   std: "ELL 1: W4 a basic paragraph · W2 and, but, so  •  ELL 2: W3 beginning, middle and end · W4 transition words · W2 connecting ideas", lit: ["COM", "TH", "PS"] },
 plan: {
  objective: "Students turn their finished Lesson 5 plan into a draft. ELL 1: the eight sentences as one paragraph, two joined with and, but or so. ELL 2: the moment as one paragraph, long and short sentences mixed.",
  outcomes: "ELL 1: W4 · W2. ELL 2: W3 · W4 · W2. Rubric on the back.",
  schwerpunkt: "EVERY part of the Lesson 5 plan arrives in the draft, written as one running paragraph — checked with each student at your desk.",
  schwerStep: 6,
  materials: "Deck · ELL 1 and ELL 2 Lesson 6 worksheets · duotangs with the Lesson 5 planning sheet · exercise books for the warm-up · your class list for the formative read",
  timing: "80 minutes",
  steps: [
   ["12", "Warm-up Parts A and B", "In exercise books, five items per level per Part, both levels on one slide. Part A · Vocabulary: Lesson 5's story words. Part B · Grammar: ELL 1 time words with their commas; ELL 2 tell or show. All five items show before any answer; reveal one at a time, alternating levels."],
   ["8", "Sentence Relay", "Warm-up game. Pairs build a silly celebration story out loud, one sentence each, each starting with the next time word on the slide (ELL 2 adds Suddenly and That evening), past tense only. Swap who starts and play again. One or two pairs share if there is time. English only. No cards."],
   ["2", "Title and goals", "Read the three goals: see how a plan becomes a story, write your draft, show Mr. Reid."],
   ["10", "From plan to story", "The grandfather model again, in full at ELL 1 and ELL 2, then side by side. Show what changes from a plan: indent the first line, keep writing to the end of each line, no new line for each sentence. ELL 1: join two plan sentences with and, but or so. ELL 2: mix long and short sentences, with a short one where the feeling is strongest."],
   ["10", "Worksheet Parts A and B", "ELL 1: Part A and / but / so; Part B join two plan lines. ELL 2: Part A joining words (when, while, as soon as, so, but); Part B long, then short. Walk each Part with its example and reveal, alternating levels."],
   ["30", "Write your draft + formative read", "Part C. Lesson 5 plans open beside the sheet. Write on the lines; the space above each line is for changes in Lesson 7. ★ FORMATIVE READ 2: call students up ONE AT A TIME with their sheet and plan (about a minute each); check ONE thing — every part of the plan is in the draft; tick them off your list. Anyone not reached comes up at the start of Lesson 7."],
   ["5", "Check and exit ticket", "The tick-box Check Part, then the exit ticket: the sentence you are proudest of."],
   ["3", "Next class and agendas", "The draft goes back in the duotang. It is NOT handed in. Next class and agendas."] ],
  diff: "Support: ELL 1 students copy their Lesson 5 plan sentences straight into the paragraph in order and only add the indent and one and / but / so. Extension: ELL 2 early finishers add a second line of dialogue, or one detail of sound or smell.",
  assess: "★ MARKING TODAY — FORMATIVE READ 2: the Part C draft, both levels. Call each student up with draft and plan while the class writes. Check ONE thing: every part of the plan is in the draft. Nothing is collected or entered. Note who is missing parts; they add them first in Lesson 7.",
  homework: "Finish the draft if it is not complete. Every part of your plan must be in it before Lesson 7.",
  watch: "Drafts written as a list, one sentence per line. No indent. Present-tense verbs creeping back. ELL 1 sentence 7 naming the feeling instead of showing it. ELL 2 drafts that grow from one moment into the whole day. Dialogue with no quotation marks." },
 shape: [["Warm-up: words and grammar", "quick practice"], ["Sentence Relay", "warm-up game"], ["From plan to story", "mini-lesson"],
   ["Worksheet Parts A and B", "worksheet"], ["Write your draft", "independent writing"], ["Mr. Reid reads your draft", "formative read"],
   ["Check and exit ticket", "quick write"]],
 sequence: [
  { type: "drill", part: "A", kind: "Vocabulary", lvls: [
    { lvl: "ELL 1", bankLabel: "Story words", bank: "ending · plan · event · title · detail",
      items: [["Notes you write before the story: a ____", "plan"], ["The name of a story: the ____", "title"],
        ["One thing that happens: an ____", "event"], ["The last part of a story: the ____", "ending"],
        ["A small fact that helps the reader see: a ____", "detail"]] },
    { lvl: "ELL 2", bankLabel: "Story words", bank: "dialogue · moment · hook · detail · ending",
      items: [["The words people say in a story: ____", "dialogue"], ["A first sentence that pulls the reader in: the ____", "hook"],
        ["A short time, only a few minutes: a ____", "moment"], ["The part that shows why it mattered: the ____", "ending"],
        ["The smell of the candles is a ____.", "detail"]] } ] },
  { type: "drill", part: "B", kind: "Grammar", lvls: [
    { lvl: "ELL 1", bankLabel: "Time words", bank: "Finally, · Then · First, · Next, · After that,",
      items: [["____ we got dressed.", "First,"], ["____ we drove to the hall.", "Then"], ["____ we ate dinner.", "Next,"],
        ["____ we danced.", "After that,"], ["____ we went home.", "Finally,"]] },
    { lvl: "ELL 2", bankLabel: "Tell or show?", bank: "tell · show",
      items: [["I was nervous.", "tell"], ["My hands shook when I held the cake.", "show"], ["She was very happy.", "tell"],
        ["He wiped his eyes and laughed.", "show"], ["I looked at the floor and said nothing.", "show"]] } ] },
  { type: "rows", label: "Sentence Relay", tag: "Warm-up game", head: "Sentence Relay: how to play", englishOnly: true, rows: [
    ["1", "Choose a silly celebration. Take turns: one sentence each."],
    ["2", "Start with the NEXT time word on the list."],
    ["3", "Past tense only. End on Finally, then swap."]] },
  { type: "rows", label: "Sentence Relay: the words", tag: "Warm-up game", head: "Sentence Relay: time words and stories", rows: [
    ["ELL 1", "First, · Then · Next, · After that, · Finally,"],
    ["ELL 2", "First, · Suddenly, · After that, · That evening, · Finally,"],
    ["Stories", "a cat's birthday · a wedding on a bus · a festival in the rain"]] },
  { type: "rows", label: "Sentence Relay: one way it goes", tag: "Warm-up game · example", head: "One way it goes", rows: [
    ["A", "First, we bought a cake for the cat."], ["B", "Then the cat jumped on the table."],
    ["A", "Next, it ate all the candles."], ["B", "After that, my dad chased it around the house."],
    ["A", "Finally, the cat fell asleep in the cake box."]] },
  { type: "title", label: "Today's lesson" },
  { type: "goals", label: "Today's goals", items: [
    "See how a plan becomes a story.", "Write your draft from your Lesson 5 plan.", "Show Mr. Reid your draft."] },
  { type: "rows", label: "From plan to story", tag: "Teaching 1 of 2", head: "Your Lesson 5 plan was a list", rows: [
    ["Plan", "A list: one sentence in each box."], ["Story", "One paragraph. The sentences run on, one after another."],
    ["Today", "The grandfather model again. Watch the list become a story."]] },
  { type: "prose", text: "m1", label: "Model (ELL 1)" },
  { type: "prose", text: "m2", label: "Model (ELL 2)" },
  { type: "text2", a: "m1", b: "m2", label: "Model: side by side", tag: "Model · both levels", head: "The model: ELL 1 and ELL 2" },
  { type: "rows", label: "Plan to story", tag: "Teaching 2 of 2", head: "From plan to story", rows: [
    ["Both", "Indent. Write to the end of each line."],
    ["Keep", "Every part of your plan, in order."],
    ["ELL 1", "Join two sentences: We ate, and then we danced."],
    ["ELL 2", "Long and short. Short where the feeling is strongest."]] },
  { type: "handout", label: "Hand out the worksheet", note: "ELL 1 and ELL 2 worksheets. Name and date first. Open your Lesson 5 plan beside it.",
    items: [["A", "joining words"], ["B", "ELL 1 join the lines · ELL 2 long, then short"], ["C", "my draft"], ["D", "check your draft"], ["E", "exit ticket", true]],
    foot: "Both levels have Parts A to E. The sheet stays in your duotang for Lesson 7." },
  { type: "walk", part: "1A-A", withExample: true }, { type: "reveals", part: "1A-A" },
  { type: "walk", part: "2A-A", withExample: true }, { type: "reveals", part: "2A-A" },
  { type: "walk", part: "1A-B", withExample: true }, { type: "reveals", part: "1A-B", good: true },
  { type: "walk", part: "2A-B", withExample: true }, { type: "reveals", part: "2A-B", good: true },
  { type: "walk", part: "1A-C", withExample: true }, { type: "walk", part: "2A-C", withExample: true },
  { type: "rows", label: "How your good copy is marked: ELL 1", tag: "The rubric · ELL 1", head: "ELL 1: how your good copy is marked", rows: [
    ["W4", "Your story in order: beginning, four events with time words, ending."], ["W3", "A feeling: I was ___ because ___."],
    ["W2", "Joined with and, but or so, with a comma."], ["W8", "Every verb in the past."]] },
  { type: "rows", label: "How your good copy is marked: ELL 2", tag: "The rubric · ELL 2", head: "ELL 2: how your good copy is marked", rows: [
    ["W3", "Hook, events, ending, in ONE moment. Show the feeling."], ["W4", "A transition and comma start each event."],
    ["W5", "Past tense, and was/were ___ing when … once."], ["W7", "Capitals, end marks and dialogue punctuated."]] },
  { type: "rows", label: "Write your draft", tag: "Independent writing", head: "Write your draft", rows: [
    ["Open", "Your Lesson 5 plan, Parts B and C."], ["Write", "One paragraph. Indent the first line."],
    ["Skip", "Write on the lines. The space above is for changes in Lesson 7."],
    ["Rubric", "The back of your sheet: how your good copy is marked."]] },
  { type: "rows", label: "Mr. Reid will call you up", tag: "While you write", head: "While you write: Mr. Reid will call you up", rows: [
    ["1", "Keep writing Part C."], ["2", "When Mr. Reid says your name, bring your sheet AND your Lesson 5 plan to his desk."],
    ["3", "He checks one thing: every part of your plan is in your draft."], ["4", "Go back and keep writing."]] },
  { type: "pages", label: "The whole sheet again" },
  { type: "walk", part: "1A-D" }, { type: "walk", part: "2A-D" },
  { type: "exit", part: "1A-E" }, { type: "reveals", part: "1A-E", good: true },
  { type: "exit", part: "2A-E" }, { type: "reveals", part: "2A-E", good: true },
  { type: "nextshape", label: "Next class", head: "Next class: Revise, Edit, Good Copy", noCountdown: true, items: [
    ["Unit test next class", "countdown"], ["Warm-up: words and grammar", "quick practice"], ["Warm-up game", "game"],
    ["Revise and edit your draft", "mini-lesson"], ["Write your good copy", "independent writing"], ["Hand in your good copy", "hand-in"]] },
  { type: "rows", label: "Agendas", tag: "Before you go", head: "Take out your agenda", icon: "icon-calendar.png", rows: [
    ["Countdown", "Unit test in two classes."],
    ["Homework", "Finish your draft."],
    ["Bring", "Your draft and plan."],
    ["Next class", "Revise, edit and write your good copy."]] } ],
 sheets: [
  { lvl: "ELL 1", suffix: "1A", label: "ELL 1", objective: "Write your eight-sentence celebration story from your Lesson 5 plan.",
    outcomes: "ELL 1  W4 Write a basic paragraph  •  W2 Write compound sentences with and, but, so", vocab, rubric: RUB1,
    remember: "A story is not a list. Indent the first line, then write your eight sentences one after another." },
  { lvl: "ELL 2", suffix: "2A", label: "ELL 2", objective: "Draft your celebration moment from your Lesson 5 plan, mixing long and short sentences.",
    outcomes: "ELL 2  W3 Write a composition with a beginning, middle and end  •  W4 Use transition words  •  W2 Connect ideas", vocab, rubric: RUB2,
    remember: "Hook, events with transitions, a shown feeling, one line of dialogue, an ending that shows why it mattered — one paragraph, sentences running on." } ],
 worksheet: { parts: [
  // ---------------- ELL 1 ----------------
  { key: "1A-A", lvl: "ELL 1", id: "A", title: "And, but or so?", kind: "cloze",
    instr: "Write and, but or so on the line. Each word is used more than once.",
    bank: ["but", "so", "and"], bankCols: 3, crossed: [],
    example: { text: "We ate dinner,", ans: "and", tail: " then we danced." },
    items: [{ text: "The music was loud,", ans: "so", tail: " I covered my ears." },
      { text: "I wanted more cake,", ans: "but", tail: " it was all gone." },
      { text: "My uncle sang,", ans: "and", tail: " my aunt played the drum." },
      { text: "It was very late,", ans: "so", tail: " we went home." },
      { text: "My new shoes hurt,", ans: "but", tail: " I danced all night." }],
    how: "and adds one more thing. but shows something different or surprising. so tells what happened because of it. Put a comma before the joining word." },
  { key: "1A-B", lvl: "ELL 1", id: "B", title: "Join the lines", kind: "lines", lines: 2,
    instr: "Join the two plan lines into ONE sentence with and, but or so.",
    example: { text: "We ate dinner. / We danced.  →", ans: "We ate dinner, and then we danced." },
    items: [{ text: "My cousin opened the gifts. / I helped her.  →", ans: "My cousin opened the gifts, and I helped her." },
      { text: "I was tired. / I did not want to go home.  →", ans: "I was tired, but I did not want to go home." },
      { text: "It started to rain. / We ran inside.  →", ans: "It started to rain, so we ran inside." }],
    how: "Take away the first period. Add a comma, then and, but or so. The second sentence starts with a small letter." },
  { key: "1A-C", lvl: "ELL 1", id: "C", title: "My draft", kind: "open", lines: 28, gap: 560,
    instr: "Write your story from your Lesson 5 plan: the beginning, four events with time words, a feeling with because, an action that shows a feeling, and an ending. Indent the first line. Join two sentences with and, but or so. Write on the lines and leave the space above each line for changes.",
    example: { ans: "    Last summer, my family went to my cousin's wedding in Vancouver. First, we put on new clothes, and we took photos. …" },
    how: "Open your Lesson 5 plan. Indent the first line. Write the eight sentences in order, one after another. Every verb is past. The space above each line is for your changes in Lesson 7." },
  { key: "1A-D", lvl: "ELL 1", id: "D", title: "Check your draft", kind: "check",
    instr: "Tick each box when it is true.",
    checks: ["W4  My story is in order, in one indented paragraph.", "W4  Each event starts with a time word.", "W3  I was ___ because ___, with who + verb.",
      "W2  I joined a sentence with and, but or so.", "W8  Every verb is in the past.", "W8  went, ate, saw: spelled right."],
    how: "These are the lines of the rubric on the back. Tick a box only when it is true. An empty box is something to fix before Lesson 7." },
  { key: "1A-E", lvl: "ELL 1", id: "E", title: "Exit ticket", kind: "exit", lines: 2,
    instr: "Copy the one sentence you are proudest of. Then put this sheet in your duotang.",
    items: [{ text: "The sentence I am proudest of is …", reveal: "The sentence I am proudest of is “My little sister fell asleep on two chairs.”" }],
    how: "Choose one sentence from your draft and copy it exactly." },
  // ---------------- ELL 2 ----------------
  { key: "2A-A", lvl: "ELL 2", id: "A", title: "Joining words", kind: "cloze",
    instr: "Write a joining word from the bank on each line. One word is used twice.",
    bank: ["but", "when", "so", "while", "as soon as"], bankCols: 3, crossed: [],
    example: { text: "We were singing", ans: "when", tail: " the lights went out." },
    items: [{ text: "My aunt was cutting the cake", ans: "when", tail: " the dog jumped on the table." },
      { text: "Everyone cheered", ans: "as soon as", tail: " the bride walked in." },
      { text: "I held the candles", ans: "while", tail: " my brother lit them." },
      { text: "The room was dark,", ans: "so", tail: " nobody could find the door." },
      { text: "I wanted to laugh,", ans: "but", tail: " I kept my face still." }],
    how: "when stops a longer action. while means at the same time. as soon as means right after. so gives a result. but shows a surprise." },
  { key: "2A-B", lvl: "ELL 2", id: "B", title: "Long, then short", kind: "lines", lines: 3,
    instr: "Join the first plan lines into ONE long sentence. Keep the last line short: that is where the feeling hits.",
    example: { text: "Grandpa put his hand on the table. / He looked at the empty chair. / Nobody spoke.  →", ans: "Grandpa put his hand on the table and looked at the empty chair beside him. Nobody spoke." },
    items: [{ text: "The lights went out. / People screamed. / My cousin stood still.  →", ans: "Every light in the hall went out at once, and people screamed in the dark. My cousin stood still." },
      { text: "My sister pulled off the paper. / She opened the small box. / It was Grandma's necklace.  →", ans: "My sister pulled off the paper and opened the small box. It was Grandma's necklace." }],
    how: "Join the first lines with and, when or while. Then stop. The short sentence after a long one makes the reader feel it." },
  { key: "2A-C", lvl: "ELL 2", id: "C", title: "My draft", kind: "open", lines: 20, gap: 560,
    instr: "Write your moment from your Lesson 5 plan: the hook, three or four events with transitions, the feeling shown with no feeling word, one line of dialogue, and the ending. Indent the first line. Use at least one short sentence where the feeling is strongest. Write on the lines and leave the space above each line for changes.",
    example: { ans: "    The music had just started when every light in the hall went out. For a second, nobody moved. …" },
    how: "Open your Lesson 5 plan. Indent the first line. Stay inside ONE moment. Every event starts with a transition. Punctuate your dialogue. The space above each line is for changes in Lesson 7." },
  { key: "2A-D", lvl: "ELL 2", id: "D", title: "Check your draft", kind: "check",
    instr: "Tick each box when it is true.",
    checks: ["W3  A hook inside ONE moment, and an ending that shows why it mattered.", "W3  A feeling shown with no feeling word.", "W4  A transition and comma start each event.",
      "W5  Past tense, and was/were ___ing when … once.", "W7  Capitals and end marks checked.", "W7  My dialogue: quotation marks, comma inside, said."],
    how: "These are the lines of the rubric on the back. Tick a box only when it is true. An empty box is something to fix before Lesson 7." },
  { key: "2A-E", lvl: "ELL 2", id: "E", title: "Exit ticket", kind: "exit", lines: 2,
    instr: "Copy the sentence you are proudest of and say why. Then put this sheet in your duotang.",
    items: [{ text: "The sentence I am proudest of, and why …", reveal: "“My cousin stood still.” It is short, so the reader feels the shock." }],
    how: "Choose one real sentence from your draft and give one reason." } ] },
 texts: { m1: L5.texts.m1, m2: L5.texts.m2 }
};
