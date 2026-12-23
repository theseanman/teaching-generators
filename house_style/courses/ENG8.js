// Course-level settings for English 8 (blocks F and H). Everything that differs between courses lives here.
module.exports = {
  code: "ENG8", display: "English 8", name: "English 8", room: "148", teacher: "Mr. Reid",
  comp: ["COM", "TH", "PS"],
  // Unit 1's look, kept for Unit 2 on (Sean, Oct 23 2026): accent rotates teal → amber → violet → mint → coral by lesson number,
  // headings in Cambria — the same palette as ENG8_U01_generators/make_decks_v2.js.
  accentCycle: ["0E8C7F", "C8860B", "7A52B3", "2E9E6B", "D4573B"], headFont: "Cambria",
  helpSlip: {
    tagline: "Stuck? Ask. Good readers and writers ask for help.",
    sample: { name: "Jordan P.", date: "Oct 14", need: "Part A, question 3",
      question: ["Is it enough to say the narrator is nervous,", "or do I have to copy a line from the passage?"],
      reply: ["Both. Say what you think, then copy the", "words that made you think it. Try line 11."] } },
  routines: [],
  // CHECK-OUT (Sean, Dec 20 2026): from Unit 4 (Jan 2027) every English 8 lesson ends with a phone check-out in place of the
  // worksheet exit ticket — QR to one reusable Microsoft Form (district sign-in records names; only Sean sees responses).
  // Form fields, in order: Block (F/H) · Lesson number · confidence on today's "I can" goal 1–4 · answer to today's question ·
  // most helpful activity (number from the slide, 1–8) · enjoyment 1–4. The question, its key and the numbered activity list
  // live in the lesson file; render_deck.js writes them to out/<ID>/checkout.json for the weekly report.
  // formUrl: paste the form's student share link here. Until it is set, the slide prints a placeholder and the build warns.
  checkout: { fromUnit: 4, formName: "English 8 Check-out", formUrl: "https://forms.cloud.microsoft/r/fUnbkRjZhA", blocks: "F or H" }
};
