# Epoch Documentary Style: animated faceless cold opens with one prompt

A Claude Code skill that makes a 60-second animated documentary cold open (16:9) from a single prompt: script, free narration, word-timed animation, sound and title card. Everything is drawn in code, so there's no paid AI video tool and no stock footage.

![preview](samples/preview.jpg)

**Sample (30 s):** [samples/epoch-cold-open-30s.mp4](samples/epoch-cold-open-30s.mp4), from "What If You Were Born in Mesa Verde?"

## The look
- Flat cartoon sets with film grain, stick-figure cast with hats and props
- A top-hat **Time Traveler** guide who flips the story
- Pop-in pills, stamps and number cards that land on the spoken word
- Satellite-style maps, date tags, handwritten captions, whip cuts
- A big yellow question at the end, then the title card

## Make one
1. Setup once (free tools, MIT):
   ```bash
   git clone https://github.com/artemnovitckii/claude-animation-skills
   bash claude-animation-skills/kit/setup.sh --voice
   export KIT="$PWD/claude-animation-skills/kit"
   ```
   You also need Node 18+, Python 3.11 and ffmpeg.
2. Open Claude Code in this repo and paste one prompt from [PROMPTS.md](PROMPTS.md).
3. Claude researches the facts, writes the script, draws the sets and shots, and runs:
   ```bash
   bash skills/epoch-doc-style/engine/make.sh <project> kokoro
   ```
   Output: `<project>/<project>.mp4`.

To rebuild the included example: `bash skills/epoch-doc-style/engine/make.sh skills/epoch-doc-style/example-mesa-verde keep`

## Niches this style fits
| Niche | Example videos |
|---|---|
| History: "What if you were born in..." | Pompeii · a Viking farm · third class on the Titanic |
| Geography and economics | Why Switzerland is rich · why northern Canada is empty · how Dubai got rich |
| True mysteries and escapes | Alcatraz 1962 · D.B. Cooper · the Mary Celeste |
| Science: "what happens if..." | Your body on Everest · the Moon disappears · falling into a black hole |
| Business rise and fall | Blockbuster vs Netflix · Nokia · LEGO's near-bankruptcy |
| Psychology | Why you can't stop scrolling · the marshmallow test · 3 a.m. embarrassing memories |

All 18 one-shot prompts are in [PROMPTS.md](PROMPTS.md).

## What's inside
```
skills/epoch-doc-style/
  SKILL.md                 how Claude makes a cold open in this style
  engine/                  make.sh (one command), render, checks, voice, word timings, sound mix
  example-mesa-verde/      a complete working project to copy from
samples/                   the 30-second sample
PROMPTS.md                 niches, video ideas, one prompt per video
```

## Licences
- The style layer, sets, props, shots and pipeline scripts are Sanchit's own work. All rights reserved.
- `lib.js`, `chars.js` and `main.js` build on the stick-figure engine from [claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills) by Artem Novitckii, MIT licence (see `LICENSE-claude-animation-skills.txt`).
- Fonts: Poppins, Inter Tight, Lora and Patrick Hand, SIL Open Font License (OFL files next to the fonts).
- The voice in the example and sample is a generated narration owned by Sanchit. The sample's music bed is from the YouTube Audio Library ("attribution not required").
