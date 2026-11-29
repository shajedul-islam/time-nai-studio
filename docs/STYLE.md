# time nAI — Style Guide

## Look: "paper lab"
- Cream paper background `#F7F5F0`, ink `#1F1F1F`, one accent: terracotta `#D4683F`. Peach `#F3DCD0` for highlights.
- Flat line-art illustrations, thick ink outlines, soft grey drop shadow under cards.
- Monospace uppercase tags for labels/counters: `SESSION 001/100`, `2 BULBS 4/4`, `SECRET CODE`.
- Fonts: Hind Siliguri (Bangla + Latin text), JetBrains Mono (tags, numbers, code).
- Format: 1080×1920, 30 fps, 45–60 s. Bottom third stays clear (platform buttons/description).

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
- Auto SFX from the timeline: whoosh on cuts, click for bulbs/torches, pop for reveals, ding/ting for payoffs.
- The "ting" when Boltu's bulb fully lights is the channel's signature sound.
- Music optional, very quiet (`public/music/bg.mp3`).

## Editorial voice
- Banglish: Bangla sentences, English technical terms (bit, binary, loop, function…).
- Friendly, playful, never condescending. Short lines (≤ 90 characters).
- Each episode teaches ONE idea, through a relatable Bangladeshi story or analogy first, then the real concept.
- End with a next-episode teaser that makes people follow.
