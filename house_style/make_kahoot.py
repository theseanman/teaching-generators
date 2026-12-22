"""Kahoot import sheet from a small JSON file:  python3 make_kahoot.py kahoot/ENG8_U04_L01.json out.xlsx
Layout follows Kahoot's own quiz template as recorded Dec 9 2026 (columns B-H, first question on row 9). Limits: 120 / 75 characters."""
import json, sys
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
d = json.load(open(sys.argv[1], encoding="utf8")); wb = Workbook(); ws = wb.active; ws.title = "Sheet1"
ws["B2"] = "Quiz template"; ws["B2"].font = Font(bold=True, size=16)
ws["B3"] = "Add questions, at least two answer alternatives, time limit and choose correct answers (at least one)."
for c, h in zip("BCDEFGH", ["Question - max 120 characters", "Answer 1 - max 75 characters", "Answer 2 - max 75 characters", "Answer 3 - max 75 characters",
        "Answer 4 - max 75 characters", "Time limit (sec) – 5, 10, 20, 30, 60, 90, 120, or 240 secs", "Correct answer(s) - choose at least one"]):
    x = ws[f"{c}8"]; x.value = h; x.font = Font(bold=True, color="FFFFFF"); x.fill = PatternFill("solid", fgColor="46178F"); x.alignment = Alignment(wrap_text=True, vertical="center")
for i, (q, ans, right) in enumerate(d["questions"]):
    r = 9 + i; assert len(q) <= 120 and len(ans) == 4 and len(set(ans)) == 4 and all(len(a) <= 75 for a in ans) and 1 <= right <= 4, q
    ws[f"A{r}"] = i + 1; ws[f"B{r}"] = q
    for c, a in zip("CDEF", ans): ws[f"{c}{r}"] = a
    ws[f"G{r}"] = d["seconds"]; ws[f"H{r}"] = right
for c, w in zip("ABCDEFGH", [5, 60, 32, 32, 32, 32, 16, 16]): ws.column_dimensions[c].width = w
wb.save(sys.argv[2]); print(len(d["questions"]), "questions; correct answers:", [q[2] for q in d["questions"]])
