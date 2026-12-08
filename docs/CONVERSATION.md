# Conversation style & tone

How Ifthy and Boltu talk. Every episode follows this. The model is the cs/001 switchboard dialogue the owner approved
(Dec 2026); a sample is at the bottom.

## Who is talking
- **Ifthy** is a friendly older brother explaining at home, not a teacher at a board. He calls Boltu **তুই**,
  is warm and patient, a little playful, and never makes Boltu feel stupid.
- **Boltu** is the curious younger kid. He says what the viewer is thinking, including wrong guesses and objections
  ("এটা তো খুবই সাধারণ জিনিস!", "1, 2, 3 দিলেই তো হিসাব সহজ হতো!"). See `docs/BOLTU.md`.

## The rhythm of an explanation
1. **Boltu asks a real question** in a full, natural sentence.
2. **Ifthy brings it into the everyday scene** instead of answering directly ("উত্তরটা কিন্তু তোর রুমেই আছে।").
3. **Start from the simplest fact** ("প্রতিটা switch-এর মাত্র দুইটা অবস্থা — হয় ON, নাহয় OFF।").
4. **Let Boltu work it out.** Ifthy asks ("বল তো?"), Boltu answers out loud, sometimes wrongly.
5. **Confirm or correct warmly, then add one step** ("একদম ঠিক! এবার…", "ভালো প্রশ্ন!").
6. **Example first, then what it shows, then the real name** ("Computer-এর ভাষায় একে বলে bit।").
7. **Answer objections in full.** Show the counterexample, say why it's a problem, then give the fix
   (1, 2, 3 → two rooms get the same number → that's why 1, 2, 4).
8. **Signal the turns** so the viewer never gets lost ("এবার একটা উদাহরণ দেখ।", "এবার আসল কথা।").
9. **Close the loop.** Boltu's aha answers the opening question in his own words; Ifthy confirms ("ঠিক ধরেছিস!") and teases the next episode.

## Line by line
- **Say it the way people talk.** Full sentences with the little words people really use: ধর, দেখ, তাহলে, মানে, এবার, বল তো, কিন্তু, আসলে.
  If a line sounds like a caption, a slide or a telegram when read aloud, rewrite it.
- **No symbols in spoken lines.** No "=", "·", "→", "+". Say "fan-এর দাম 4", "4 আর 1 যোগ করলে 5". Read bit patterns digit by digit ("1 0 1").
- **Say every step out loud.** Never leave a gap for the viewer to fill. Example, then conclusion, then the term.
- **One thought per line.** A longer thought runs over 2–3 consecutive lines, each ≤ 90 characters.
- **Make it personal:** "তোর রুম", "তুই laptop-এ যা লিখিস". The viewer is Boltu.
- **Reactions are specific.** Not just "ওহহহ! বুঝছি!" but what he understood: "ওহহহ! তার মানে আমার পুরো laptop-টাই আসলে একটা বিশাল switchboard!"
- **Accuracy in plain words.** Simple words, but never a wrong fact ("voltage প্রায় শূন্য থাকলে 0 ধরে", not "কারেন্ট নাই মানে 0").

## Before / after (from cs/001)
| ✗ Robotic, compressed | ✓ Natural, self-explanatory |
|---|---|
| তারে *voltage* বেশি = 1, প্রায় শূন্য = 0। | কোনো তারে voltage বেশি থাকলে computer সেটাকে 1 ধরে, আর প্রায় শূন্য থাকলে 0 ধরে। |
| Laptop-এ কোটি কোটি ছোট্ট switch — *transistor*। হাতে না, বিদ্যুতে ON-OFF হয়। | এবার আসল কথা। তোর laptop-এর ভিতরেও এরকম switch আছে — তবে কোটি কোটি, আর খুবই ছোট্ট। / এগুলোর নাম transistor। এগুলো কেউ হাত দিয়ে টেপে না, বিদ্যুৎ দিয়েই ON-OFF হয়। |
| তাহলে শুধু 3 ON আর 1+2 ON — দুইটাই 3! | ধর দাম 1, 2 আর 3। এখন শুধু 3-এর switch-টা ON করলে যোগফল হয় 3। / আবার 1 আর 2-এর switch দুটো ON করলেও যোগফল 3। রুমের অবস্থা আলাদা, অথচ সংখ্যা একই! |
| ওহহহ! বুঝছি! 💡 | ওহহহ! তার মানে আমার পুরো laptop-টাই আসলে একটা বিশাল switchboard! 💡 |

## Pace and length
Natural, fully explained dialogue takes time: roughly **one clear idea per Short**. If a draft runs long,
**cut a whole idea or split the episode** — never squeeze words out of the explanation. Before recording, read the
script aloud once with a timer.

## Sample (approved, cs/001)
> **Boltu:** বুঝলাম! কিন্তু এই switch দিয়ে কি সংখ্যাও লেখা যায়?
> **Ifthy:** যায়! ধর আমরা ঠিক করে নিলাম — fan-এর দাম 4, light-এর দাম 2, আর মেশিনের দাম 1।
> **Ifthy:** যে switch-গুলো ON থাকবে, শুধু সেগুলোর দাম যোগ করলেই সংখ্যাটা পেয়ে যাবি।
> **Boltu:** কিন্তু 4 কেন? সোজাসুজি 1, 2, 3 দিলেই তো হিসাব সহজ হতো!
> **Ifthy:** ভালো প্রশ্ন! ধর দাম 1, 2 আর 3। এখন শুধু 3-এর switch-টা ON করলে যোগফল হয় 3।
> **Ifthy:** আবার 1 আর 2-এর switch দুটো ON করলেও যোগফল 3। রুমের অবস্থা আলাদা, অথচ সংখ্যা একই!
> **Ifthy:** তখন 3 শুনে বোঝার উপায় নেই রুমে আসলে কোনটা চলছে। এই গোলমাল এড়াতেই আমরা 1, 2, 4 নিই।
