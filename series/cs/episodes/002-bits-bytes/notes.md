# Session 002 — Bits, Bytes, KB, MB, GB (and why 64 GB shows as 59.6)

📺 Video: _YouTube link_ · _Facebook link_

## TL;DR
A **byte** is 8 bits, which gives 2⁸ = **256** possible patterns. Storage sizes are counted in bytes and grow in steps: KB, MB, GB, TB. Manufacturers use steps of **1000** (decimal, SI). Many operating systems, including Windows, use steps of **1024** (2¹⁰) but still write "GB". So a 64 GB drive (64,000,000,000 bytes) shows up in Windows as about **59.6 GB**. Nothing is missing. The two numbers just use different units.

## The story
Boltu buys a "64 GB" pen drive, plugs it into his laptop and sees 59.6 GB. Did the shopkeeper cheat him? No. The box and the laptop measure in different units.

## Key ideas
1. **Bit**: a single 0 or 1 (Session 001).
2. **Byte = 8 bits** gives 2⁸ = 256 patterns (0–255). That is enough for one character of English text, as we'll see with ASCII next session. Early computers used various byte sizes. 8 bits became the de facto standard in the 1960s–70s.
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
- IEC 80000-13 binary prefixes (KiB, MiB, GiB): https://en.wikipedia.org/wiki/Binary_prefix
- Byte history: https://en.wikipedia.org/wiki/Byte
- Harvard CS50x, Week 0 (inspiration for topic order): https://cs50.harvard.edu/x/
