# Session 004 — Letter কীভাবে number হয়? (ASCII)

**Format:** Boltu asks → sting (*টাইম নাই? আসো সহজে শেখাই!*) → Ifthy bhaiya explains with Boltu interrupting → Boltu's bulb goes fully on (ting!) · **~2:10 (long episode)**

**Why this is a long episode:** the idea (letters are numbers by agreement) needs the classroom analogy told step by step, plus turning 65 into bits with the switchboard from Sessions 001–002 — all in natural speech (`docs/CONVERSATION.md`).

## How to record (2 files, ~20 min total)

**General:** quiet room, phone 30–50 cm away, read naturally — like explaining to your younger brother. If you change a line, update the same line in `scene.json`.
**Length:** the hard cap is **2:40**. Read the whole script aloud once with a timer before recording.

### 1. `face.mp4` — Ifthy on camera (phone **vertical**, eye level, light in front)
1. Start recording, **smile silently at the camera for 3 seconds**.
2. Say **only Ifthy's lines below**, in order, with a **1-second pause** between lines.

### 2. `boltu.m4a` — Boltu's voice (audio only)
1. Say **only Boltu's lines below**, in order, with a **1-second pause** between lines.
2. Childish, excited, slightly whiny voice — the pipeline pitches it up.

Put both files in this folder and run `npm run render -- cs 004`. Expected: Ifthy 16 lines, Boltu 6.

**Pronunciation tips:** "ASCII" = "অ্যাস্কি". "0 1 0 0 0 0 0 1" = digit by digit, "জিরো ওয়ান জিরো জিরো জিরো জিরো জিরো ওয়ান". "HI" = "এইচ আই".

## Analogy
The class register (হাজিরা খাতা): at roll call the teacher calls numbers, not names, and everyone knows who each number is because the whole class follows the same register. ASCII is the computer's register for letters.

| Analogy | Real concept |
|---|---|
| A student | A character (A, b, 7, !) |
| Roll number | The character's code (A = 65) |
| The class register everyone follows | The ASCII standard every computer uses |
| Calling "roll 1" and Rafi stands up | The screen reads 65 and draws "A" |
| A student who isn't in this class's register | A Bangla letter: not in ASCII (→ Unicode, next session) |

## Ifthy's lines (16)
1. ভালো প্রশ্ন! উত্তরটা বুঝতে চল তোর স্কুলের ক্লাসে যাই। হাজিরার সময় টিচার কী করেন?
2. একদম! টিচার নাম না ডেকে নম্বর ডাকেন, আর সবাই জানে কোন নম্বর মানে কে।
3. কারণ পুরো ক্লাস একটা হাজিরা খাতা মেনে চলে। কোন নম্বরে কে, সেটা আগে থেকেই ঠিক করা।
4. Computer-ও অক্ষর রাখে ঠিক এভাবে। প্রতিটা অক্ষরের জন্য একটা নম্বর ঠিক করা আছে।
5. সেই নম্বরটাই byte-এ 0 আর 1 দিয়ে রাখা হয়। আর computer-এর এই হাজিরা খাতার নাম ASCII।
6. বড় হাতের A-এর নম্বর 65, B-এর 66, C-এর 67 — এভাবে একে একে Z পর্যন্ত।
7. আর ছোট হাতের a-এর নম্বর 97। বড় আর ছোট হাতের একই অক্ষরের ফারাক সবসময় 32।
8. আগের পর্বের ৮টা switch-এর বড় switchboard মনে কর।
9. এবার ডান দিক থেকে switch-গুলোর দাম 1, 2, 4, 8, 16, 32, 64 আর 128।
10. 65 মানে 64 আর 1। তাই শুধু 64 আর 1-এর switch দুটো ON, বাকি সব OFF।
11. লিখলে হয় 0 1 0 0 0 0 0 1। Computer-এর ভিতরে A আসলে এটাই।
12. ঠিক তাই। তুই HI লিখলে ভিতরে থাকে দুইটা নম্বর — 72 আর 73।
13. Screen সেই নম্বর দেখে, খাতা মিলিয়ে, আবার অক্ষরটা এঁকে দেখায়।
14. ASCII বানানো হয়েছিল ১৯৬৩ সালে, ইংরেজি লেখার জন্য। এতে ঘর আছে মোট 128টা।
15. ঠিক ধরেছিস! কিন্তু বাংলা ক-এর তো ASCII-তে কোনো নম্বর নেই।
16. তাহলে computer বাংলা লেখে কীভাবে? পরের পর্বে দেখাবো। Follow করে রাখিস!

## Boltu's lines (6)
1. Ifthy bhaiya, computer তো শুধু 0 আর 1 রাখে। তাহলে keyboard-এ A চাপলে সেটা রাখে কীভাবে? 🤔 *(curious)*
2. রোল নম্বর ডাকেন! রোল এক বললে রাফি দাঁড়ায়, রোল দুই বললে আমি। *(proud, knows this one)*
3. তাহলে A-এর রোল নম্বর কত? *(impatient)*
4. কিন্তু 65 তো একটা সংখ্যা! সেটা 0 আর 1 হয় কীভাবে? *(confused)*
5. ওরে বাবা! তাহলে আমি যা type করি, সব আসলে নম্বর! 🤯 *(shocked)*
6. ওহহহ! তার মানে computer-এর কাছে প্রতিটা অক্ষর আসলে একটা রোল নম্বর! 💡 *(super happy — the payoff!)*

## Full conversation (for reference)
| # | Who | Line | On screen |
|---|---|---|---|
| 1 | Boltu | Ifthy bhaiya, computer তো শুধু 0 আর 1 রাখে… | Big Boltu, "A?" |
| — | sting | টাইম নাই? আসো সহজে শেখাই! | logo, ting |
| 2 | Ifthy | ভালো প্রশ্ন!… তোর স্কুলের ক্লাসে যাই… | "ক্লাসের হাজিরা" *(placeholder: classroom, teacher with register)* |
| 3 | Boltu | রোল নম্বর ডাকেন!… | (same) |
| 4 | Ifthy | একদম! টিচার নাম না ডেকে নম্বর ডাকেন… | "রোল ১ → রাফি · রোল ২ → Boltu" *(placeholder: students standing when called)* |
| 5 | Ifthy | কারণ পুরো ক্লাস একটা হাজিরা খাতা মেনে চলে… | "হাজিরা খাতা" *(placeholder: open register, number ↔ name)* |
| 6 | Ifthy | Computer-ও অক্ষর রাখে ঠিক এভাবে… | (same) |
| 7 | Ifthy | সেই নম্বরটাই byte-এ… ASCII। | "ASCII — computer-এর হাজিরা খাতা" |
| 8 | Boltu | তাহলে A-এর রোল নম্বর কত? | (same) |
| 9 | Ifthy | বড় হাতের A-এর নম্বর 65… | "A 65 · B 66 · C 67 … Z 90" |
| 10 | Ifthy | আর ছোট হাতের a-এর নম্বর 97… 32। | "a 97 · b 98 … z 122", "ছোট − বড় = 32" |
| 11 | Boltu | কিন্তু 65 তো একটা সংখ্যা!… | (same) Boltu confused |
| 12 | Ifthy | আগের পর্বের ৮টা switch-এর… | "৮টা switch = ১ byte" *(placeholder: 8-switch board)* |
| 13 | Ifthy | এবার ডান দিক থেকে switch-গুলোর দাম… | "128 64 32 16 8 4 2 1" *(placeholder: price tags on the 8 switches)* |
| 14 | Ifthy | 65 মানে 64 আর 1… | "64 + 1 = 65" *(placeholder: only the 64 and 1 switches ON)* |
| 15 | Ifthy | লিখলে হয় 0 1 0 0 0 0 0 1… | "A = 65 · 01000001" |
| 16 | Boltu | ওরে বাবা!… | (same) Boltu mind blown |
| 17 | Ifthy | ঠিক তাই। তুই HI লিখলে… | "H I = 72 73" |
| 18 | Ifthy | Screen সেই নম্বর দেখে… | (same) |
| 19 | Ifthy | ASCII বানানো হয়েছিল ১৯৬৩ সালে… | "১৯৬৩ · ASCII: 128টা ঘর" |
| 20 | Boltu | ওহহহ!… রোল নম্বর! | Big Boltu, "ASCII!", ting |
| 21 | Ifthy | ঠিক ধরেছিস! কিন্তু বাংলা ক-এর… | (same) |
| 22 | Ifthy | তাহলে computer বাংলা লেখে কীভাবে?… | Next episode card (Unicode) |

**Visuals needed before rendering (separate `template` commit):** a classroom with the teacher calling roll numbers and students standing up (lines 2–5); an 8-switch board with price tags 128 … 1 where only 64 and 1 switch ON (lines 12–14; same 8-switch board as Session 002). The cards in the table are placeholders only.

## Fact check
| Claim in the dialogue | Source |
|---|---|
| Computers store characters as agreed numbers; ASCII is such a list | ASCII — Britannica https://www.britannica.com/technology/ASCII |
| A = 65, B = 66, C = 67, Z = 90; a = 97, z = 122 | ascii(7) man page https://man.archlinux.org/man/ascii.7 |
| Lowercase is always uppercase + 32 (one bit, bit 5) | ascii(7); Cloudflare, "The oldest trick in the ASCII book" https://blog.cloudflare.com/the-oldest-trick-in-the-ascii-book |
| 65 = 64 + 1 = 01000001 (place values 128 … 1) | Arithmetic |
| "HI" is stored as 72, 73 | ascii(7) |
| The screen looks up the number and draws the matching letter | Simplified description of character encoding → font glyph rendering (stated as a simplification in notes.md) |
| ASCII was first standardised in 1963 (ASA X3.4-1963), for English | NIST, "Code for Information Interchange — ASCII" https://nvlpubs.nist.gov/nistpubs/sp958-lide/html/172-173.html; Britannica |
| ASCII has 128 codes (7 bits) | NIST; ascii(7) |
| Bangla letters have no ASCII code | ASCII covers only codes 0–127 (English letters, digits, symbols, controls); Bangla is in Unicode's Bengali block |

Not said in the video but in notes.md: the 1963 version had no lowercase letters — they were added in 1967.

## Post caption (YouTube / Facebook)
Computer তো শুধু 0 আর 1 রাখে — তাহলে "A" লেখে কীভাবে? 🤔 ক্লাসের হাজিরা খাতা দিয়ে বুঝে নাও ASCII! A = 65 = 01000001 🔠 Session 4 of 100 — time nAI: টাইম নাই? আসো সহজে শেখাই!
Full notes + code: github.com/<ifthy-username>/100-days-of-computer-science

#computerscience #ascii #cprogramming #programming #banglatech #timenAI #learninpublic
