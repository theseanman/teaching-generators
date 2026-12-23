const g = (n, i) => { const l = require("./ENG8_U04_L0" + n + ".js"); return (l.goodCopy || []).map(x => x.rubric).concat(l.worksheet && l.worksheet.rubric || []).filter(Boolean)[0]; };
module.exports = { code: "ENG8", course: "English 8", unit: 4, unitTitle: "Case Files: The Agency",
 intro: "This page tells you what I look at, what good work looks like, and how to do well. Nothing here is a surprise. You will practise all of it with your team first.",
 look: [["The solo case", "For marks (reading). You investigate one post by yourself, in class, using your Toolkit."],
  ["Your case key", "For marks (writing). You explain your two ads in three paragraphs: who they are for, which techniques you used, and what the manipulative ad hides."],
  ["Your pitch", "For marks (speaking). On Pitch Day you present both ads to the class in about 60 seconds."],
  ["Participation", "Asking and answering questions about class content. Producing good quality and quantity of writing during class tasks."],
  ["Not marked", "Your drawings and the team leaderboard. You work in a team, but every mark is your own."]],
 goodIntro: "There are four levels: Emerging, Developing, Proficient and Extending. This is what Proficient looks like. The full rubric is printed on each sheet.",
 good: [{ head: "The solo case", rubric: g(5) }, { head: "Your case key", rubric: g(8), note: "If Writing and conventions is Emerging, your overall level cannot be higher than Developing." }, { head: "Your pitch", rubric: g(9) }],
 wellLead: "None of this is extra work. It is the expectation.",
 well: ["Prove it. Copy the exact line from the ad or the post, in quotation marks.", "Name the technique, then explain what it does to a reader.", "Choose a clear audience. “Everyone” is not an audience.", "Finish your plan before you write your case key.", "Proofread. Check for run-ons, fragments and spelling.", "Practise your pitch aloud, with a timer."],
 bring: ["A pen or pencil that works, and your duotang, every class.", "Some classes need more, such as markers, a ruler or both of your ads. I will remind you the class before."] };
