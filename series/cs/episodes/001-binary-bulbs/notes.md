# Session 001 — Binary: How Computers Represent Everything with ON and OFF

📺 Video: _YouTube link_ · _Facebook link_

## TL;DR
Inside a computer, every wire and memory cell is in one of two states: high or low voltage, charged or empty. We write these as **1** and **0**. One such value is a **bit**. With *n* bits you get **2ⁿ** different patterns, and by giving each position a place value (… 8, 4, 2, 1) every pattern becomes its own whole number.

## The analogy: your switchboard
Every bedroom has a switchboard. Each switch is ON or OFF, nothing in between.
- **Fan + light** → 4 room states: all off, only light, only fan, both on.
- **Add the mosquito machine** → the same 4 states with the machine OFF, and 4 more with it ON → **8**. Every extra switch doubles the count.
- **Turning states into numbers:** say the fan is worth 4, the light 2 and the machine 1. Then ON-OFF-ON (fan on, light off, machine on: time to sleep 😴) is `4 + 0 + 1 = 5`.

| Fan (4) | Light (2) | Machine (1) | Binary | Number | Room |
|---|---|---|---|---|---|
| OFF | OFF | OFF | 000 | 0 | nobody home |
| OFF | OFF | ON | 001 | 1 | empty room, keeping mosquitoes out |
| OFF | ON | OFF | 010 | 2 | winter evening |
| OFF | ON | ON | 011 | 3 | studying on a winter night |
| ON | OFF | OFF | 100 | 4 | afternoon nap |
| ON | OFF | ON | 101 | 5 | night-time sleep |
| ON | ON | OFF | 110 | 6 | hanging out on a hot afternoon |
| ON | ON | ON | 111 | 7 | studying late |

### Why 1, 2, 4 and not 1, 2, 3?
With values 1, 2, 3, the pattern "only the 3-switch ON" and the pattern "1 and 2 ON" both give 3: two different rooms, one number. And the biggest total is 1 + 2 + 3 = 6, so 8 patterns are squeezed into 7 numbers, and some must collide.
With 1, 2, 4, each value is one more than the sum of all the smaller ones (1 + 2 = 3, so the next is 4). That makes every pattern map to a **different** number, exactly 0 to 7, nothing wasted. Keep going and you get 8, 16, 32 … the powers of 2.

## Key ideas
1. **Bit** = binary digit, a single 0 or 1.
2. **Combinations double** with each added bit: 1 bit → 2, 2 bits → 4, 3 bits → 8, 8 bits → 256.
3. **Place values** in binary are powers of 2 (right to left): 1, 2, 4, 8, 16 …
   Decimal works the same way with powers of 10 (1, 10, 100 …).
4. **Example:** `101₂ = 1×4 + 0×2 + 1×1 = 5₁₀`
5. **Meaning comes from agreement.** `101` can be "time to sleep" or the number 5. Text, images, sound and video are all built by *agreeing* on what patterns mean (next sessions: ASCII, Unicode, RGB).

## Where the analogy breaks
- **It's voltage, not "power on/off".** A running chip always has power. What changes is the voltage on each tiny wire: near the supply voltage (≈ 0.7–1.3 V in a modern laptop CPU; 5 V or 3.3 V in older electronics) reads as **1**, near 0 V reads as **0**. The range in between is deliberately avoided, so a slightly noisy signal is still read correctly.
- **Nobody flips these switches by hand.** A transistor is switched by electricity: a small voltage on its *gate* turns the path between its other two terminals on or off, and one transistor's output drives the next one's gate. A modern chip has billions of them, switching billions of times per second.
- **Why only two levels?** Telling "high" from "low" stays reliable despite heat, electrical noise and manufacturing differences. Ten levels packed into the same ~1 V would be misread far more often.
- **Not every bit is a voltage.** The physical form depends on where the bit lives:

  | Where | How a 0 / 1 is kept |
  |---|---|
  | CPU, wires on the chip | High or low voltage |
  | RAM (DRAM) | A tiny charge in a capacitor, charged or empty. It leaks, so it's refreshed constantly, and it's lost when power goes |
  | SSD / pen drive (flash) | Charge trapped in a cell, kept without power. Many SSDs store 2–4 bits per cell using several charge levels, made reliable with heavy error correction; this is also why those cells wear out faster |
  | Hard disk | Magnetic direction of a tiny spot |
  | CD / DVD | Pits and flat areas that reflect a laser differently |
  | Fibre-optic internet | Pulses of light |
  | WiFi / mobile data | Changes in a radio wave |

- **Switch values are a convention.** A real switchboard doesn't give its switches values; we agree on 4-2-1, just as binary place values are an agreed rule for reading bit patterns as numbers.

## Try it
| Binary | Decimal |
|---|---|
| 000 | 0 |
| 011 | 3 |
| 110 | 6 |
| 111 | 7 |

**Exercise:** What is `1010` in decimal? What's the largest number 4 bits can hold?
**Bonus:** count to 31 on one hand. Each finger is a bit (thumb = 1, then 2, 4, 8, 16); raised = 1, folded = 0.

## Code
See [`code/binary.py`](code/binary.py) — converts binary ↔ decimal by hand (no built-ins) and checks against Python's `int(x, 2)`.

## What I learned / found tricky
_Ifthy: write 2–3 lines in your own words here before committing._

## References
- Harvard CS50x, Week 0 (inspiration for topic order) — https://cs50.harvard.edu/x/
- Charles Petzold, *Code: The Hidden Language of Computer Hardware and Software* (2nd ed., 2022) — how switches and relays become a computer
- CS Unplugged, *Binary Numbers* (dot cards 1, 2, 4, 8, 16) — https://www.csunplugged.org/en/topics/binary-numbers/
