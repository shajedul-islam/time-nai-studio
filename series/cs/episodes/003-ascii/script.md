# Session 003 — Letter কীভাবে number হয়? (ASCII)

**Format:** Boltu asks → sting (*টাইম নাই? আসো সহজে শেখাই!*) → Ifthy bhaiya explains with Boltu interrupting → Boltu's bulb goes fully on (ting!) · **~54 sec**

## How to record (2 files, ~15 min total)

**General:** quiet room, phone 30–50 cm away, read naturally — change words so it sounds like *you*. If you change a line, update the same line in `scene.json`.

### 1. `face.mp4` — Ifthy on camera (phone **vertical**, eye level, light in front)
1. Start recording, **smile silently at the camera for 3 seconds** (this becomes your "listening" face while Boltu talks).
2. Say **only Ifthy's lines below**, in order, with a **1-second pause** between lines.
3. If you mess up a line, pause 2 sec and say that line again — then delete the bad take in any editor, or just re-record the whole thing (it's short).

### 2. `boltu.m4a` — Boltu's voice (audio only, phone voice recorder is fine)
1. Say **only Boltu's lines below**, in order, with a **1-second pause** between lines.
2. Use a **childish, excited, slightly whiny** voice — the pipeline makes it higher and squeakier automatically.

Put both files in this folder and run `npm run render -- cs 003`. The script checks it found the right number of lines (Ifthy 7, Boltu 5) and tells you if a pause was missed.

**Pronunciation tips:** "ASCII" = "অ্যাস্কি". "01000001" = "zero one zero zero zero zero zero one" (or just "zero-one-zero-zero… one", fast). "HI" = "এইচ আই".

## Ifthy's lines (7)
1. রাফি আর মিতুর কথা মনে আছে? এবার ওরা torch দিয়ে নাম পাঠাতে চায়।
2. তাই ওরা একটা list বানালো: ১ বার জ্বালালে A, ২ বার B, ৩ বার C…
3. Computer-ও এমন একটা list মানে, নাম ASCII। সবাই একই list মানে।
4. A = 65, B = 66, C = 67… আর ছোট a = 97!
5. আর 65 binary-তে 01000001 — এক byte-এ আরামসে ধরে যায়!
6. হ্যাঁ! HI লিখলে ভিতরে থাকে 72, 73 — শুধু number।
7. কিন্তু বাংলা 'ক' তো ASCII-তে নাই! পরের পর্বে — Unicode। Follow করে রাখো!

## Boltu's lines (5)
1. Ifthy bhaiya… computer তো শুধু 0 আর 1 বোঝে। তাহলে A লিখি কীভাবে? 🤔 *(shy, curious)*
2. কিন্তু torch তো letter চেনে না! *(confused)*
3. তাহলে A-এর number কত? *(impatient)*
4. ওরে বাবা! আমি যা type করি সব আসলে number!? 🤯 *(shocked)*
5. ওহহহ! বুঝছি! Letter মানে আসলে number! 💡 *(super happy — the payoff!)*

## Full conversation (for reference)
| # | Who | Line | On screen |
|---|---|---|---|
| 1 | Boltu | Ifthy bhaiya… তাহলে A লিখি কীভাবে? | Big Boltu, bulb off, "A?" |
| — | sting | টাইম নাই? আসো সহজে শেখাই! | time n[AI] logo, Boltu lights up, ting |
| 2 | Ifthy | রাফি আর মিতুর কথা মনে আছে? … | Night scene, Rafi & Mitu, "আমার নাম পাঠাবো!" |
| 3 | Boltu | কিন্তু torch তো letter চেনে না! | (same) Boltu flickers, confused |
| 4 | Ifthy | তাই ওরা একটা list বানালো … | Torch signals + codebook 1=A, 2=B, 3=C |
| 5 | Ifthy | Computer-ও এমন একটা list মানে … | 📖 ASCII — common list |
| 6 | Boltu | তাহলে A-এর number কত? | (same) |
| 7 | Ifthy | A = 65, B = 66 … | 🔠 A = 65, a = 97 |
| 8 | Ifthy | আর 65 binary-তে 01000001 … | 💡 65 = 01000001, 1 letter = 1 byte |
| 9 | Boltu | ওরে বাবা! … | (same) Boltu sparks, mind blown |
| 10 | Ifthy | হ্যাঁ! HI লিখলে … | ⌨️ H I = 72 73 |
| 11 | Boltu | ওহহহ! বুঝছি! … | Big Boltu fully lit, ASCII!, ting |
| 12 | Ifthy | কিন্তু বাংলা 'ক' … | Next episode card (Unicode) |

## Post caption (YouTube / Facebook)
Computer তো শুধু 0 আর 1 বোঝে — তাহলে "A" লেখে কীভাবে? 🤔 রাফি-মিতুর torch-এর গল্প দিয়ে বুঝে নাও ASCII! A = 65 🔠 Session 3 of 100 — time nAI: টাইম নাই? আসো সহজে শেখাই!
Full notes + code: github.com/<ifthy-username>/100-days-of-computer-science

#computerscience #ascii #cprogramming #programming #banglatech #timenAI #learninpublic
