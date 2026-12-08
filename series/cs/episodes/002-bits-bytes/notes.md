# Session 002 — Bit, Byte, KB, MB, GB

📺 Video: _YouTube link_ · _Facebook link_

## TL;DR
A **byte** is 8 bits, which gives 2⁸ = **256** possible patterns. Data is counted in bytes and grows in steps: KB, MB, GB, TB — officially steps of **1000** (SI). Memory is often counted in steps of **1024** (2¹⁰), officially called KiB, MiB, GiB. One GB is a billion bytes (১০০ কোটি), so a 128 GB phone holds about ১২,৮০০ কোটি bytes.

## The analogy
Session 001's bedroom switchboard, scaled up: one switch is a bit, and a long board with **8 switches** side by side is a byte. Every extra switch doubles the patterns, so 8 switches give 256. Big units work like our হাজার, লাখ, কোটি: names for counting lots of bytes at once.

## Why 8 bits?
- Some earlier computers used **6-bit** character codes: only 2⁶ = 64 patterns. Upper case (26) + lower case (26) + digits (10) is already 62, so there is no room for punctuation and symbols.
- **8 bits** give 256 patterns: plenty for all of those.
- 8 is a **power of two** (2 × 2 × 2), which made hardware and software simpler.
- IBM's **System/360** (announced 1964) adopted the 8-bit byte. Fred Brooks, who managed the project, later called it one of his most important decisions. The rest of the industry followed gradually (minicomputers in the late 1960s–70s, then microprocessors like the 8080).
- The word "byte" (Werner Buchholz, 1956) originally had no fixed size.

## Where the analogy breaks
- A byte isn't a physical row of 8 switches in one place; it's 8 bits the computer **treats as one unit** (one address in memory).
- হাজার, লাখ, কোটি go up by different steps (100, 100); KB → MB → GB always go up by 1000 (or 1024 for memory).
- Real memory doesn't use wall switches: RAM keeps bits as tiny charges, storage as trapped charge or magnetism (see Session 001 notes).

## Key ideas
1. **Bit**: a single 0 or 1 (Session 001).
2. **Byte = 8 bits** gives 2⁸ = 256 patterns (0–255). That is enough for one character of English text (ASCII, Session 004). Early computers used various byte sizes; 8 bits became the de facto standard after IBM System/360 (1964).
3. **Decimal (SI) prefixes**, used by drive makers, networking, and macOS since 10.6:
   | Unit | Bytes |
   |---|---|
   | 1 KB (kilobyte) | 1,000 |
   | 1 MB (megabyte) | 1,000,000 |
   | 1 GB (gigabyte) | 1,000,000,000 |
   | 1 TB (terabyte) | 1,000,000,000,000 |
4. **Binary (IEC) prefixes**, which computers like because they are powers of 2:
   | Unit | Bytes |
   |---|---|
   | 1 KiB (kibibyte) | 1,024 = 2¹⁰ |
   | 1 MiB (mebibyte) | 1,048,576 = 2²⁰ |
   | 1 GiB (gibibyte) | 1,073,741,824 = 2³⁰ |
   Windows calculates in GiB but labels the result "GB". This causes the confusion.
5. **Worked example:** `64 GB = 64 × 10⁹ bytes` → `64 × 10⁹ ÷ 2³⁰ ≈ 59.6 GiB`.
   The bigger the unit, the bigger the gap. The number Windows shows is about 2.3% smaller at KB, 4.6% at MB, 6.9% at GB and 9.1% at TB.
   (A freshly formatted drive also shows a bit less free space, because the file system uses some of it.)

## Try it
**Exercise:**
1. How many different values can 2 bytes (16 bits) hold?
2. A "1 TB" hard disk: how many GiB will Windows show?
3. A song is 4 MB (decimal). How many songs fit on a 64 GB pen drive, roughly?

## Code
See [`code/units.py`](code/units.py). It converts a marketed size into what Windows shows, and prints the decimal-vs-binary gap for each unit.

## What I learned / found tricky
_Ifthy: write 2–3 lines in your own words here before committing._

## References
- Fred Brooks / System/360 and the 8-bit byte: https://jvns.ca/blog/2023/03/06/possible-reasons-8-bit-bytes/
- NIST, Prefixes for binary multiples: https://www.physics.nist.gov/cgi-bin/cuu/Info/Units/binary.html
- IEC 80000-13 binary prefixes (KiB, MiB, GiB): https://en.wikipedia.org/wiki/Binary_prefix
- Byte history: https://en.wikipedia.org/wiki/Byte
- Harvard CS50x, Week 0 (inspiration for topic order): https://cs50.harvard.edu/x/
