# Analogies — how time nAI teaches, and the analogy bank

Every episode explains its concept through **one everyday analogy**, discovered through **questions and answers**.
Read this before writing an episode. Add new analogies to the bank when an episode uses one.

## The method: question → analogy → real term

1. **Provoke a question.** Boltu's cold open is a real puzzle the viewer has had too
   ("64 GB কিনলাম, 59.6 দেখায় কেন?", "একটা laptop একসাথে এত app চালায় কীভাবে?"). No definitions yet.
2. **Don't answer directly. Open the analogy.** Ifthy steps into an everyday scene that has the *same structure*
   as the concept ("ধর, তুই একটা restaurant চালাস…").
3. **Climb a question ladder.** Each of Ifthy's answers should make the next question appear in the viewer's head,
   and Boltu asks it out loud ("তাহলে customer বেশি হলে?", "একজন chef দুইটা রান্না একসাথে করবে কীভাবে?").
   Ifthy answers *inside the analogy* first.
4. **Name the real term after the picture is clear.** "এই chef-গুলোই হলো CPU-র *core*." Analogy first, term second, every time.
5. **Payoff.** Boltu's aha connects the whole analogy to the concept in one line.
6. **Be honest about the limits.** If a place where the analogy breaks would mislead a CS student, Ifthy says it in one line
   ("তবে আসল RAM-এ প্রতিটা জায়গার একটা address নম্বর থাকে"). Always list the limits in `notes.md`.

## Choosing an analogy

A good analogy:
- **Matches the structure, not just the vibe.** Every important part of the concept has a counterpart, and the
  relationships behave the same way. (More chefs = more cooking at once ✓. More chairs ≠ faster cooking.)
- **Is everyday Bangladeshi life**: restaurant, tea stall, bazar, school/class, bus, cricket, family, phone, rickshaw.
  Something a 16–22-year-old in Dhaka or a district town has lived.
- **Can be drawn** as a simple paper-lab visual.
- **Stretches**: it can answer the follow-up questions too, without switching to a different analogy.

Rules:
- **One main analogy per episode.** Don't mix restaurant and cricket in the same video.
- **Reuse a shared analogy** (below) when the topic fits, and call back to it ("মনে আছে আমাদের restaurant?").
  Viewers who know the restaurant learn the next topic faster.
- **Accuracy beats cleverness.** If the analogy makes a fact wrong, change the analogy, not the fact.
- `script.md` must have an `## Analogy` section: the analogy in one sentence plus a mapping table (analogy → real concept).
- `notes.md` must have a `## Where the analogy breaks` section.
- New scene types (e.g. an illustrated restaurant) need a separate `template` change. Until one exists, use `text` and the other existing visuals.

---

## Shared analogy 1: the restaurant 🍽️ (computer systems)

Use it for: processes, threads, cores, CPU, RAM, storage, ROM, cache, requests, connections, servers, async,
queues, scaling, load balancing, deadlock, crashes. (Owner's favourite. Keep the mapping consistent across episodes.)

| In the restaurant | In the computer | Note |
|---|---|---|
| The whole restaurant | A computer / server | |
| Customer | Client (browser, app) | |
| A customer's order | A **request** | |
| The plate brought to the table | The **response** | |
| An occupied seat / table | An open **connection** | Seats are limited → connection limits |
| Customer stays seated to order again | Keep-alive connection | |
| Line at the door | A **queue** | |
| Host at the door who sends customers to free tables or branches | **Load balancer** | |
| The kitchen | The **CPU** | |
| Each chef | A **core** | More chefs = more cooking at the same time |
| A recipe book on the shelf | A **program** (file on disk) | Passive until someone uses it |
| A table's whole order, with its own tray and bill, kept separate from other tables | A **process** | Own memory; one table's mess doesn't spill onto another |
| One cooking ticket within that order | A **thread** | Tickets of the same table share its tray (shared memory) |
| A chef switching between tickets | Context switching / time-slicing | One core runs one thread at a time, very fast switching |
| The prep counter | **RAM** | Fast, limited, wiped at closing time (volatile) |
| The storeroom / big fridge | **Storage** (SSD/HDD) | Large, slower to fetch from, survives overnight |
| Spices right next to the stove | **Cache** | Tiny, fastest |
| The laminated opening checklist fixed on the wall | **ROM / firmware** | Read at opening (boot), not normally changed |
| A waiter who takes many orders without standing at the kitchen waiting | **Async / non-blocking I/O** | |
| Bigger kitchen, faster chefs | **Vertical scaling** | |
| Opening more branches | **Horizontal scaling** | |
| Two cooks: one holds the knife and waits for the board, the other holds the board and waits for the knife | **Deadlock** | |
| Two cooks grab the same bowl at once | **Race condition** | |
| Only one tandoor, everyone waits for it | **Bottleneck** | |

Where it breaks (say it when it matters):
- RAM is addressed by number (every byte has an address). A counter isn't.
- Threads aren't people. A thread is a sequence of instructions. A *core* does the actual work.
- A real CPU switches threads thousands of times a second, much faster than any chef.
- Data is copied, not moved: serving a file doesn't remove it from storage.

---

## Bank: suggested analogies for planned `cs` topics

These are suggestions for writers. Check the structure match again when writing, and change anything that doesn't fit.

| # | Topic | Suggested analogy | Watch out |
|---|---|---|---|
| 1 | Binary | Bedroom switchboard: fan, light, mosquito machine (used in cs/001) | Values 4-2-1 are agreed, not physical; really high/low voltage |
| 2 | Bit / byte / KB | ডজন and হালি: same eggs, different counting units → 1000 vs 1024 | 1 byte = 8 bits is a convention, not a law of nature |
| 3 | ASCII | Class roll numbers: teacher calls 65 → "A" stands up | |
| 4 | Unicode / UTF-8 | One national register of roll numbers for every language's letters | UTF-8 = variable length, Bangla takes 3 bytes |
| 5 | RGB | Three coloured stage lights (red, green, blue) aimed at one spot | Light mixing (additive), **not** paint mixing |
| 6 | Pixels | Stadium card display: every person holds one colour card | |
| 7 | Sound / video | Flipbook (frames), checking temperature every minute (sampling) | |
| 8 | Algorithm | Giving a rickshaw-wala exact directions, step by step | |
| 9 | Search speed | Finding a name in a sorted attendance sheet by opening the middle | Only works if sorted |
| 10 | Pseudocode | Writing the bazar list before going to the bazar | |
| 11 | Function | Tea stall: give money + "চিনি কম", get tea. You don't see how | |
| 12 | Conditionals | Ammu: "বৃষ্টি হলে ছাতা নিবি, নাহলে…" | |
| 13 | Loops | Stir the halwa *until* it thickens (while); hand out 30 exam papers (for) | |
| 14 | Boolean logic | The match goes on only if no rain AND enough light | |
| 15 | Logic gates | Two light switches in series (AND) vs in parallel (OR) | |
| 16 | Compiler | A translator who turns your whole Bangla letter into the reader's language before sending | Interpreter = translating line by line live |
| 18 | Variables / types | Labelled jars in the kitchen (চিনি, লবণ); jar size = type | |
| 19 | Integer overflow | CNG meter / 2-digit scoreboard rolling over from 99 to 00 | |
| 20 | Float imprecision | 1/3 = 0.333… can't be written exactly in decimal; 0.1 can't in binary | |
| 21 | RAM | **Restaurant**: the prep counter vs the storeroom | Volatile vs persistent |
| 22 | Arrays | Bus seats in one row, numbered; ground floor = 0, so index starts at 0 | |
| 23 | Strings | Train compartments ending with the guard van (`\0`) | |
| 24 | CLI args | Ordering "চা, চিনি কম, দুধ বেশি" in one breath | |
| 25 | Big O | Wedding cooking: how prep time grows as the guest list grows | |
| 27 | Bubble sort | Assembly line-up by height, swapping only with your neighbour | |
| 28 | Selection sort | Picking the shortest student to the front, one at a time | |
| 29 | Recursion | Cinema hall: "আমি কোন row-তে?" Each person asks the one in front | Base case = front row |
| 30 | Merge sort | Splitting exam scripts among teachers, then merging the sorted piles | |
