# Session 001 — Binary: How Computers Represent Everything with ON and OFF

📺 Video: _YouTube link_ · _Facebook link_

## TL;DR
A computer's hardware only distinguishes two states — electricity ON or OFF. We write these as **1** and **0**. One such value is a **bit**. With *n* bits you can represent **2ⁿ** different patterns, and by giving each position a place value (… 8, 4, 2, 1) we can represent any whole number.

## The story
Two kids in neighbouring buildings have no phones, but want to plan tomorrow's cricket. They agree on a code: 1 torch flash = "play tomorrow?", 2 = "yes!", 3 = "no, exam". With two torches they could send 4 different messages (00, 01, 10, 11). That is exactly how computers work — they agree on what patterns of ON/OFF mean.

## Key ideas
1. **Bit** = binary digit, a single 0 or 1.
2. **Combinations double** with each added bit: 1 bit → 2, 2 bits → 4, 3 bits → 8, 8 bits → 256.
3. **Place values** in binary are powers of 2 (right to left): 1, 2, 4, 8, 16 …
   Decimal works the same way with powers of 10 (1, 10, 100 …).
4. **Example:** `101₂ = 1×4 + 0×2 + 1×1 = 5₁₀`
5. Everything else — text, images, sound, video — is built on top of this by *agreeing* on what patterns mean (next sessions: ASCII, Unicode, RGB).

## Try it
| Binary | Decimal |
|---|---|
| 000 | 0 |
| 011 | 3 |
| 110 | 6 |
| 111 | 7 |

**Exercise:** What is `1010` in decimal? What's the largest number 4 bits can hold?

## Code
See [`code/binary.py`](code/binary.py) — converts binary ↔ decimal by hand (no built-ins) and checks against Python's `int(x, 2)`.

## What I learned / found tricky
_Ifthy: write 2–3 lines in your own words here before committing._

## References
- Harvard CS50x, Week 0 (inspiration for topic order) — https://cs50.harvard.edu/x/
