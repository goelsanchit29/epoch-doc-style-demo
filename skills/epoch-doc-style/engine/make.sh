#!/usr/bin/env bash
# One command: script.txt -> voice -> word timings -> picture -> sound -> <project>/<project>.mp4
#   make.sh <project> [kokoro | keep | path/to/your-voice.mp3]
# Needs the claude-animation-skills kit (MIT): set KIT to its kit/ folder, or put it next to this repo.
set -euo pipefail
ENGINE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
export KIT="${KIT:-$ENGINE/../../../../claude-animation-skills/kit}"
[ -d "$KIT/node_modules" ] || { echo "KIT not found at $KIT: clone github.com/artemnovitckii/claude-animation-skills and run  bash kit/setup.sh --voice"; exit 1; }
KIT="$(cd "$KIT" && pwd)"; PY="$KIT/.venv/bin/python"; export NODE_PATH="$KIT/node_modules"
DIR="$(cd "${1:?usage: make.sh <project> [kokoro|keep|voice-file]}" && pwd)"; VOICE="${2:-kokoro}"; WK="${WORKERS:-4}"
cd "$DIR"; mkdir -p audio
echo "== voice ($VOICE)"
case "$VOICE" in
  keep) [ -f audio/vo.wav ] ;;
  kokoro) "$PY" "$ENGINE/tools/tts.py" ;;
  *) ffmpeg -v error -y -i "$VOICE" -ac 1 -ar 24000 audio/vo.wav ;;
esac
echo "== word timings"; "$PY" "$KIT/words.py" audio/vo.wav script.txt > /dev/null; "$PY" "$ENGINE/tools/words_js.py"
echo "== checking shots"; node "$ENGINE/check.cjs" | tail -3
echo "== rendering ($WK workers)"
N=$(node "$ENGINE/render.cjs" count | grep COUNT | awk '{print $2}'); rm -rf seg; mkdir -p seg
for ((w = 0; w < WK; w++)); do ids=""; for ((i = w; i < N; i += WK)); do ids="${ids:+$ids,}$i"; done; node "$ENGINE/render.cjs" segments "$ids" > "seg/log$w.txt" 2>&1 & done; wait
[ "$(ls seg/shot_???.mp4 | wc -l | tr -d ' ')" -eq "$N" ] || { echo "a shot failed: see seg/log*.txt"; exit 1; }
for f in seg/shot_???.mp4; do echo "file '$PWD/$f'"; done > seg/list.txt
ffmpeg -v error -y -f concat -safe 0 -i seg/list.txt -c copy silent.mp4
echo "== sound"; node "$ENGINE/cues.cjs" > /dev/null; "$PY" "$ENGINE/tools/mix.py"
