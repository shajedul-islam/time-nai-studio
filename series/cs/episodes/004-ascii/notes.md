# Session 004 — ASCII: How Letters Become Numbers

📺 Video: _YouTube link_ · _Facebook link_

## TL;DR
Computers only store numbers, so text works through an **agreed list** that maps each character to a number. The classic list is **ASCII** (American Standard Code for Information Interchange, first standardised in 1963). `'A'` = 65, `'B'` = 66, `'a'` = 97, `'0'` = 48, and a space = 32. ASCII uses 7 bits (128 codes, 0–127), so every character fits in one byte.

## The analogy: the class register (হাজিরা খাতা)
At roll call the teacher doesn't call names, only numbers, and everyone knows who "roll 1" is because the whole class follows the same register. ASCII is the computer's register: every character has a fixed number, every computer uses the same list, and that number is what's stored (as a byte of 0s and 1s). When the screen shows text, it looks each number up and draws the matching letter.

## Key ideas
1. **Encoding = an agreement.** The number 65 isn't "naturally" A; everyone agreed it would be.
2. **ASCII ranges:**
   | Codes | What |
   |---|---|
   | 0–31, 127 | control characters (newline = 10, tab = 9) |
   | 32 | space |
   | 48–57 | digits `'0'`–`'9'` |
   | 65–90 | `'A'`–`'Z'` |
   | 97–122 | `'a'`–`'z'` |
3. **Lowercase = uppercase + 32.** `'a' - 'A' == 32`, which is exactly one bit (bit 5): `A` = `01000001`, `a` = `01100001`. The 1967 revision placed lowercase so that this works.
4. **Reading 65 as bits** (Sessions 001–002): place values 128, 64, 32, 16, 8, 4, 2, 1 → 65 = 64 + 1 → `01000001`.
5. **The digit '7' is not the number 7.** `'7'` is 55, and `'7' - '0' == 7`.
6. **Worked example:** `"HI"` is stored as `72 73` = `01001000 01001001`.
7. **History:** ASCII was approved as a US standard on 17 June 1963 (ASA X3.4-1963). That first version had **no lowercase letters**; they were added in the **1967** revision.
8. **Limit:** 128 codes is only enough for English. Bangla, emoji and other scripts need **Unicode** (next session).

## Where the analogy breaks
- Roll numbers usually start at 1 and follow seating or merit; ASCII starts at 0, and its first 32 codes aren't characters at all but control signals (newline, tab, …).
- A teacher picks roll numbers freely; ASCII's layout was designed on purpose — digits in a row, letters in a row, upper and lower case one bit apart — so programs can do arithmetic on characters.
- One class register serves one class; ASCII is the same list on (almost) every computer, which is exactly why text can move between machines.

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
- ASCII history (1963 standard, 1967 lowercase): https://www.britannica.com/technology/ASCII · NIST, "Code for Information Interchange — ASCII": https://nvlpubs.nist.gov/nistpubs/sp958-lide/html/172-173.html
- ASCII table and the 32 / bit-5 case difference: https://man.archlinux.org/man/ascii.7 · https://blog.cloudflare.com/the-oldest-trick-in-the-ascii-book
- `man ascii` on Linux/macOS prints the full table
- Harvard CS50x, Week 1–2 (inspiration for topic order): https://cs50.harvard.edu/x/
