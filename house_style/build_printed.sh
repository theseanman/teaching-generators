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
PDF=$(node -e "console.log(require('./$LESSON').printed||'')"); [ -f "$PDF" ] || { echo "lesson.printed: no such PDF"; exit 1; }
pdftoppm -r 200 -png "$PDF" "$OUT/ws/page"
python3 - "$OUT/ws" <<'P'
import sys,glob,os,json
from PIL import Image
d=sys.argv[1]; f=sorted(glob.glob(d+'/page-*.png'))
json.dump({'pages':[os.path.basename(x) for x in f],'parts':{}},open(d+'/previews.json','w'))
json.dump({os.path.basename(x):Image.open(x).size for x in f},open(d+'/sizes.json','w'))
P
COURSE=$(node -e "console.log(require('./$LESSON').course)")
node make_helpslip.js "$COURSE" "$OUT" >/dev/null
(cd "$OUT" && python /mnt/skills/public/docx/scripts/office/soffice.py --headless --convert-to pdf *_HelpSlip_*.docx >/dev/null 2>&1)
python3 helpslip_img.py "$COURSE" "$OUT"
node render_deck.js "$LESSON" "$OUT" "$DV"
python /mnt/skills/public/pptx/scripts/office/validate.py "$OUT"/*_Deck_*.pptx | tail -1
