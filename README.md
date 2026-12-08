# time-nai-studio

Turns an episode folder (`scene.json` + Ifthy's `face.mp4`) into a 1080×1920 Banglish CS explainer Short (up to 2:40) for YouTube Shorts and Facebook Reels.
Agents: start with `CLAUDE.md`.

```
series/cs/episodes/001-binary-bulbs/
  scene.json   ← the conversation: lines (Ifthy / Boltu), visuals, Boltu's moods
  script.md    ← recording guide + lines for each voice + post caption
  notes.md     ← GitHub write-up (goes to 100-days-of-computer-science)
  code/        ← example code
  face.mp4     ← Ifthy on camera, only his lines (not committed)
  boltu.m4a    ← Ifthy doing Boltu's voice, only Boltu's lines (not committed)
```

## Setup (once)
Requires Node.js 20+ and ffmpeg (`winget install ffmpeg` on Windows, `brew install ffmpeg` on macOS).

```bash
npm install
npm run studio          # opens Remotion Studio in the browser — live preview
```

## Render a session
```bash
npm run render -- cs 001   # → out/cs-001-binary-bulbs.mp4  (series defaults to cs)
```
- No recordings → silent preview with placeholder faces and estimated timing.
- With `face.mp4` + `boltu.m4a` → splits both at the pauses, pitch-shifts Boltu (`PITCH` in `scripts/render.mjs`),
  gives every line its real length, and builds one narration track. Captions and visuals follow the real timing.

## Series (categories)
```
series/
  cs/                       ← Computer Science (first series)
    series.json             ← name, episode count, hashtags, notes repo
    curriculum.yaml         ← topic order + status
    episodes/001-binary-bulbs/
  <new-series>/             ← e.g. ai, math, gadgets… same structure
```
To start a new category: copy `series/cs/series.json`, write its `curriculum.yaml`, add episodes.
Everything else (look, Boltu, shots, captions, voice pipeline) is shared.

## Every video follows the same format
1. **Cold open:** Boltu asks the question (bulb off, timid)
2. **Sting:** `time n[AI]` logo + "টাইম নাই? আসো সহজে শেখাই!" + ting
3. **Conversation:** Ifthy explains, Boltu interrupts; his bulb gets brighter after each explanation,
   flickers when `"mood": "confused"`, sparks when `"mood": "blown"`
4. **Payoff:** `"mood": "aha"` → fully lit + ting
5. **Next episode** teaser

## Style (v2 "paper lab")
- Cream paper, ink outlines, terracotta accent — edit colours in `src/theme.ts`
- Ifthy full-screen for the `hook` beat, then presenter column on the left
- Captions: wrap keywords in `*asterisks*` in `scene.json` to box-highlight them
- Sound effects are added automatically from the scene (`public/sfx/`, synthesised, royalty-free)
- Optional music: put a track at `public/music/bg.mp3` and add `"music": "music/bg.mp3"` to `scene.json`

## Roadmap (details in `docs/ROADMAP.md`)
- [x] Phase 0: template + Session 001
- [x] Sessions 001–004 scripted in the natural style; `room` visuals for 001
- [ ] Visuals for 002–004, recordings, pilot publish (manual upload)
- [ ] Phase 1: AI generation of scene/script/notes in batches of 4
- [ ] Phase 2: Drive inbox → render in GitHub Actions → preview approval
- [ ] Phase 3: auto-publish (FB Reels API, YouTube) + weekly analytics
