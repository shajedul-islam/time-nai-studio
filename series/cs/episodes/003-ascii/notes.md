# Session 003 — ASCII: How Letters Become Numbers

📺 Video: _YouTube link_ · _Facebook link_

## TL;DR
Computers only store numbers, so text works through an **agreed list** that maps each character to a number. The classic list is **ASCII** (American Standard Code for Information Interchange, 1963). `'A'` = 65, `'B'` = 66, `'a'` = 97, `'0'` = 48, and a space = 32. ASCII uses 7 bits (128 codes, 0–127), so every character fits in one byte.

## The story
Rafi and Mitu (from Session 001) now want to send their *names* by torch. A torch can't show letters, so they agree on a list: 1 flash = A, 2 = B, 3 = C … Both sides use the same list, so the flashes become letters. ASCII is that list for computers, and every computer agrees on it.

## Key ideas
1. **Encoding = an agreement.** The number 65 isn't "naturally" A. Everyone just agreed it would be.
2. **ASCII ranges:**
   | Codes | What |
   |---|---|
   | 0–31, 127 | control characters (newline = 10, tab = 9) |
   | 32 | space |
   | 48–57 | digits `'0'`–`'9'` |
   | 65–90 | `'A'`–`'Z'` |
   | 97–122 | `'a'`–`'z'` |
3. **Lowercase = uppercase + 32.** `'a' - 'A' == 32`, which is a single bit (bit 5) of difference.
4. **The digit '7' is not the number 7.** `'7'` is 55, and `'7' - '0' == 7`.
5. **Worked example:** `"HI"` is stored as `72 73`, which is `01001000 01001001` in binary.
6. **Limit:** 128 codes is only enough for English. Bangla, emoji and other scripts need **Unicode** (next session).

## Try it
**Exercise:**
1. Decode the bytes `67 83 50 48`. (Hint: one of them is a digit character.)
2. Without a table, what is the code for `'z'`? (Use `'a'` = 97.)
3. Write a C function that turns a lowercase letter into uppercase using only arithmetic.

## Code
See [`code/ascii.c`](code/ascii.c). In C a `char` *is* a small number, so `printf("%d", 'A')` prints 65.
Compile and run: `gcc ascii.c -o ascii && ./ascii`

## What I learned / found tricky
_Ifthy: write 2–3 lines in your own words here before committing._

## References
- ASCII: https://en.wikipedia.org/wiki/ASCII
- `man ascii` on Linux/macOS prints the full table
- Harvard CS50x, Week 1–2 (inspiration for topic order): https://cs50.harvard.edu/x/
