# Session 002 — Bit, Byte, KB, MB, GB

**Format:** Boltu asks → sting (*টাইম নাই? আসো সহজে শেখাই!*) → Ifthy bhaiya explains with Boltu interrupting → Boltu's bulb goes fully on (ting!) · **~2:15 (long episode)**

**Why this is a long episode:** "why 8 bits?" needs its real answer (6 bits were too few, 8 is a power of two, IBM's 1964 choice became the standard), and every step is said out loud in natural speech (`docs/CONVERSATION.md`).

## How to record (2 files, ~20 min total)

**General:** quiet room, phone 30–50 cm away, read naturally — like explaining to your younger brother. If you change a line, update the same line in `scene.json`.
**Length:** the hard cap is **2:40**. Read the whole script aloud once with a timer before recording.

### 1. `face.mp4` — Ifthy on camera (phone **vertical**, eye level, light in front)
1. Start recording, **smile silently at the camera for 3 seconds**.
2. Say **only Ifthy's lines below**, in order, with a **1-second pause** between lines.

### 2. `boltu.m4a` — Boltu's voice (audio only)
1. Say **only Boltu's lines below**, in order, with a **1-second pause** between lines.
2. Childish, excited, slightly whiny voice — the pipeline pitches it up.

Put both files in this folder and run `npm run render -- cs 002`. Expected: Ifthy 19 lines, Boltu 5.

**Pronunciation tips:** "1024" = "টেন টুয়েন্টি ফোর" or "এক হাজার চব্বিশ". "IBM" = "আই-বি-এম". "128 GB" = "ওয়ান টুয়েন্টি এইট জিবি".

## Analogy
The same bedroom switchboard from Session 001, scaled up: a byte is a long switchboard with 8 switches side by side. Big units (KB, MB, GB) are like our হাজার, লাখ, কোটি — names for counting many bytes at once.

| Analogy | Real concept |
|---|---|
| One switch on the bedroom board | One **bit** |
| A long switchboard with 8 switches | One **byte** (8 bits) |
| 8 switches → 256 different patterns | 2⁸ = 256 values (0–255) |
| A 6-switch board → only 64 patterns, too few for all letters | 6-bit character codes used by some older computers |
| হাজার, লাখ, কোটি | KB, MB, GB (steps of 1000) |

## Ifthy's lines (19)
1. দারুণ প্রশ্ন! GB হলো data মাপার একটা একক। তবে সেটা বুঝতে একদম ছোট থেকে শুরু করতে হবে।
2. আগের পর্বের switchboard মনে আছে? প্রতিটা switch হয় ON নাহয় OFF — একেকটাকে বলে একটা bit।
3. কিন্তু একটা bit দিয়ে তো শুধু হ্যাঁ বা না বলা যায়।
4. তাই computer bit-গুলোকে ৮টা করে একসাথে রাখে — ৮টা bit মিলে হয় একটা byte।
5. ভাব একটা বড় switchboard, যেটাতে পাশাপাশি ৮টা switch।
6. আগের পর্বে দেখেছিলি, একটা switch বাড়ালেই সম্ভাবনা দ্বিগুণ হয়।
7. তাহলে ৮টা switch-এ হয় 256 রকম pattern।
8. অনেক আগে কিছু computer ৬টা bit ব্যবহার করত। কিন্তু তাতে pattern হয় মাত্র 64টা।
9. ছোট হাতের অক্ষর, বড় হাতের অক্ষর, সংখ্যা আর চিহ্ন — সব এতে আঁটে না।
10. ৮টায় 256 রকম, তাই আরামসে আঁটে।
11. আর ৮ হলো 2-কে তিনবার গুণ করলে যা হয়, তাই computer-এর হিসাবেও এটা সুবিধার।
12. ১৯৬৪ সালে IBM তাদের একটা বিখ্যাত computer-এ ৮ bit-এর byte নিল।
13. তারপর ধীরে ধীরে সবাই সেটাই মেনে নিল।
14. অনেকগুলো byte একসাথে গোনার বড় একক — আমাদের হাজার, লাখ, কোটির মতো।
15. 1000 byte মিলে এক KB, 1000 KB মিলে এক MB, আর 1000 MB মিলে এক GB।
16. তবে memory-র হিসাবে অনেক সময় 1000-এর বদলে 1024 ধরা হয় — সেটা আরেকদিনের গল্প।
17. হাজার গুণ হাজার গুণ হাজার — মানে একশো কোটি byte!
18. ঠিক ধরেছিস! প্রায় বারো হাজার আটশো কোটি byte। আর প্রতিটা byte-এ ৮টা ছোট্ট switch।
19. কিন্তু এত জায়গা লাগে কেন? আব্বুর পুরনো phone-এর ছবি এত ঘোলা ছিল কেন? পরের পর্বে দেখাবো!

## Boltu's lines (5)
1. Ifthy bhaiya, phone কিনতে গেলে সবাই বলে 128 GB, 8 GB RAM। এই GB জিনিসটা আসলে কী? 🤔 *(curious)*
2. ৮টা কেন? ১০টা হলে তো গোনা আরো সহজ হতো! *(smart-alec)*
3. বুঝলাম। তাহলে KB, MB, GB — এগুলো আবার কী? *(curious)*
4. ওরে বাবা! তাহলে এক GB মানে কতগুলো byte? 🤯 *(shocked)*
5. ওহহহ! তার মানে আমার 128 GB phone-এ হাজার হাজার কোটি byte আছে! 💡 *(super happy — the payoff!)*

## Full conversation (for reference)
| # | Who | Line | On screen |
|---|---|---|---|
| 1 | Boltu | Ifthy bhaiya, phone কিনতে গেলে… | Big Boltu, "GB?" |
| — | sting | টাইম নাই? আসো সহজে শেখাই! | logo, ting |
| 2 | Ifthy | দারুণ প্রশ্ন! GB হলো… | 📱 "128 GB · 8 GB RAM" *(placeholder: phone shop scene)* |
| 3 | Ifthy | আগের পর্বের switchboard মনে আছে?… | Session 001's bedroom, switches 1 0 1 |
| 4 | Ifthy | কিন্তু একটা bit দিয়ে তো… | (same) |
| 5 | Ifthy | তাই computer bit-গুলোকে ৮টা করে… | "৮টা bit = ১টা byte" *(placeholder: 8-switch board)* |
| 6 | Ifthy | ভাব একটা বড় switchboard… | (same) |
| 7 | Boltu | ৮টা কেন?… | (same) Boltu confused |
| 8 | Ifthy | আগের পর্বে দেখেছিলি… | 2 → 4 → 8 → … → 256 |
| 9 | Ifthy | তাহলে ৮টা switch-এ হয় 256 রকম pattern। | (same) |
| 10 | Ifthy | অনেক আগে কিছু computer ৬টা bit… | "৬ bit = 64 pattern" |
| 11 | Ifthy | ছোট হাতের অক্ষর, বড় হাতের অক্ষর… | "a–z · A–Z · 0–9 · ! ? …", "64-তে আঁটে না" |
| 12 | Ifthy | ৮টায় 256 রকম… | "৮ bit = 256 pattern" ✅ |
| 13 | Ifthy | আর ৮ হলো 2-কে তিনবার গুণ… | "2 × 2 × 2 = 8" |
| 14 | Ifthy | ১৯৬৪ সালে IBM… | "1964 · IBM System/360" |
| 15 | Ifthy | তারপর ধীরে ধীরে… | (same) |
| 16 | Boltu | বুঝলাম। তাহলে KB, MB, GB… | (same) |
| 17 | Ifthy | অনেকগুলো byte একসাথে গোনার… | "হাজার · লাখ · কোটি" |
| 18 | Ifthy | 1000 byte মিলে এক KB… | "byte → KB → MB → GB", ×1000 |
| 19 | Ifthy | তবে memory-র হিসাবে… 1024… | "1024" |
| 20 | Boltu | ওরে বাবা! তাহলে এক GB… | (same) Boltu mind blown |
| 21 | Ifthy | হাজার গুণ হাজার গুণ হাজার… | "1000 × 1000 × 1000 = ১০০ কোটি byte" |
| 22 | Boltu | ওহহহ!… হাজার হাজার কোটি byte! | Big Boltu, "GB!", ting |
| 23 | Ifthy | ঠিক ধরেছিস! প্রায় বারো হাজার… | Binary rain "১২,৮০০ কোটি byte" |
| 24 | Ifthy | কিন্তু এত জায়গা লাগে কেন?… | Next episode card |

**Visuals needed before rendering (separate `template` PR):** a phone shop with price tags "128 GB", "8 GB RAM" (line 2); a long switchboard with 8 switches labelled 1 byte (lines 5–9); an old computer for "৬ bit" (line 10). The cards listed above are placeholders only.

## Fact check
| Claim in the dialogue | Source |
|---|---|
| 8 bits = 1 byte; 2⁸ = 256 patterns; 2⁶ = 64 | Arithmetic; Byte — https://en.wikipedia.org/wiki/Byte |
| Some earlier computers used 6-bit character codes; 64 patterns can't hold upper case + lower case + digits + symbols (26 + 26 + 10 = 62 before any symbols) | Byte history; Julia Evans, "Some possible reasons for 8-bit bytes" — https://jvns.ca/blog/2023/03/06/possible-reasons-8-bit-bytes/ |
| 8 is a power of two, which simplified the design | Fred Brooks' account of choosing the 8-bit byte for System/360 (power-of-two sizes made software easier) — Byte (Wikipedia), Julia Evans |
| IBM's System/360 (announced 1964) adopted the 8-bit byte; the industry followed gradually (minicomputers, then microprocessors) | Byte (Wikipedia); Werner Buchholz — https://en.wikipedia.org/wiki/Werner_Buchholz |
| 1 KB = 1000 bytes, 1 MB = 1000 KB, 1 GB = 1000 MB (SI) | NIST binary prefixes — https://www.physics.nist.gov/cgi-bin/cuu/Info/Units/binary.html |
| Memory is often counted in 1024s (officially KiB/MiB/GiB, IEC 1998) | NIST; Kilobyte — https://en.wikipedia.org/wiki/Kilobyte |
| 1 GB = 1000 × 1000 × 1000 = 1,000,000,000 bytes = ১০০ কোটি | Arithmetic (1 কোটি = 10,000,000) |
| 128 GB = 128,000,000,000 bytes = ১২,৮০০ কোটি | Arithmetic |
| Phones are sold with e.g. 128 GB storage and 8 GB RAM | Counterpoint: average phone RAM 8.4 GB (Dec 2025); Galaxy S25 base 128 GB storage |

## Post caption (YouTube / Facebook)
Phone কেনার সময় 128 GB, 8 GB RAM — কিন্তু GB আসলে কী? 🤔 Switchboard দিয়ে বুঝে নাও bit, byte, KB, MB, GB, আর কেন byte-এ ঠিক ৮টা bit! Session 2 of 100 — time nAI: টাইম নাই? আসো সহজে শেখাই!
Full notes + code: github.com/<ifthy-username>/100-days-of-computer-science

#computerscience #bytes #programming #banglatech #timenAI #learninpublic
