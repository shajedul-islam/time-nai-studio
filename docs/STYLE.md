# time nAI — Style Guide

## Look: "paper lab"
- Cream paper background `#F7F5F0`, ink `#1F1F1F`, one accent: terracotta `#D4683F`. Peach `#F3DCD0` for highlights.
- Flat line-art illustrations, thick ink outlines, soft grey drop shadow under cards.
- Monospace uppercase tags for labels/counters: `SESSION 001/100`, `2 BULBS 4/4`, `SECRET CODE`.
- Fonts: Hind Siliguri (Bangla + Latin text), JetBrains Mono (tags, numbers, code).
- Format: 1080×1920, 30 fps, 45–60 s (long episodes up to 2:40, see `docs/EPISODE_SPEC.md`). Bottom third stays clear (platform buttons/description).

## Captions
- 1–3 words at a time, appearing word by word, centred at y≈1250.
- Spoken words turn grey, current word bold black.
- **Keywords** (`*asterisks*` in scene.json) sit in a peach box with orange corner handles. Max 2 per line.
- A speaker tag above: `BOLTU` (yellow) or `IFTHY BHAIYA` (teal).

## Camera / staging ("shots")
Every line cuts to a new shot; never the same shot twice in a row. Characters spring, hop and flip between spots;
the frame punch-zooms on every cut. Shots: `column`, `podcast`, `ifthyZoom`, `pip`, `boltuBig`, `hang`, `hero`.
Chosen automatically (`src/staging.ts`); override per line with `"shot": "..."` only when a moment really needs it.

## Motion
- Visuals enter with varying moves (pop / slide up / left / right), bouncy overshoot, slow push-in.
- Nothing is ever fully still: blinking, bobbing, breathing zoom on Ifthy's card.

## Sound
- Auto SFX from the timeline: whoosh on cuts, click for bulbs, torches and room switches, pop for reveals, ding/ting for payoffs.
- The "ting" when Boltu's bulb fully lights is the channel's signature sound.
- Music optional, very quiet (`public/music/bg.mp3`).

## Editorial voice
- Banglish: Bangla sentences, English technical terms (bit, binary, loop, function…).
- Friendly, playful, never condescending. Each line ≤ 90 characters (split longer thoughts across lines).
- **Conversation style: follow `docs/CONVERSATION.md`.** In short: Ifthy talks like a warm older brother (তুই),
  in full natural sentences; every step is said out loud (example → what it shows → the real term); no "=", "+", "→"
  in spoken lines; Boltu guesses, objects and reacts in full sentences; too long → cut an idea or split, never compress.

## Real-life scenes on screen
- **Show the real-life scene, as literally as possible.** When a line talks about something from everyday life
  (a room, a switchboard, a fan, a restaurant kitchen, a tea stall), the animation shows that actual thing, drawn in the
  paper-lab style, and it changes with the dialogue (switch flips → the fan starts spinning). Abstract cards (bulbs,
  numbers, text) are only for the abstract part: the numbers, the terms, the sums.
- If the scene doesn't exist as a visual yet, list it under "Visuals needed" in `script.md`; a separate `template` change
  builds it before the episode is rendered. Don't substitute generic bulbs or emoji for a real-world object.
- Each episode teaches ONE idea through ONE everyday analogy that matches its structure (see `docs/ANALOGIES.md`).
  Questions first: provoke the viewer's question, answer it inside the analogy, then name the real term.
- End with a next-episode teaser that makes people follow.
