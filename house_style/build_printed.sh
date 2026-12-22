#!/bin/bash
# Deck for a lesson whose worksheet is ALREADY PRINTED from another builder (lesson.printed = path to that PDF, no student names in it):
#   bash build_printed.sh lessons/ENG8_U04_L01.js [deck-version]
# Same checks and renderer as build.sh, but the worksheet page slides show the real printed sheet and no new worksheet is made.
set -e
cd "$(dirname "$0")"
LESSON=$1; DV=${2:-v1}; ID=$(basename "$LESSON" .js); OUT=out/$ID
rm -rf "$OUT"; mkdir -p "$OUT/ws"
node -e "require('./$LESSON')"
node check_lesson.js "$LESSON"
node -e "const p=require('./$LESSON').printed; Object.entries(typeof p==='string'?{'':p}:p||{}).forEach(([k,v])=>console.log(k+'|'+v))" > "$OUT/ws/list.txt"
[ -s "$OUT/ws/list.txt" ] || { echo "lesson.printed is missing"; exit 1; }
python3 - "$OUT/ws" <<'P'
# lesson.printed: one PDF path, or { "ELL 1": path, "ELL 2": path } for a two-level lesson
import sys,glob,os,json,subprocess
from PIL import Image
d=sys.argv[1]; sheets=[]; sizes={}
for k,line in enumerate(open(d+'/list.txt',encoding='utf8').read().splitlines()):
    lvl,pdf=line.split('|'); assert os.path.exists(pdf), 'no such PDF: '+pdf
    subprocess.run(['pdftoppm','-r','200','-png',pdf,f'{d}/s{k}'],check=True)
    f=[os.path.basename(x) for x in sorted(glob.glob(f'{d}/s{k}-*.png'))]; sheets.append({'lvl':lvl,'pages':f})
    for x in f: sizes[x]=Image.open(d+'/'+x).size
pv={'pages':[p for s in sheets for p in s['pages']],'parts':{}}
if sheets[0]['lvl']: pv['sheets']=sheets
json.dump(pv,open(d+'/previews.json','w')); json.dump(sizes,open(d+'/sizes.json','w'))
P
COURSE=$(node -e "console.log(require('./$LESSON').course)")
if node -e "process.exit(require('./courses/$COURSE.js').helpSlip ? 0 : 1)"; then   # courses that dropped help slips have none
node make_helpslip.js "$COURSE" "$OUT" >/dev/null
(cd "$OUT" && python /mnt/skills/public/docx/scripts/office/soffice.py --headless --convert-to pdf *_HelpSlip_*.docx >/dev/null 2>&1)
python3 helpslip_img.py "$COURSE" "$OUT"
fi
node render_deck.js "$LESSON" "$OUT" "$DV"
python /mnt/skills/public/pptx/scripts/office/validate.py "$OUT"/*_Deck_*.pptx | tail -1
