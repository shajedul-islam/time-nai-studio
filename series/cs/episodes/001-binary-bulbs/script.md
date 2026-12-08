# Session 001 — Binary: ON আর OFF

**Format:** Boltu asks → sting (*টাইম নাই? আসো সহজে শেখাই!*) → Ifthy bhaiya explains with Boltu interrupting → Boltu's bulb goes fully on (ting!) · **~2:20 (long episode)**

**Why this is a long episode:** it lays the foundation for everything after it — one switch = one bit, doubling combinations, why the values are 1-2-4 (not 1-2-3), and that inside the laptop it's really voltage. Every step is said out loud in natural speech (`docs/CONVERSATION.md`), which takes time.

## How to record (2 files, ~20 min total)

**General:** quiet room, phone 30–50 cm away, read naturally — like explaining to your younger brother. If you change a line, update the same line in `scene.json`.
**Length:** the hard cap is **2:40**. Read the whole script aloud once with a timer before recording.

### 1. `face.mp4` — Ifthy on camera (phone **vertical**, eye level, light in front)
1. Start recording, **smile silently at the camera for 3 seconds** (this becomes your "listening" face while Boltu talks).
2. Say **only Ifthy's lines below**, in order, with a **1-second pause** between lines.
3. If you mess up a line, pause 2 sec and say that line again — then delete the bad take in any editor, or re-record.

### 2. `boltu.m4a` — Boltu's voice (audio only, phone voice recorder is fine)
1. Say **only Boltu's lines below**, in order, with a **1-second pause** between lines.
2. Use a **childish, excited, slightly whiny** voice — the pipeline makes it higher and squeakier automatically.

Put both files in this folder and run `npm run render -- cs 001`. The script checks it found the right number of lines (Ifthy 17, Boltu 7) and tells you if a pause was missed.

**Pronunciation tips:** "1 0 1" = "ওয়ান জিরো ওয়ান", digit by digit. "voltage" = "ভোল্টেজ". "transistor" = "ট্রানজিস্টর".

## Analogy
The switchboard on every Bangladeshi bedroom wall: each switch is either ON or OFF, and the pattern of switches describes the whole room. That is exactly what a computer's bits do — and inside the chip the switches are real (transistors).

| Analogy | Real concept |
|---|---|
| One switch, ON or OFF | One **bit**: 1 or 0 |
| Fan + light = 4 room states; add the mosquito machine = 8 | n bits → **2ⁿ** patterns; each new bit doubles them |
| "Fan is worth 4, light 2, machine 1" (we agree on it) | **Place values** in binary: 4, 2, 1 (powers of 2) |
| 1, 2, 3 would give two different rooms the same number | Why place values must double: every pattern gets its own number |
| Fan ON, light OFF, machine ON = 1 0 1 = 5 | Reading a binary number |
| The switches inside the laptop, flipped by electricity | **Transistors**; high voltage = 1, almost zero = 0 |

## Ifthy's lines (17)
1. উত্তরটা কিন্তু তোর রুমেই আছে। দেয়ালের ঐ switchboard-টা একবার ভালো করে দেখ।
2. প্রতিটা switch-এর মাত্র দুইটা অবস্থা — হয় ON, নাহয় OFF। মাঝামাঝি কিছু হয় না।
3. ধর তোর রুমে একটা fan আর একটা light। এই দুইটা switch দিয়ে রুমটা কয় রকম হতে পারে, বল তো?
4. একদম ঠিক! এবার মশার মেশিনের switch-টাও যোগ কর।
5. মেশিন বন্ধ রেখে ঐ ৪ রকম, চালু রেখে আরো ৪ রকম।
6. মোট ৮ রকম। দেখ, একটা switch বাড়াতেই সম্ভাবনা দ্বিগুণ!
7. এরকম প্রতিটা switch-কে বলে একটা bit।
8. যায়! ধর আমরা ঠিক করে নিলাম — fan-এর দাম 4, light-এর দাম 2, আর মেশিনের দাম 1।
9. যে switch-গুলো ON থাকবে, শুধু সেগুলোর দাম যোগ করলেই সংখ্যাটা পেয়ে যাবি।
10. ধর দাম 1, 2 আর 3। শুধু 3-এর switch ON করলেও যোগফল 3, আবার 1 আর 2 ON করলেও 3।
11. রুমের অবস্থা আলাদা, অথচ সংখ্যা একই — গোলমাল! 1, 2, 4 দিলে ৮টা অবস্থাই আলাদা সংখ্যা পায়।
12. যেমন রাতে ঘুমানোর সময় fan চলে, light বন্ধ, মেশিন চলে। মানে ON, OFF, ON।
13. দাম যোগ কর — 4 আর 1, মোট 5। ON-কে 1, OFF-কে 0 লিখলে হয় 1 0 1। এটাই binary।
14. তোর laptop-এর ভিতরেও এমন switch আছে — কোটি কোটি, খুবই ছোট্ট। এগুলোর নাম transistor।
15. এগুলো কেউ হাতে টেপে না। কোনো তারে voltage বেশি থাকলে 1, প্রায় শূন্য থাকলে 0।
16. তুই যা লিখিস, যে ছবি দেখিস, যে গান শুনিস — সবকিছু ভিতরে এই 0 আর 1 দিয়েই রাখা।
17. ঠিক ধরেছিস! পরের পর্বে দেখাবো, bit জমিয়ে কীভাবে byte, KB আর GB হয়। Follow করে রাখিস!

## Boltu's lines (7)
1. Ifthy bhaiya, একটা কথা বলো তো — আমার laptop আসলে চিন্তা করে কীভাবে? 🤔 *(shy, curious)*
2. হুম, কিন্তু শুধু ON আর OFF দিয়ে কি আর চিন্তা করা যায়? এটা তো খুবই সাধারণ জিনিস! *(doubtful, a bit cheeky)*
3. উমম… দুটোই বন্ধ, শুধু fan চলছে, শুধু light জ্বলছে, আর দুটোই চালু — মোট ৪ রকম! *(counting on fingers, proud)*
4. বুঝলাম! কিন্তু এই switch দিয়ে কি সংখ্যাও লেখা যায়? *(curious)*
5. কিন্তু 4 কেন? সোজাসুজি 1, 2, 3 দিলেই তো হিসাব সহজ হতো! *(smart-alec, sure he's right)*
6. ওরে বাবা! একই switch দিয়ে রুমের অবস্থাও বোঝানো যায়, আবার সংখ্যাও লেখা যায়! 🤯 *(shocked)*
7. ওহহহ! তার মানে আমার পুরো laptop-টাই আসলে একটা বিশাল switchboard! 💡 *(super happy — the payoff!)*

## Full conversation (for reference)
| # | Who | Line | On screen |
|---|---|---|---|
| 1 | Boltu | Ifthy bhaiya, একটা কথা বলো তো… | Big Boltu, bulb off, "?" |
| — | sting | টাইম নাই? আসো সহজে শেখাই! | time n[AI] logo, Boltu lights up, ting |
| 2 | Ifthy | উত্তরটা কিন্তু তোর রুমেই আছে… | Bedroom: window, tube light, fan, bed, switchboard (Fan · Light) |
| 3 | Ifthy | প্রতিটা switch-এর মাত্র দুইটা অবস্থা… | Light switch clicks ON/OFF, the room lights up and dims |
| 4 | Boltu | হুম, কিন্তু শুধু ON আর OFF… | (same) |
| 5 | Ifthy | ধর তোর রুমে একটা fan আর একটা light… | Room, "২টা switch — কয় রকম?" |
| 6 | Boltu | উমম… দুটোই বন্ধ… ৪ রকম! | 4 small rooms appear as he names them |
| 7 | Ifthy | একদম ঠিক! এবার মশার মেশিনের… | Mosquito machine on the socket switches ON |
| 8 | Ifthy | মেশিন বন্ধ রেখে ঐ ৪ রকম… | 8 small rooms: top row machine off, bottom row on |
| 9 | Ifthy | মোট ৮ রকম… দ্বিগুণ! | 2 → 4 → 8 |
| 10 | Ifthy | এরকম প্রতিটা switch-কে বলে একটা bit। | Room with 1 0 1 under the switches |
| 11 | Boltu | বুঝলাম! কিন্তু… সংখ্যাও লেখা যায়? | (same) |
| 12 | Ifthy | যায়! ধর আমরা ঠিক করে নিলাম… | Price tags 4 · 2 · 1 hang under the switches |
| 13 | Ifthy | যে switch-গুলো ON থাকবে… | Fan + light ON → 4 + 2 + 0 = 6 |
| 14 | Boltu | কিন্তু 4 কেন?… | (same) Boltu confused |
| 15 | Ifthy | ধর দাম 1, 2 আর 3… | Two rooms, both "= 3", red "✗ একই সংখ্যা!" |
| 16 | Ifthy | রুমের অবস্থা আলাদা… গোলমাল!… | All 8 rooms numbered 0–7, green "✓ সব আলাদা" |
| 17 | Ifthy | যেমন রাতে ঘুমানোর সময়… | Night: dark room, fan spinning, machine on, someone asleep, "😴 ঘুমের সময়" |
| 18 | Ifthy | দাম যোগ কর — 4 আর 1, মোট 5… | Same night room, 1 0 1 and 4 + 0 + 1 = 5 |
| 19 | Boltu | ওরে বাবা!… | (same) Boltu sparks, mind blown |
| 20 | Ifthy | তোর laptop-এর ভিতরেও এমন switch… | Binary rain, "কোটি কোটি transistor" |
| 21 | Ifthy | এগুলো কেউ হাতে টেপে না… | ⚡ "বেশি voltage = 1 · প্রায় শূন্য = 0" |
| 22 | Ifthy | তুই যা লিখিস, যে ছবি দেখিস… | Binary rain, "লেখা · ছবি · গান — সবই 0 আর 1" |
| 23 | Boltu | ওহহহ!… বিশাল switchboard! | Big Boltu fully lit, BINARY!, ting |
| 24 | Ifthy | ঠিক ধরেছিস! পরের পর্বে… | Next episode card |

**Visuals to improve later (separate `template` PR, not blocking):** a zoom into the laptop's chip with tiny switches (line 20); a wire with a voltage meter (line 21).

## Fact check
| Claim in the dialogue | Source |
|---|---|
| A bit is one binary digit, 0 or 1; n bits give 2ⁿ patterns (2 → 4, 3 → 8) | Basic definition; any CS textbook. Arithmetic: 2² = 4, 2³ = 8 |
| Place values 4-2-1 give each of the 8 patterns a unique number 0–7; values 1-2-3 make "3 only" and "1 + 2" both equal 3 | Arithmetic (binary positional notation, powers of 2) |
| Fan ON, light OFF, machine ON = 1 0 1 = 4 + 0 + 1 = 5 | Arithmetic |
| A computer chip contains billions ("কোটি কোটি") of tiny switches called transistors, switched by electricity, not by hand | Transistor counts of modern CPUs are in the billions (e.g. Apple M-series, AMD/Intel chips); MOSFET operation: a gate voltage switches the channel — any electronics textbook |
| Inside the chip, high voltage is read as 1 and near-zero voltage as 0 | Digital logic levels (e.g. CMOS logic: near supply voltage = 1, near 0 V = 0) |
| Text, photos and songs are stored as 0s and 1s | All digital data is binary-encoded (ASCII/Unicode, image and audio formats) |

Simplifications, stated in `notes.md`: switch values are a convention; RAM, SSD, disks and Wi-Fi store bits as charge, magnetism or waves rather than voltage.

## Sting voice (record once, reuse forever)
Record Boltu saying **"টাইম নাই? আসো সহজে শেখাই!"** (~1.5 sec), pitch it up the same way, and save it as `public/sting/tagline.wav`. Until then the sting plays with sound effects only.

## Post caption (YouTube / Facebook)
তোমার ঘরের switchboard-ই computer-এর ভাষা! 💡 Fan, light আর মশার মেশিন দিয়ে বুঝে নাও bit, binary আর কেন 1-2-4। Challenge: এক হাতের আঙুল দিয়ে ৩১ পর্যন্ত গুনতে পারবে? Comment-এ বলো! Session 1 of 100 — time nAI: টাইম নাই? আসো সহজে শেখাই!
Full notes + code: github.com/<ifthy-username>/100-days-of-computer-science

#computerscience #binary #programming #banglatech #timenAI #learninpublic
