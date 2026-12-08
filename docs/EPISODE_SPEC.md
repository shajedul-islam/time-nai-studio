# Episode spec — how to write `series/<id>/episodes/NNN-slug/`

Each episode folder contains:
- `scene.json` — the conversation (source of truth for the video)
- `script.md` — recording guide: Ifthy's lines, Boltu's lines, post caption, and an `## Analogy` section (one sentence + mapping table)
- `notes.md` — English write-up for Ifthy's GitHub portfolio (repo named in `series.json` → `notesRepo`) (TL;DR, key ideas, example, `## Where the analogy breaks`, exercise, "what I learned" left for Ifthy)
- `code/` — small runnable example if the topic has code

## Episode structure (always)
1. **Cold open** — line 1 is Boltu, `"mood": "timid"`, `visual: {"type": "question"}`, asking the episode's question.
   (Some episodes may invert: Ifthy asks Boltu a quiz question — still a `question` visual.)
2. **Sting** — inserted automatically after line 1. Don't write it.
3. **Analogy** — one everyday Bangladeshi scene with the same structure as the concept (method and bank: `docs/ANALOGIES.md`).
   Reuse a shared analogy (e.g. the restaurant for systems topics) when it fits.
4. **Question ladder** — each Ifthy answer raises the next question, and Boltu asks it. Ifthy answers inside the
   analogy first, then names the real term. Each line has a clear visual. Boltu interrupts 2–4 times (more in long episodes).
   At least one Boltu line is `confused` or `blown`.
5. **Payoff** — Boltu line with `"mood": "aha"` and `visual: {"type": "aha", "text": "<KEYWORD>!"}`.
6. **Teaser** — last line is Ifthy with an `outro` visual naming the next episode.

## Length: standard or long
- **Standard (default): 45–60 s.** Most topics. Short videos get finished, and completion drives reach.
- **Long: 60 s – 2:40**, when the topic needs a full, natural explanation (`docs/CONVERSATION.md`). Set `"long": true`
  in `scene.json` and say in `script.md` (and in your reply) why it's long. Don't pad a topic to fill the time.
- **Hard cap: 2:40** for the final render. YouTube Shorts allow up to 3 min. Facebook: the Reels API may refuse videos
  over 90 s — test with a manual upload; the fallback is posting as a regular Page video.

## scene.json rules (enforced by `npm run validate`)
- Standard: 10–16 lines total; Ifthy 5–8 lines, Boltu 4–7 lines.
- Long (`"long": true`): 14–30 lines; Ifthy 7–22, Boltu 4–11. Boltu still interrupts often. In long episodes, use 2–3 "mini aha" check-ins rather than one long lecture.
- Each line ≤ 90 characters; ≤ 2 `*keywords*` per line.
- Estimated length: standard 40–62 s, long 55–150 s (the estimate leaves room for pauses and real speech; `npm run render` warns if the real narration goes over 2:40).
- A new `visual` at least every 3 lines.
- Only visual types implemented in `src/beats/BeatView.tsx`: `question`, `aha`, `title`, `bulbs`, `combos`,
  `torchStory`, `room`, `roomGrid`, `text`, `binaryRain`, `outro`. Need a new one? Build it as a separate `template` change (its own commit) — don't fake it.
- Line `text` is exactly what gets recorded; `script.md` must list the same lines in the same order.

## Fact-checking (every episode)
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

## Writing tips
- Banglish, spoken style. Read it out loud — if you run out of breath, split the line.
- **Conversation style: follow `docs/CONVERSATION.md`.** In short: Ifthy talks like a warm older brother (তুই),
  in full natural sentences; every step is said out loud (example → what it shows → the real term); no "=", "+", "→"
  in spoken lines; Boltu guesses, objects and reacts in full sentences; too long → cut an idea or split, never compress.
- **Real-life references are shown as the real scene** (the actual room, switchboard, fan), changing with the dialogue —
  see "Real-life scenes on screen" in `docs/STYLE.md`.
- One idea per episode. Cut anything that doesn't serve the payoff.
- Boltu's questions = the viewer's questions.
