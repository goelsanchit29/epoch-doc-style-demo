---
name: epoch-doc-style
description: Makes a 16:9 animated documentary cold open (about 60 seconds) in the Epoch stick-figure documentary style - flat cartoon sets, stick-figure cast with hats and props, a top-hat Time Traveler guide, satellite-style maps, pop-in labels and stamps, captions on screen, a title card at the end - narrated with a free Kokoro voice and timed word by word. Use when someone asks for a faceless documentary/explainer video, a "cold open", a "What if you were born in..." video, or anything in "the Epoch style".
---

# Epoch documentary style (cold open)

Everything is drawn in code on a canvas and rendered with headless Chrome + ffmpeg. No paid AI tools, no stock footage.

## What one video is
- **Length:** 60 s of narration (about 150-170 words) + a 4.4 s title card. 16:9, 1920x1080, 30 fps.
- **Look:** flat pastel sets with grain, stick figures (round heads, hats, coloured bodies), the Time Traveler guide (top hat, navy coat, pocket watch), lowercase handwritten captions at the top, date tag top-left, pills/stamps/number cards that pop in on the spoken word, whip cuts.
- **Story shape (the hook that keeps people watching):**
  1. A specific moment: a date, a place, a person doing something ("December, 1888. Two ranchers...").
  2. The strange discovery or contradiction (what doesn't make sense).
  3. Two or three hard numbers on screen (rooms, years, dollars, miles).
  4. The Time Traveler steps in and flips the frame ("So let's do something different...").
  5. 3-5 fast questions the video will answer.
  6. One big question in yellow ("WHY DID EVERYONE LEAVE?"), then the title card.

## Files
```
engine/                 render + tools (run from a project folder)
  make.sh               one command: voice -> word timings -> picture -> sound
  render.cjs            count | spans | stills 3,20,40 | segments 0,4 | video out.mp4
  check.cjs             tests every shot for errors / bad lengths
  pick.cjs              contact sheet of chosen shots
  cues.cjs              logs when labels pop, for the sound effects
  tools/tts.py          Kokoro narration (am_adam, 0.92) from script.txt
  tools/words_js.py     word timings -> web/words.js (+ title card from title.txt)
  tools/mix.py          voice + optional music bed (music/) + code-made SFX -> <project>.mp4
example-mesa-verde/     a complete working project (the cold open of "What If You Were Born in Mesa Verde?")
  script.txt            narration, one sentence per line
  title.txt             title card text
  web/                  the drawing code (see below)
```

`web/` in a project:
- **Shared library (don't edit):** `lib.js` (canvas helpers), `chars.js` (stick figures, hats), `env_korea.js` (studio backgrounds, maps, image loader), `ziro.js` (documentary look: labels, pills, stamps, date tags), `props2.js`, `props_korea.js`, `helpers.js`, `kit3.js` (shot builder), `main.js` (compositor, captions, grade), `final.js`.
- **Per video (write these):** `props_<topic>.js` (sets and props), `shots_<topic>.js` (the shots), `words.js` (generated).
- `index.html` loads them in order. Add your new files where `props_mesa.js`, `props_mesa2.js`, `shots_mesa.js` are.

## Helpers you'll use most (`ziro.js`, `lib.js`)
`pill(ctx, 'TOWERS', x, y, t, A('Towers'), '#1f3a6e', { size: 40 })` · `numCard(ctx, '150', 'rooms', t, at)` · `rubber(ctx, 'EMPTY', x, y, t, at)` (stamp) · `chip` · `badge` · `mapLabel` · `dateTag` · `mascotCorner(ctx, t)` (Time Traveler) · `docMap(ctx, t, lon, lat, span, fills)` (satellite map) · `studio(ctx, top, bot)` (plain backdrop) · `say(ctx, t, a, b, { text })` (big centred line) · `text(ctx, str, x, y, size, fill)` · `burst`, `puff`, `drawCloud`, `flatTree`. Read `shots_mesa.js` to see them used.

## How to make a new cold open
1. **Copy the example:** `cp -r example-mesa-verde ../my-video` and delete `audio/`, `web/props_mesa*.js`, `web/shots_mesa.js` (keep the copies open to learn from).
2. **Research + script.** Check every fact (dates, numbers, names) against 2+ reliable sources and keep a short fact list. Write 150-170 words in the story shape above, one sentence per line, in `script.txt`. Put the video title in `title.txt`.
3. **Props and sets** in `web/props_<topic>.js`: draw each set as a function of `(ctx, t, ...)` with the helpers in `lib.js` (`rrect`, `circle`, `path`, `fillStroke`, `line`, `text`) and the cast from `chars.js`. Reuse the example's patterns: a world drawn in world coordinates + a camera (`scr`, `applyCam`), backgrounds from `studio(ctx, ...STUDIO.navy)`.
4. **Shots** in `web/shots_<topic>.js`. Start with `CURSOR = 0;`. Each shot begins on its spoken phrase:
   ```js
   S('December, 1888', (ctx, t, s, A) => {
     // draw the set; A('phrase') = the time that phrase is spoken, use it to time pops
     pill(ctx, 'TOWERS', 820, 260, t, A('Towers'));
   }, { date: 'DECEMBER 18, 1888' });
   ```
   The phrase must be the exact words from `script.txt` (punctuation ignored). One shot every 3-8 seconds; something must move or pop at least every 2 seconds. Finish the file with the same assembly lines as `shots_mesa.js` (title card as `CARDS n=0`, then `finishPlan()`).
5. **Render:** `bash engine/make.sh ../my-video kokoro` (free Adam voice) or `bash engine/make.sh ../my-video path/to/voice.mp3` (your own voice). Output: `my-video/my-video.mp4`.
6. **Check before showing anyone:** `node engine/render.cjs stills 2,10,20,30,45,60` for quick looks, `node engine/check.cjs` for errors. Look for text over faces, labels off screen, captions that don't match the voice.

## Setup (once)
- Node 18+, Python 3.11, ffmpeg.
- The MIT kit `claude-animation-skills` (Playwright + its Chromium, Kokoro voice, Parakeet word timings):
  `git clone https://github.com/artemnovitckii/claude-animation-skills` then `bash claude-animation-skills/kit/setup.sh --voice`.
- Point `KIT` at it: `export KIT=/path/to/claude-animation-skills/kit` (or keep both repos in the same parent folder).
- Optional music: put one track in `<project>/music/`. Use only tracks you're allowed to use (e.g. YouTube Audio Library, "attribution not required").

## Rules
- Real facts only, no invented quotes or numbers. Say "about" when a number is an estimate.
- Respectful with real tragedies and real people: no gore, no mocking victims.
- Never draw famous franchise characters or real logos; use stand-ins.
