# Session 003 — পুরনো phone-এর ছবি ঘোলা কেন?

**Format:** Boltu asks → sting (*টাইম নাই? আসো সহজে শেখাই!*) → Ifthy bhaiya explains with Boltu interrupting → Boltu's bulb goes fully on (ting!) · **~2:35 (long episode)**

**Why this is a long episode:** the honest answer has two parts — the camera (pixels, light) and the storage (bytes, compression) — and each is explained step by step in natural speech (`docs/CONVERSATION.md`). Cutting either would teach a wrong cause.

## How to record (2 files, ~20 min total)

**General:** quiet room, phone 30–50 cm away, read naturally — like explaining to your younger brother. If you change a line, update the same line in `scene.json`.
**Length:** the hard cap is **2:40** and this one is close. Read the whole script aloud once with a timer; if it runs over, tell the agent so it can cut a whole idea (not squeeze words).

### 1. `face.mp4` — Ifthy on camera (phone **vertical**, eye level, light in front)
1. Start recording, **smile silently at the camera for 3 seconds**.
2. Say **only Ifthy's lines below**, in order, with a **1-second pause** between lines.

### 2. `boltu.m4a` — Boltu's voice (audio only)
1. Say **only Boltu's lines below**, in order, with a **1-second pause** between lines.
2. Childish, excited, slightly whiny voice — the pipeline pitches it up.

Put both files in this folder and run `npm run render -- cs 003`. Expected: Ifthy 21 lines, Boltu 5.

**Pronunciation tips:** "৪ MB" = "চার এম-বি". "১২৮ GB" = "একশো আটাশ জি-বি". "pixel" = "পিক্সেল".

## Analogy
A tiled floor: from far away it's one picture, up close it's separate tiles. A photo is the same — tiny coloured dots (pixels). A few big tiles make a blocky pattern; a few pixels make a blocky photo.

| Analogy | Real concept |
|---|---|
| One floor tile | One **pixel** |
| The tile's colour | 3 bytes: red, green, blue (24-bit colour) |
| A pattern made of a few big tiles looks blocky | Low resolution (few pixels) looks blocky |
| Many tiny tiles make a smooth picture | High resolution (millions of pixels) |

## Ifthy's lines (21)
1. দারুণ প্রশ্ন! এর পেছনে বড় দুইটা কারণ আছে — camera, আর ছবি রাখার জায়গা।
2. আগে দেখি ছবিটা আসলে কী দিয়ে তৈরি। Phone-এর একটা ছবি অনেকগুলো ছোট্ট রঙিন বিন্দুর মেলা।
3. ঘরের মেঝের tiles-এর মতো ভাব। দূর থেকে পুরোটা একটা নকশা, কাছে গেলে আলাদা আলাদা টুকরো।
4. এই প্রতিটা বিন্দুকে বলে pixel। আর প্রতিটা pixel-এর রং রাখা হয় তিনটা byte দিয়ে।
5. লাল, সবুজ আর নীলের জন্য একটা করে byte। মিলিয়ে প্রায় এক কোটি সাতষট্টি লাখ রকম রং হয়।
6. একদম ঠিক! ২০০২ সালের দিকের জনপ্রিয় camera phone-এর ছবিতে pixel ছিল মাত্র তিন লাখের মতো।
7. আর এখন তোর phone-এর একটা সাধারণ ছবিতেই pixel থাকে এক কোটির বেশি।
8. অল্প কয়েকটা বড় tiles দিয়ে নকশা করলে যেমন খাঁজকাটা লাগে,
9. অল্প pixel-এর ছবিও তেমন ভাঙা ভাঙা দেখায়।
10. আবার সেই camera-গুলো ছিল খুব ছোট আর সাধারণ। আলো ধরত কম, তাই ছবি হতো ঘোলা আর দানাদার।
11. সেই সময়ের একটা জনপ্রিয় phone-এ সব রাখার জায়গা ছিল মাত্র ৪ MB-র মতো।
12. ছবি, message, contact — সবকিছু ঐটুকুর মধ্যেই।
13. অথচ তিন লাখ pixel-এর একটা ছবিতে, প্রতি pixel-এ তিন byte ধরলে, লাগে প্রায় ৯ লাখ byte।
14. তাই phone ছবিটাকে চেপে ছোট করে রাখত। তাতে জায়গা বাঁচত, কিন্তু কিছু detail-ও হারিয়ে যেত।
15. আর এখন তোর phone-এ জায়গা থাকে ১২৮ GB বা তারও বেশি।
16. মানে ঐ phone-এর চেয়ে প্রায় বত্রিশ হাজার গুণ।
17. ভালো camera এখন অনেক বেশি pixel আর আলো ধরে।
18. আর বিশাল জায়গায় সেই detail রেখেও দেওয়া যায়।
19. Video-ও তাই। Video আসলে প্রতি সেকেন্ডে ৩০টার মতো ছবি, তাই সেখানে লাগে আরো অনেক বেশি byte।
20. তাহলে নিয়মটা দাঁড়ালো — বেশি detail মানে বেশি pixel, আর বেশি pixel মানে বেশি byte।
21. ঠিক ধরেছিস! পরের পর্বে দেখাবো, byte দিয়ে computer অক্ষর লেখে কীভাবে। Follow করে রাখিস!

## Boltu's lines (5)
1. Ifthy bhaiya, আব্বুর পুরনো phone-এর ছবি এত ঘোলা কেন? আমার phone-এর ছবি তো ঝকঝকে! 🤔 *(curious, a bit proud of his phone)*
2. তাহলে আব্বুর phone-এর ছবিতে কি pixel কম ছিল? *(working it out)*
3. আর জায়গার ব্যাপারটা? *(curious)*
4. ওরে বাবা! মাত্র ৪ MB-তে ছবি, message, সব কিছু! 🤯 *(shocked)*
5. ওহহহ! ছবি যত ঝকঝকে, তত বেশি byte — তাই camera আর জায়গা দুটোই বাড়াতে হয়েছে! 💡 *(super happy — the payoff!)*

## Full conversation (for reference)
| # | Who | Line | On screen |
|---|---|---|---|
| 1 | Boltu | Ifthy bhaiya, আব্বুর পুরনো phone-এর ছবি… | Big Boltu, "?" |
| — | sting | টাইম নাই? আসো সহজে শেখাই! | logo, ting |
| 2 | Ifthy | দারুণ প্রশ্ন!… camera, আর… জায়গা। | "camera · জায়গা" *(placeholder: Abbu's old phone next to Boltu's phone)* |
| 3 | Ifthy | আগে দেখি ছবিটা আসলে কী দিয়ে তৈরি… | "ছবি = ছোট্ট রঙিন বিন্দু" *(placeholder: zoom into a photo until pixels appear)* |
| 4 | Ifthy | ঘরের মেঝের tiles-এর মতো ভাব… | "মেঝের tiles" *(placeholder: tiled floor, far → close-up)* |
| 5 | Ifthy | এই প্রতিটা বিন্দুকে বলে pixel… | "১ pixel = ৩ byte" |
| 6 | Ifthy | লাল, সবুজ আর নীলের জন্য… | "লাল · সবুজ · নীল" |
| 7 | Boltu | তাহলে… pixel কম ছিল? | (same) |
| 8 | Ifthy | একদম ঠিক! ২০০২ সালের দিকের… | "২০০২ · ৩ লাখ pixel · 640 × 480" *(placeholder: blocky old photo)* |
| 9 | Ifthy | আর এখন তোর phone-এর… | "এখন · ১ কোটি+ pixel" *(placeholder: same photo, sharp)* |
| 10 | Ifthy | অল্প কয়েকটা বড় tiles দিয়ে… | (same) |
| 11 | Ifthy | অল্প pixel-এর ছবিও… | "অল্প pixel = ভাঙা ভাঙা" *(placeholder: blocky tiles next to blocky photo)* |
| 12 | Ifthy | আবার সেই camera-গুলো ছিল খুব ছোট… | "ছোট camera = কম আলো" *(placeholder: tiny lens, grainy photo)* |
| 13 | Boltu | আর জায়গার ব্যাপারটা? | (same) Boltu confused |
| 14 | Ifthy | সেই সময়ের একটা জনপ্রিয় phone-এ… ৪ MB… | "মাত্র ৪ MB" *(placeholder: old phone with a small box)* |
| 15 | Ifthy | ছবি, message, contact… | (same) |
| 16 | Ifthy | অথচ তিন লাখ pixel-এর… ৯ লাখ byte। | "৩ লাখ × ৩ byte ≈ ৯ লাখ byte" |
| 17 | Ifthy | তাই phone ছবিটাকে চেপে ছোট করে… | "চেপে ছোট করা (JPEG)" *(placeholder: photo being squashed)* |
| 18 | Boltu | ওরে বাবা! মাত্র ৪ MB-তে… | (same) Boltu mind blown |
| 19 | Ifthy | আর এখন তোর phone-এ জায়গা… ১২৮ GB… | "এখন · ১২৮ GB+" |
| 20 | Ifthy | মানে… প্রায় বত্রিশ হাজার গুণ। | "৪ MB → ১২৮ GB · প্রায় ৩২,০০০ গুণ" *(placeholder: small box next to a huge one)* |
| 21 | Ifthy | ভালো camera এখন… | (same) |
| 22 | Ifthy | আর বিশাল জায়গায়… | "ভালো camera + বেশি জায়গা" |
| 23 | Ifthy | Video-ও তাই… | "video = প্রতি সেকেন্ডে ~৩০টা ছবি" *(placeholder: filmstrip)* |
| 24 | Ifthy | তাহলে নিয়মটা দাঁড়ালো… | "বেশি detail → বেশি pixel → বেশি byte" |
| 25 | Boltu | ওহহহ! ছবি যত ঝকঝকে… | Big Boltu, "PIXEL!", ting |
| 26 | Ifthy | ঠিক ধরেছিস! পরের পর্বে… | Next episode card (ASCII) |

**Visuals needed before rendering (separate `template` PR):** Abbu's old phone next to Boltu's phone; zoom from a photo into pixels; a tiled floor (far view and close-up, few big tiles vs many small); a blocky VGA photo vs the same photo sharp; a tiny lens catching little light → grainy photo; an old phone with a small "4 MB" box vs a huge "128 GB" box; a photo being squashed (compression); a filmstrip of frames. The cards in the table are placeholders only.

## Fact check
| Claim in the dialogue | Source |
|---|---|
| A digital photo is a grid of pixels; each pixel's colour is usually stored as 3 bytes (red, green, blue, 8 bits each) | Colour depth / "true colour" — https://en.wikipedia.org/wiki/Color_depth; JPEG baseline uses 8 bits per channel (Library of Congress) |
| 3 bytes per pixel give 256 × 256 × 256 = 16,777,216 colours (≈ ১ কোটি ৬৭ লাখ) | Arithmetic; Colour depth |
| A popular 2002 camera phone (Nokia 7650) took 0.3 MP photos (640 × 480 = 307,200 pixels ≈ ৩ লাখ) | Nokia 7650 — https://en.wikipedia.org/wiki/Nokia_7650; GSMArena — https://www.gsmarena.com/nokia_7650-288.php |
| Today's phones save 12 MP or more by default (≈ ১ কোটি ২০ লাখ+ pixels), from 48–50 MP sensors | DPReview/Yahoo on Pixel 12 MP output; 9to5Mac on iPhone 14 Pro 48 MP / 12 MP default; SamMobile on Samsung 12 MP default |
| Early phone photo quality was limited mainly by tiny sensors and lenses (little light → blur and noise), basic processing, and fixed JPEG compression | PetaPixel — https://petapixel.com/2022/04/27/why-is-shooting-with-a-smartphone-so-deeply-unsatisfying/; Computerworld — https://www.computerworld.com/article/1538861/the-abcs-of-camera-phone-technology.html |
| The Nokia 7650 had about 4 MB of memory for everything (≈ 3.6 MB available to the user) | Nokia 7650 (Wikipedia); GSMArena |
| 640 × 480 × 3 = 921,600 bytes ≈ ৯ লাখ byte (uncompressed) | Arithmetic |
| Phones compressed photos (JPEG), saving space but losing some detail; JPEG typically shrinks photos 10–20× | Library of Congress, JPEG format — https://www.loc.gov/preservation/digital/formats/fdd/fdd000017.shtml |
| Phones now have 128 GB or more storage; 128 GB ÷ 4 MB = 32,000 | Android Authority (Galaxy S25 base 128 GB, S26 256 GB); arithmetic |
| Video is a sequence of still frames, commonly about 30 per second | Standard video frame rates (24, 25, 30, 60 fps) |

## Post caption (YouTube / Facebook)
আব্বুর পুরনো phone-এর ছবি এত ঘোলা কেন ছিল? 📸 Pixel, byte আর ৪ MB-র গল্প — আর কেন আজকের phone-এ ১২৮ GB লাগে! Session 3 of 100 — time nAI: টাইম নাই? আসো সহজে শেখাই!
Full notes + code: github.com/<ifthy-username>/100-days-of-computer-science

#computerscience #pixels #photography #banglatech #timenAI #learninpublic
