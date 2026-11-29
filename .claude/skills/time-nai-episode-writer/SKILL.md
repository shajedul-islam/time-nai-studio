---
name: "time-nai-episode-writer"
description: "Write a new time nAI episode (Banglish explainer Short with Ifthy bhaiya and Boltu, any series) as scene.json + script.md + notes.md in the house style and episode spec."
---

# time nAI episode writer

time nAI ("টাইম নাই? আসো সহজে শেখাই!") is a Banglish explainer Shorts/Reels channel, organised in series (categories); the first series is `cs` (Computer Science). Each episode is a conversation between **Ifthy bhaiya** (real 1st-year CS student, on camera) and **Boltu** (cartoon kid with a light-bulb head and a white diaper as the bulb base, teal necktie). The video is rendered by a Remotion template in the `time-nai-studio` repo; an episode is just data in `series/<series>/episodes/NNN-slug/`.

If the repo is available, read `CLAUDE.md`, `docs/STYLE.md`, `docs/BOLTU.md`, `docs/EPISODE_SPEC.md`, `docs/LESSONS.md` and `series/cs/episodes/001-binary-bulbs/` first — they override this file. Otherwise follow the rules below.

## Inputs
- Series id (default `cs`), episode number and topic (from `series/<series>/curriculum.yaml`), and the next topic for the teaser. Series settings are in `series/<series>/series.json`.

## Episode structure (always)
1. Line 1: Boltu, `"mood": "timid"`, `"visual": {"type": "question", "text": "?"}` — asks the episode's question ("Ifthy bhaiya… …?").
2. The sting is inserted automatically after line 1 — do not write it.
3. A relatable Bangladeshi everyday story/analogy that contains the idea.
4. Ifthy explains in 3–6 short lines, each with a visual; Boltu interrupts 2–4 times with the viewer's "dumb" questions. At least one Boltu line is `confused` or `blown`.
5. Payoff: Boltu `"mood": "aha"` with `"visual": {"type": "aha", "text": "<KEYWORD>!"}` ("ওহহহ! বুঝছি!").
6. Last line: Ifthy with `"visual": {"type": "outro", "next": "<next topic>", "series": "Session N/100"}`.

## scene.json rules
- `{"session": N, "total": 100, "title": "…", "lines": [{"speaker": "ifthy"|"boltu", "text": "…", "visual"?: {...}, "mood"?: "timid"|"happy"|"confused"|"blown"|"aha", "shot"?: "column"|"podcast"|"ifthyZoom"|"pip"|"boltuBig"|"hang"|"hero"}]}`
- 10–16 lines; Ifthy 5–8, Boltu 4–7. Each line ≤ 90 characters, ≤ 2 `*keywords*` (single words only).
- Estimated length 40–62 s (≈ 0.075 s per character + 0.6 s per line + 1.8 s sting).
- A new `visual` at least every 3 lines. Only existing visual types: `question`, `aha`, `title`, `bulbs`, `combos`, `torchStory`, `text`, `binaryRain`, `outro`. If the topic needs a new visual, say so and propose it separately — never invent a type.
- Leave `shot` out unless a moment really needs a specific camera shot.

## Voice
- Banglish: Bangla sentences, English technical terms. Spoken style, short, playful, never condescending.
- Boltu: naughty, impatient, easily amazed — "ওহহহ!", "ওরে বাবা!", "মানে?", "তাহলে…?". Calls him "Ifthy bhaiya".
- Technical accuracy first. One idea per episode. CS50 may inspire topic order only — never copy its content. No copyrighted characters.

## Outputs
1. `scene.json` as above.
2. `script.md`: recording guide — Ifthy's lines (numbered, in order), Boltu's lines (numbered, with emotion hints), the full conversation table with what's on screen, and a YouTube/Facebook post caption with hashtags (#computerscience #banglatech #timenAI …).
3. `notes.md` (English, for Ifthy's GitHub portfolio): TL;DR, key ideas, worked example, a small exercise, `## What I learned` left blank for Ifthy, references.
4. `code/` example if the topic involves code (small, runnable, commented).

## Before finishing
- If the repo is available, run `npm run validate -- <series> NNN` and fix every error.
- Check every line in `script.md` matches `scene.json` word for word.
- List any facts you're unsure about for human review.