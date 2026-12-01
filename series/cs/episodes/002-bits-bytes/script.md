# Session 002 — Bit, Byte, KB, MB, GB

**Format:** Boltu asks → sting (*টাইম নাই? আসো সহজে শেখাই!*) → Ifthy bhaiya explains with Boltu interrupting → Boltu's bulb goes fully on (ting!) · **~60 sec**

## How to record (2 files, ~15 min total)

**General:** quiet room, phone 30–50 cm away, read naturally — change words so it sounds like *you*. If you change a line, update the same line in `scene.json`.

### 1. `face.mp4` — Ifthy on camera (phone **vertical**, eye level, light in front)
1. Start recording, **smile silently at the camera for 3 seconds** (this becomes your "listening" face while Boltu talks).
2. Say **only Ifthy's lines below**, in order, with a **1-second pause** between lines.
3. If you mess up a line, pause 2 sec and say that line again — then delete the bad take in any editor, or just re-record the whole thing (it's short).

### 2. `boltu.m4a` — Boltu's voice (audio only, phone voice recorder is fine)
1. Say **only Boltu's lines below**, in order, with a **1-second pause** between lines.
2. Use a **childish, excited, slightly whiny** voice — the pipeline makes it higher and squeakier automatically.

Put both files in this folder and run `npm run render -- cs 002`. The script checks it found the right number of lines (Ifthy 7, Boltu 5) and tells you if a pause was missed.

**Pronunciation tips:** "59.6" = "ফিফটি-নাইন পয়েন্ট সিক্স". "2¹⁰" = "two to the power ten". "×1000" = "into thousand".

## Ifthy's lines (7)
1. না রে! আগে মাপের একক বুঝি। একটা bulb মানে একটা bit — 0 নাহয় 1।
2. ১২টা ডিমে এক ডজন, তেমনি ৮টা bit-এ এক byte।
3. ৮ bit-এ 256 রকম pattern — একটা letter রাখতে যথেষ্ট। এভাবেই এটা standard হয়ে গেছে।
4. 1000 byte = 1 KB, 1000 KB = 1 MB, 1000 MB = 1 GB। প্রতি ধাপে ×1000।
5. কিন্তু computer 2 দিয়ে গোনে — 2¹⁰ = 1024। তাই অনেকে 1000-এর বদলে 1024 ধরে।
6. Pen drive company গোনে 1000 দিয়ে, Windows গোনে 1024 দিয়ে — তাই দেখায় 59.6!
7. পরের পর্বে — letter কীভাবে number হয়? ASCII! Follow করে রাখো!

## Boltu's lines (5)
1. Ifthy bhaiya… 64 GB pen drive কিনলাম, laptop বলে 59.6! দোকানদার ঠকাইছে? 😭 *(whiny, upset)*
2. ৮টা কেন? ১০টা হলে তো হিসাব সহজ হতো! *(confused, a bit cheeky)*
3. আচ্ছা, তাহলে KB, MB, GB কী জিনিস? *(curious)*
4. ওরে বাবা! একই GB-র দুইটা মাপ!? 🤯 *(shocked)*
5. ওহহহ! দোকানদার ঠকায় নাই — শুধু হিসাব আলাদা! 💡 *(super happy — the payoff!)*

## Full conversation (for reference)
| # | Who | Line | On screen |
|---|---|---|---|
| 1 | Boltu | Ifthy bhaiya… 64 GB pen drive কিনলাম … | Big Boltu, bulb off, "?" |
| — | sting | টাইম নাই? আসো সহজে শেখাই! | time n[AI] logo, Boltu lights up, ting |
| 2 | Ifthy | না রে! আগে মাপের একক বুঝি … | Blinking bulb, 1 bit |
| 3 | Ifthy | ১২টা ডিমে এক ডজন … | 🥚 8 bits = 1 BYTE |
| 4 | Boltu | ৮টা কেন? … | (same) Boltu flickers, confused |
| 5 | Ifthy | ৮ bit-এ 256 রকম pattern … | 🔤 2⁸ = 256 |
| 6 | Boltu | আচ্ছা, তাহলে KB, MB, GB … | (same) |
| 7 | Ifthy | 1000 byte = 1 KB … | 📦 KB → MB → GB, ×1000 |
| 8 | Ifthy | কিন্তু computer 2 দিয়ে গোনে … | 🧮 2¹⁰ = 1024 |
| 9 | Boltu | ওরে বাবা! একই GB-র দুইটা মাপ!? | (same) Boltu sparks, mind blown |
| 10 | Ifthy | Pen drive company গোনে 1000 দিয়ে … | 💾 64 GB ≈ 59.6 GB |
| 11 | Boltu | ওহহহ! দোকানদার ঠকায় নাই … | Big Boltu fully lit, BYTE!, ting |
| 12 | Ifthy | পরের পর্বে … | Next episode card (ASCII) |

## Post caption (YouTube / Facebook)
64 GB pen drive কিনে laptop-এ 59.6 GB দেখায়? 😱 দোকানদার ঠকায় নাই! Bit, Byte, KB, MB, GB আর 1000 vs 1024-এর রহস্য — Boltu-র সাথে শিখে নাও। Session 2 of 100 — time nAI: টাইম নাই? আসো সহজে শেখাই!
Full notes + code: github.com/<ifthy-username>/100-days-of-computer-science

#computerscience #byte #storage #programming #banglatech #timenAI #learninpublic
