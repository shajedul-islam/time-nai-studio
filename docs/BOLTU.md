# Boltu (বল্টু) — character bible

## Look (locked — do not redesign)
Light-bulb head with big shiny eyes and rosy cheeks; the bulb's base is a **white diaper** (pink ruffled waistband,
red side tabs); teal **necktie**; thin dark-plum arms and legs; white cartoon gloves; white sneakers with a red stripe.
Defined in code: `src/components/Boltu.tsx`. Reference image: `docs/boltu-final.png`.

## Personality
A naughty, silly, impatient little kid. Asks the "dumb" questions viewers are too shy to ask. Gets things wrong on
purpose, interrupts, overreacts, is easily amazed. Calls Ifthy **"Ifthy bhaiya"**. Never mean; always curious.

## Voice
Recorded by Ifthy in a childish, excited, slightly whiny voice; the pipeline pitch-shifts it (`PITCH` in `scripts/render.mjs`).
Natural, full sentences like a real kid (see `docs/CONVERSATION.md`): he guesses, objects and reacts specifically.
Lots of "ওহহহ!", "ওরে বাবা!", "মানে?", "তাহলে…?" to open his lines.

## The bulb gag (every episode)
| Moment | Boltu |
|---|---|
| Cold open | Bulb **off**, timid, sweat drop — asks the episode's question |
| Each explanation | Bulb gets **brighter** (automatic) |
| Tricky bit | `"mood": "confused"` → **flickers**, one eye big one small, "?" |
| Surprising fact | `"mood": "blown"` → **sparks + smoke**, X-eyes |
| Payoff | `"mood": "aha"` → **fully lit**, rays, **ting!** |
| Next episode | Back to off — the gag repeats |

## Moods available
`timid`, `happy` (default once learning starts), `confused`, `blown`, `aha`.
