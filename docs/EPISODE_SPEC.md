# Episode spec — how to write `series/<id>/episodes/NNN-slug/`

Each episode folder contains:
- `scene.json` — the conversation (source of truth for the video)
- `script.md` — recording guide: Ifthy's lines, Boltu's lines, post caption
- `notes.md` — English write-up for Ifthy's GitHub portfolio (repo named in `series.json` → `notesRepo`) (TL;DR, key ideas, example, exercise, "what I learned" left for Ifthy)
- `code/` — small runnable example if the topic has code

## Episode structure (always)
1. **Cold open** — line 1 is Boltu, `"mood": "timid"`, `visual: {"type": "question"}`, asking the episode's question.
   (Some episodes may invert: Ifthy asks Boltu a quiz question — still a `question` visual.)
2. **Sting** — inserted automatically after line 1. Don't write it.
3. **Story / analogy** — a relatable Bangladeshi everyday situation that contains the idea.
4. **Concept** — Ifthy explains in 3–6 short lines, each with a clear visual. Boltu interrupts 2–4 times.
   At least one Boltu line is `confused` or `blown`.
5. **Payoff** — Boltu line with `"mood": "aha"` and `visual: {"type": "aha", "text": "<KEYWORD>!"}`.
6. **Teaser** — last line is Ifthy with an `outro` visual naming the next episode.

## scene.json rules (enforced by `npm run validate`)
- 10–16 lines total; Ifthy 5–8 lines, Boltu 4–7 lines.
- Each line ≤ 90 characters; ≤ 2 `*keywords*` per line.
- Estimated length 40–62 seconds.
- A new `visual` at least every 3 lines.
- Only visual types implemented in `src/beats/BeatView.tsx`: `question`, `aha`, `title`, `bulbs`, `combos`,
  `torchStory`, `text`, `binaryRain`, `outro`. Need a new one? Open a separate `template` PR — don't fake it.
- Line `text` is exactly what gets recorded; `script.md` must list the same lines in the same order.

## Writing tips
- Banglish, spoken style. Read it out loud — if you run out of breath, split the line.
- One idea per episode. Cut anything that doesn't serve the payoff.
- Boltu's questions = the viewer's questions.
