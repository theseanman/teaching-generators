// ELL12 U3 "A Celebration I Remember" — the UNIT 3 QUIZ, as data. ONE source for the printed papers (make_test.js), the
// answer key and the quiz-day marking deck (L08). Built Nov 30 2026 to the spec Sean approved the same day.
// Decisions (Sean, Nov 30): every assessment this term is called a QUIZ; Term 2; no practice quiz; the loose answer-sheet trial
// (D.split: stapled questions packet, loose Part A answer sheet, Part B writing sheet with the rubric on the back);
// partners mark Part A, Mr. Reid marks Part B on the Unit 3 good-copy rubric lines; written + Part A marked in 60 minutes.
// Outcome map (approved Nov 30): ELL 1 Part A — W7 words · W9 was/were · W8/W6 past forms · W2 and/but/so · W5/W8 find and fix;
// Part B — W4 · W3 · W2 · W8 (W1 shown in the writing). ELL 2 Part A — W4 transitions · W6 was/were · W8 spelling rules ·
// W2 joining words · W5/W6/W7 find and fix; Part B — W3 · W4 · W5 · W7. ELL 1 W10/W11 wait for Unit 4.
// ELL 1 keeps to plain -ed, e + d and irregular verbs (Sean: no doubling or y → ied for ELL 1); the four spelling rules were
// taught in L07 v2 (not taught in L02), so ELL 2 Section C is fair. Was/were taught in L07 (Sean: in the lesson body).
// The find-and-fix paragraphs use a new character, Mina, so nothing contradicts Hana's class text.
// Part B prompt (Sean, Nov 30, "correct"): a birthday, holiday or family day — DIFFERENT from the good copy.
const L6 = require("./ELL12_U03_L06.js");
const BAND = (fm, m, mm, nym) => [["Fully Meeting", fm], ["Meeting", m], ["Minimally Meeting", mm], ["Not Yet Meeting", nym]];
const B4 = BAND("4", "3", "2", "0–1"), B5 = BAND("5", "4", "3", "0–2"), B6 = BAND("6", "5", "4", "0–3"),
      B8 = BAND("7–8", "6", "5", "0–4"), B10 = BAND("9–10", "8", "6–7", "0–5");
const JOIN = "one sentence · a comma before the joining word · no capital after it";

const unit = {
 "1A": { lvl: "ELL 1", partA: 31, partB: 20, total: 51, sections: [
  { sec: "A", title: "Celebration words", outOf: 6, band: B6, groups: [{ kind: "blank",
    bank: ["fireworks", "wish", "decorate", "midnight", "countdown", "relatives", "tradition", "celebrate"],
    instr: "Write the right word from the box on the line. One word in the box is not used.",
    ex: { q: "Something you hope will happen is a ___.", a: "wish" }, items: [
    { q: "Twelve o'clock at night is ___.", a: "midnight" }, { q: "Aunts, uncles and cousins are your ___.", a: "relatives" },
    { q: "To make a room beautiful for a party is to ___ it.", a: "decorate" }, { q: "Something your family does every year is a ___.", a: "tradition" },
    { q: "Bright lights and loud bangs in the night sky are ___.", a: "fireworks" }, { q: "To do something special on a happy day is to ___.", a: "celebrate" }] }] },
  { sec: "B", title: "Was or were", outOf: 5, band: B5, groups: [{ kind: "blank", bank: ["was", "were"],
    instr: "Write was or were on the line. Each word is used more than once.",
    ex: { q: "My cousins ___ at the party.", a: "were" }, items: [
    { q: "My grandmother ___ very happy.", a: "was" }, { q: "We ___ tired after the party.", a: "were" },
    { q: "Mina and her mom ___ in the kitchen.", a: "were", note: "two people" }, { q: "The cake ___ chocolate.", a: "was" },
    { q: "I ___ excited at midnight.", a: "was" }] }] },
  { sec: "C", title: "Write the past", outOf: 8, band: B8, newPage: true, groups: [{ kind: "blank",
    instr: "Write the past form of each verb on the line. Watch the spelling.",
    ex: { q: "watch  →  ___", a: "watched" }, items: [
    { q: "play  →  ___", a: "played" }, { q: "go  →  ___", a: "went" }, { q: "dance  →  ___", a: "danced" }, { q: "eat  →  ___", a: "ate" },
    { q: "open  →  ___", a: "opened" }, { q: "see  →  ___", a: "saw" }, { q: "smile  →  ___", a: "smiled" }, { q: "give  →  ___", a: "gave" }] }] },
  { sec: "D", title: "Join the sentences", outOf: 4, band: B4, groups: [{ kind: "rewrite", lines: 2,
    instr: "Join the two sentences with the word in ( ). Write ONE sentence with a comma before the joining word. One mark for each sentence that is all right.",
    ex: { q: "We ate cake. We danced.  (and)", a: "We ate cake, and we danced." }, items: [
    { q: "It was cold. We watched the fireworks.  (but)", a: "It was cold, but we watched the fireworks.", note: JOIN },
    { q: "I was tired. I went to bed early.  (so)", a: "I was tired, so I went to bed early.", note: JOIN },
    { q: "My aunt made noodles. My uncle made dumplings.  (and)", a: "My aunt made noodles, and my uncle made dumplings.", note: JOIN },
    { q: "The party was fun. It ended at ten.  (but)", a: "The party was fun, but it ended at ten.", note: JOIN }] }] },
  { sec: "E", title: "Find and fix", outOf: 8, band: B8,
    para: "Last year, mina and her family celebrated New Year's Eve in richmond. First we cooked noodles for dinner. Then her grandparents called from Korea. After that, they goed to the park to see the fireworks. it was very cold, but Mina was happy. At midnight, everyone eat a sweet rice cake. Mina see her first Canadian snow. Finally, they went home at one o'clock",
    fixed: "Last year, [Mina] and her family celebrated New Year's Eve in [Richmond]. [First, we] cooked noodles for dinner. Then her grandparents called from Korea. After that, they [went] to the park to see the fireworks. [It] was very cold, but Mina was happy. At midnight, everyone [ate] a sweet rice cake. Mina [saw] her first Canadian snow. Finally, they went home at one [o'clock.]",
    paraNote: "Eight mistakes. Careful: “Then her grandparents called from Korea.” and “Finally, they went home” are already right.",
    groups: [{ kind: "edit", title: "The eight fixes", fix: true, inPlace: true, instr: "This paragraph has EIGHT mistakes: capitals, end marks, past verbs and a comma after a time word. Fix each one ON the paragraph: cross it out and write the fix above it. One mark for each mistake you fix. Example: i went home → cross out i and write I above it.", items: [
    { q: "mina and her family", a: "Mina and her family", note: "the capital" }, { q: "in richmond", a: "in Richmond", note: "the capital" },
    { q: "First we cooked", a: "First, we cooked", note: "comma after the time word" }, { q: "they goed", a: "they went" },
    { q: "it was very cold", a: "It was very cold", note: "the capital" }, { q: "everyone eat", a: "everyone ate" },
    { q: "Mina see", a: "Mina saw" }, { q: "at one o'clock", a: "at one o'clock.", note: "the end mark" }] }] } ] },
 "2A": { lvl: "ELL 2", partA: 30, partB: 24, total: 54, sections: [
  { sec: "A", title: "Transitions", outOf: 5, band: B5, groups: [{ kind: "blank",
    bank: ["Ten minutes later", "That night", "At the end of the night", "That morning", "By the time we arrived", "Halfway there"],
    instr: "These sentences tell one wedding day, in order. Write the transition from the box that fits each one. Use each transition once. The example uses one.",
    ex: { q: "___, we drove home with my little cousins asleep in the back.", a: "At the end of the night" }, items: [
    { q: "___, we got dressed before breakfast.", a: "That morning", note: "before breakfast" },
    { q: "___, the van broke down on the highway.", a: "Halfway there", note: "on the way" },
    { q: "___, a taxi stopped to help us.", a: "Ten minutes later" },
    { q: "___, the music had already started.", a: "By the time we arrived", note: "had already started" },
    { q: "___, I danced with my grandmother until eleven.", a: "That night", note: "until eleven" }] }] },
  { sec: "B", title: "Was or were", outOf: 5, band: B5, groups: [{ kind: "blank", bank: ["were", "was"],
    instr: "Write was or were on the line. Each word is used more than once.",
    ex: { q: "Everyone ___ dancing when the lights went out.", a: "was" }, items: [
    { q: "My cousins ___ playing cards in the kitchen.", a: "were" }, { q: "The bride ___ laughing and crying at the same time.", a: "was" },
    { q: "My brother and I ___ carrying the gifts.", a: "were", note: "two people" }, { q: "The music ___ very loud.", a: "was" },
    { q: "You ___ standing next to me in the photo.", a: "were" }] }] },
  { sec: "C", title: "Spell the past", outOf: 6, band: B6, newPage: true, groups: [{ kind: "blank",
    instr: "Write the past form of each verb on the line. Use the four spelling rules.",
    ex: { q: "drop  →  ___", a: "dropped" }, items: [
    { q: "try  →  ___", a: "tried" }, { q: "hope  →  ___", a: "hoped" }, { q: "jog  →  ___", a: "jogged" },
    { q: "study  →  ___", a: "studied" }, { q: "wait  →  ___", a: "waited" }, { q: "chat  →  ___", a: "chatted" }] }] },
  // v2 Nov 30 (Sean: one right answer per item). These joining words overlap (when fits most as-soon-as and while sentences,
  // and fits most so/but sentences), so the box drops and / as soon as and each marked sentence is built to take ONE word:
  // When opens a sentence before a short action; so = result; but = a surprise; because with a present-tense reason.
  // while is the worked example. Section is now /4.
  { sec: "D", title: "Joining words", outOf: 4, band: BAND("4", "3", "2", "0–1"), groups: [{ kind: "blank", bank: ["but", "while", "because", "When", "so"],
    instr: "Write a joining word from the box on each line. Use each word once. The example uses one.",
    ex: { q: "My mom was cooking ___ my dad set the table.", a: "while" }, items: [
    { q: "___ I tripped on the step, I was carrying the cake.", a: "When", note: "opens the sentence; the short action" },
    { q: "It was raining, ___ we stayed inside.", a: "so", note: "the result" },
    { q: "I was tired, ___ I did not want to go home.", a: "but", note: "a surprise" },
    { q: "I did not eat the cake ___ I do not like chocolate.", a: "because", note: "the reason" }] }] },
  { sec: "E", title: "Find and fix", outOf: 10, band: B10,
    para: "It was almost midnight. Mina and her family was standing by the river in Richmond. Her little brother was holding her hand. Suddenly the countdown began. When it reached zero, the first fireworks was so loud that everyone jumped. Her dad carryed her brother on his shoulders so he could see. Then the music stoped. Her mom smile and said, Happy New Year, everyone. Mina looked at the sky and whispered, “I want to remember this”. at that moment, she did not feel far from home",
    fixed: "It was almost midnight. Mina and her family [were] standing by the river in Richmond. Her little brother was holding her hand. [Suddenly, the] countdown began. When it reached zero, the first fireworks [were] so loud that everyone jumped. Her dad [carried] her brother on his shoulders so he could see. Then the music [stopped]. Her mom [smiled] and said, [“Happy New Year, everyone.”] Mina looked at the sky and whispered, [“I want to remember this.”] [At] that moment, she did not feel far from [home.]",
    paraNote: "Ten mistakes. Careful: “Her little brother was holding her hand.” and “When it reached zero, …” are already right.",
    groups: [{ kind: "edit", title: "The ten fixes", fix: true, inPlace: true, instr: "This paragraph has TEN mistakes: was / were, past verbs, spelling, capitals, commas, end marks and dialogue. Fix each one ON the paragraph: cross it out and write the fix above it. One mark for each mistake you fix.", items: [
    { q: "Mina and her family was", a: "Mina and her family were" }, { q: "Suddenly the countdown", a: "Suddenly, the countdown", note: "comma after the transition" },
    { q: "the first fireworks was", a: "the first fireworks were" }, { q: "carryed", a: "carried", note: "y → ied" },
    { q: "stoped", a: "stopped", note: "double the p" }, { q: "Her mom smile", a: "Her mom smiled" },
    { q: "said, Happy New Year, everyone.", a: "said, “Happy New Year, everyone.”", note: "quotation marks — one mark" },
    { q: "“I want to remember this”.", a: "“I want to remember this.”", note: "the period goes inside" },
    { q: "at that moment", a: "At that moment", note: "the capital" }, { q: "far from home", a: "far from home.", note: "the end mark" }] }] } ] } };

// Part B — the Unit 3 good-copy rubric lines (approved Nov 30, printed on the back of L06 and the L07 Good Copy sheet).
const RUB = {};
L6.sheets[0].rubric.criteria.forEach(c => RUB[c.code + "a"] = [`${c.code} · ${c.name}`, c.d]);
L6.sheets[1].rubric.criteria.forEach(c => RUB[c.code + "b"] = [`${c.code} · ${c.name}`, c.d]);
const M1 = ["Sentence 1: when, where and who.", "Four events. Start them with First, Then, After that, Finally.", "A feeling: I was ___ because ___.",
  "Join one sentence with and, but or so.", "Every verb in the past."];
const M2 = ["A hook inside ONE moment.", "Events that start with a transition and a comma.", "A feeling shown with no feeling word.",
  "Was / were ___ing when … once.", "One line of dialogue, punctuated.", "An ending that shows why it mattered."];
const TASK = "A birthday, holiday or family day you remember";
const partB = {
 unit: {
  "1A": { task: TASK, short: "A day I remember", out: 20, crit: ["W4a", "W3a", "W2a", "W8a"], marks: [2, 3, 4, 5], zero: true, lines: 14, musts: M1,
    instr: "Write your eight-sentence story as one paragraph. It must be a DIFFERENT celebration from your good copy.",
    good: "Last summer, my family had a picnic for my brother's birthday at Garry Point Park. First, we put a big blanket on the grass. Then my mom gave my brother a new soccer ball. After that, we played soccer, and my dad fell down. Finally, we ate cake by the water. I was happy because all my cousins came. My brother hugged everyone. It was a great day." },
  "2A": { task: TASK, short: "A day I remember", out: 24, crit: ["W3b", "W4b", "W5b", "W7b"], marks: [3, 4, 5, 6], zero: true, lines: 16, musts: M2,
    instr: "Write ONE moment from it as one paragraph. It must be a DIFFERENT celebration from your good copy.",
    good: "My grandmother was lighting the last candle when the power went out. For a second, the whole apartment was silent. Then my little sister grabbed my arm and pulled me closer. Suddenly, my uncle started to sing in the dark, and everyone joined in. “This is the best birthday ever,” my grandmother laughed. By the time the lights came back, we were all singing as loud as we could. That night, I learned that a party does not need light to be bright." } } };

module.exports = { unit, RUB, partB, unitNo: "3", unitTitle: "A Celebration I Remember",
  split: true, paperTitle: "Unit 3 Quiz", paperName: "UnitQuiz", keyHead: "ELL 1/2 · Unit 3 · Quiz Answer Key · teacher copy",
  partALabel: "Words and grammar", partBLabel: "Writing",
  intro: "Pencil only. Work alone. Read each section and look at the example first. The rubric for Part B is on the back of your writing sheet.",
  levelLine: "Not Yet Meeting   ·   Minimally Meeting   ·   Meeting   ·   Fully Meeting" };
