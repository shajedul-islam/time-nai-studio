---
name: "time-nai-episode-writer"
description: "Write a new time nAI episode (Banglish explainer Short with Ifthy bhaiya and Boltu, any series) as scene.json + script.md + notes.md in the house style and episode spec."
---

# time nAI episode writer

time nAI ("টাইম নাই? আসো সহজে শেখাই!") is a Banglish explainer Shorts/Reels channel, organised in series (categories); the first series is `cs` (Computer Science). Each episode is a conversation between **Ifthy bhaiya** (real 1st-year CS student, on camera) and **Boltu** (cartoon kid with a light-bulb head and a white diaper as the bulb base, teal necktie). The video is rendered by a Remotion template in the `time-nai-studio` repo; an episode is just data in `series/<series>/episodes/NNN-slug/`.

If the repo is available, read `CLAUDE.md`, `docs/STYLE.md`, `docs/BOLTU.md`, `docs/EPISODE_SPEC.md`, `docs/CONVERSATION.md`, `docs/ANALOGIES.md`, `docs/LESSONS.md` and `series/cs/episodes/001-binary-bulbs/` first — they override this file. Otherwise follow the rules below.

## Inputs
- Series id (default `cs`), episode number and topic (from `series/<series>/curriculum.yaml`), and the next topic for the teaser. Series settings are in `series/<series>/series.json`.

## Episode structure (always)
1. Line 1: Boltu, `"mood": "timid"`, `"visual": {"type": "question", "text": "?"}` — asks the episode's question ("Ifthy bhaiya… …?").
2. The sting is inserted automatically after line 1 — do not write it.
3. ONE everyday Bangladeshi analogy whose structure matches the concept (restaurant, tea stall, bazar, class, cricket…). Check `docs/ANALOGIES.md` first and reuse a shared analogy (e.g. the restaurant for processes, threads, cores, RAM, requests, scaling) when it fits.
4. Question ladder: the cold open provokes a real viewer question; each Ifthy answer raises the next question and Boltu asks it. Ifthy answers inside the analogy first, then names the real term. Ifthy explains in natural, fully explained lines (see `docs/CONVERSATION.md`), each with a visual; Boltu interrupts, guesses or objects 2–4 times with the viewer's "dumb" questions. At least one Boltu line is `confused` or `blown`.
5. Payoff: Boltu `"mood": "aha"` with `"visual": {"type": "aha", "text": "<KEYWORD>!"}` ("ওহহহ! বুঝছি!").
6. Last line: Ifthy with `"visual": {"type": "outro", "next": "<next topic>", "series": "Session N/100"}`.

## scene.json rules
- `{"session": N, "total": 100, "title": "…", "long"?: true, "lines": [{"speaker": "ifthy"|"boltu", "text": "…", "visual"?: {...}, "mood"?: "timid"|"happy"|"confused"|"blown"|"aha", "shot"?: "column"|"podcast"|"ifthyZoom"|"pip"|"boltuBig"|"hang"|"hero"}]}`
- Default to a **standard** episode: 10–16 lines; Ifthy 5–8, Boltu 4–7. If the topic needs more than 60 s for a full, natural explanation, add `"long": true` and use 14–30 lines (Ifthy 7–22, Boltu 4–11), with a line in `script.md` saying why it's long. Each line ≤ 90 characters, ≤ 2 `*keywords*` (single words only).
- Estimated length: standard 40–62 s, long 55–150 s (hard cap 2:40 on the real render) (≈ 0.075 s per character + 0.6 s per line + 1.8 s sting).
- A new `visual` at least every 3 lines. Only existing visual types: `question`, `aha`, `title`, `bulbs`, `combos`, `torchStory`, `room`, `roomGrid`, `text`, `binaryRain`, `outro`. If the topic needs a new visual, say so and propose it separately — never invent a type.
- Leave `shot` out unless a moment really needs a specific camera shot.

## Voice
- Banglish: Bangla sentences, English technical terms. Spoken, warm, playful, never condescending.
- Boltu: naughty, impatient, easily amazed — "ওহহহ!", "ওরে বাবা!", "মানে?", "তাহলে…?". Calls him "Ifthy bhaiya".
- **Conversation style: follow `docs/CONVERSATION.md`.** In short: Ifthy talks like a warm older brother (তুই),
  in full natural sentences; every step is said out loud (example → what it shows → the real term); no "=", "+", "→"
  in spoken lines; Boltu guesses, objects and reacts in full sentences; too long → cut an idea or split, never compress.
- The rhythm: Boltu asks → Ifthy brings it into the everyday scene → simplest fact → "বল তো?" and Boltu tries →
  "একদম ঠিক!" / "ভালো প্রশ্ন!" + one more step → example, what it shows, real term → objections answered with a
  counterexample → "এবার আসল কথা" → Boltu's aha restates the insight in his own words → "ঠিক ধরেছিস!" + teaser.
- **Show the real-life scene, as literally as possible.** When a line talks about something from everyday life
  (a room, a switchboard, a fan, a restaurant kitchen, a tea stall), the animation shows that actual thing, drawn in the
  paper-lab style, and it changes with the dialogue (switch flips → the fan starts spinning). Abstract cards (bulbs,
  numbers, text) are only for the abstract part: the numbers, the terms, the sums.
- If the scene doesn't exist as a visual yet, list it under "Visuals needed" in `script.md`; a separate `template` change
  builds it before the episode is rendered. Don't substitute generic bulbs or emoji for a real-world object.
- Technical accuracy first. One idea per episode. CS50 may inspire topic order only — never copy its content. No copyrighted characters.

## Fact-checking (every episode, before writing lines)
- **Research every technical claim before it goes in a line**: numbers, dates, history, "X happens because Y".
  Use reliable sources: standards bodies (NIST, IEC, IEEE), official documentation, textbooks, museum/archive pages,
  established references. A blog or forum alone is not enough for a number we say on camera.
- **Don't take any premise on trust, including the owner's or the request's.** If an idea in the request is inaccurate
  or oversimplified, say so plainly, explain what's actually true, and propose a correct version before writing it.
- **Get the cause right.** "Old photos were blurry because of X": check whether X is the main cause, one of several,
  or wrong. Name the real causes; don't credit one factor with what several did.
- **Keep facts in their own context.** A fact about old computer screens is not a fact about old phone photos.
- **Prefer what you can source.** If a number can't be verified, drop it or say "প্রায়/মোটামুটি" with a sourced range.
- `script.md` gets a `## Fact check` table: every claim in the dialogue → the source that confirms it.
  Anything unverified is listed for the owner to check (in your reply, or the PR once PRs are back).

## Outputs
1. `scene.json` as above.
2. `script.md`: recording guide — Ifthy's lines (numbered, in order), Boltu's lines (numbered, with emotion hints), the full conversation table with what's on screen, an `## Analogy` section (one sentence + mapping table: analogy → real concept), a `## Fact check` table (claim → source), and a YouTube/Facebook post caption with hashtags (#computerscience #banglatech #timenAI …).
3. `notes.md` (English, for Ifthy's GitHub portfolio): TL;DR, key ideas, worked example, `## Where the analogy breaks`, a small exercise, `## What I learned` left blank for Ifthy, references.
4. `code/` example if the topic involves code (small, runnable, commented).

## Before finishing
- If the repo is available, run `npm run validate -- <series> NNN` and fix every error.
- Check every line in `script.md` matches `scene.json` word for word.
- Read every line aloud: would a person really say it like this to a younger brother? Is every step explained, with no symbols in the spoken text?
- Does every real-life reference have a matching real-life scene on screen (or a "Visuals needed" entry)?
- Check the analogy: does every part map to the real concept, and does it never make a fact wrong?
- If you used a new analogy, add it to the bank in `docs/ANALOGIES.md`.
- Every technical claim is in the `## Fact check` table with a reliable source; nothing taken on trust from the request.
- List any facts you're unsure about for human review.