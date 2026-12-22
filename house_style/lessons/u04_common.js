// Shared slides for Unit 4 decks (all three courses). Not a lesson.
exports.kahoot = n => ({ type: "rows", label: "Kahoot", tag: "Vocabulary", head: "Kahoot: today’s words", icon: "icon-pen.png", rows: [
  ["1", "Phones out. Join with the game PIN."], ["2", "Use your real first name."], ["3", `${n || "Eight"} questions. Twenty seconds each.`], ["4", "When it ends: phones away, face down."]] });
exports.kahootStep = (m, lock) => [String(m), "Kahoot — today’s words", `Launch it before the bell so the game PIN is up as they walk in. Eight questions, 20 seconds each. Then phones away, face down, until the check-out. Show the vocabulary slide and lock in ${lock}.`];
exports.roles = { type: "rows", label: "Four roles", tag: "Case Files", head: "New case, new roles", rows: [
  ["Lead", "Reads the case aloud. Keeps us on task."], ["Evidence officer", "Finds the exact line that proves it."], ["Recorder", "Writes the team’s answers."], ["Presenter", "Gives the team’s verdict."]] };
exports.agenda = rows => ({ type: "rows", label: "Agendas", tag: "Before you go", head: "Take out your agenda", icon: "icon-calendar.png", rows });
exports.rows = (label, tag, head, rows, icon) => Object.assign({ type: "rows", label, tag, head, rows }, icon ? { icon } : {});
exports.next = (head, items) => ({ type: "nextshape", label: "Next class", head, noCountdown: true, items });
