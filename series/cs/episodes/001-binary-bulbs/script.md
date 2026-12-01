# Session 001 — Binary: ON আর OFF

**Format:** Boltu asks → sting (*টাইম নাই? আসো সহজে শেখাই!*) → Ifthy bhaiya explains with Boltu interrupting → Boltu's bulb goes fully on (ting!) · **~55 sec**

## How to record (2 files, ~15 min total)

**General:** quiet room, phone 30–50 cm away, read naturally — change words so it sounds like *you*. If you change a line, update the same line in `scene.json`.

### 1. `face.mp4` — Ifthy on camera (phone **vertical**, eye level, light in front)
1. Start recording, **smile silently at the camera for 3 seconds** (this becomes your "listening" face while Boltu talks).
2. Say **only Ifthy's lines below**, in order, with a **1-second pause** between lines.
3. If you mess up a line, pause 2 sec and say that line again — then delete the bad take in any editor, or just re-record the whole thing (it's short).

### 2. `boltu.m4a` — Boltu's voice (audio only, phone voice recorder is fine)
1. Say **only Boltu's lines below**, in order, with a **1-second pause** between lines.
2. Use a **childish, excited, slightly whiny** voice — the pipeline makes it higher and squeakier automatically.

Put both files in this folder and run `npm run render -- 001`. The script checks it found the right number of lines (Ifthy 7, Boltu 6) and tells you if a pause was missed.

## Ifthy's lines (7)
1. একটা গল্প বলি। রাত ১০টা — রাফি আর মিতু পাশাপাশি দুই building-এ থাকে।
2. Torch দিয়ে! ১ বার জ্বালালে "খেলা হবে?", ২ বার "হ্যাঁ", ৩ বার "না"।
3. Computer-ও ঠিক তাই করে। ON মানে 1, OFF মানে 0 — একে বলে bit।
4. 00, 01, 10, 11 — চারটা! তিনটা হলে আটটা। প্রতিবার double।
5. আর 1 0 1? ঘরের value 4, 2, 1 — তাই 4 + 0 + 1 = 5!
6. Text, photo, video — সবকিছুই শেষে শুধু 0 আর 1। এটাই binary।
7. পরের পর্বে — bit জমিয়ে byte, KB, GB! Follow করে রাখো!

## Boltu's lines (6)
1. Ifthy bhaiya… তোমার laptop আসলে কীভাবে চিন্তা করে? 🤔 *(shy, curious)*
2. Phone নাই? তাহলে কথা বলবে কীভাবে? *(confused)*
3. শুধু আলো জ্বালিয়ে-নিভিয়ে নিজেদের language! *(amazed)*
4. তাহলে দুইটা bulb দিয়ে কয়টা message পাঠানো যায়? *(curious)*
5. ওরে বাবা! আলো দিয়ে সংখ্যাও লেখা যায়!? 🤯 *(shocked)*
6. ওহহহ! বুঝছি! 💡 *(super happy — the payoff!)*

## Full conversation (for reference)
| # | Who | Line | On screen |
|---|---|---|---|
| 1 | Boltu | Ifthy bhaiya… তোমার laptop আসলে কীভাবে চিন্তা করে? | Big Boltu, bulb off, "?" |
| — | sting | টাইম নাই? আসো সহজে শেখাই! | time n[AI] logo, Boltu lights up, ting |
| 2 | Ifthy | একটা গল্প বলি… | Night scene, Rafi & Mitu |
| 3 | Boltu | Phone নাই? … | (same) Boltu flickers, confused |
| 4 | Ifthy | Torch দিয়ে! … | Torch signals + secret code |
| 5 | Boltu | শুধু আলো জ্বালিয়ে-নিভিয়ে … | ON / OFF = LANGUAGE |
| 6 | Ifthy | Computer-ও ঠিক তাই করে … | Blinking bulb, 1 bit |
| 7 | Boltu | তাহলে দুইটা bulb দিয়ে … | 2 bulbs → 4 messages |
| 8 | Ifthy | 00, 01, 10, 11 … | 3 bulbs → 8 |
| 9 | Ifthy | আর 1 0 1? … | 101 = 5 |
| 10 | Boltu | ওরে বাবা! … | (same) Boltu sparks, mind blown |
| 11 | Ifthy | Text, photo, video … | Binary rain |
| 12 | Boltu | ওহহহ! বুঝছি! | Big Boltu fully lit, BINARY!, ting |
| 13 | Ifthy | পরের পর্বে … | Next episode card |

## Sting voice (record once, reuse forever)
Record Boltu saying **"টাইম নাই? আসো সহজে শেখাই!"** (~1.5 sec), pitch it up the same way, and save it as `public/sting/tagline.wav`. Until then the sting plays with sound effects only.

## Post caption (YouTube / Facebook)
Boltu জানতে চায় computer কীভাবে চিন্তা করে 💡 রাফি-মিতুর torch-এর গল্প দিয়ে বুঝে নাও binary! Session 1 of 100 — time nAI: টাইম নাই? আসো সহজে শেখাই!
Full notes + code: github.com/<ifthy-username>/100-days-of-computer-science

#computerscience #binary #programming #banglatech #timenAI #learninpublic
