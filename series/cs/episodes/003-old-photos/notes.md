# Session 003 — Why Were Old Phone Photos So Blurry? (Pixels, Bytes and Storage)

📺 Video: _YouTube link_ · _Facebook link_

## TL;DR
A digital photo is a grid of **pixels**, and each pixel's colour is usually stored as **3 bytes** (red, green, blue). More detail means more pixels, and more pixels mean more bytes. Early camera phones produced blurry photos mainly because of their **tiny, simple cameras** (few pixels, little light, basic processing). **Storage** was the second limit: a popular 2002 phone had about 4 MB for everything, so photos were small and heavily compressed. Today's phones have far better cameras *and* tens of thousands of times more storage.

## The analogy: a tiled floor
From far away a tiled floor shows one pattern; up close you see separate tiles. A photo works the same way: each tile is a pixel. Make a pattern from a few big tiles and it looks blocky; use many tiny tiles and it looks smooth.

## Key ideas
1. **Pixel** = one dot of a digital image. Resolution = width × height in pixels.
2. **Colour per pixel**: 1 byte each for red, green and blue (24-bit colour) → 256³ = **16,777,216** colours.
3. **Raw size** = width × height × 3 bytes.

   | Image | Pixels | Raw size |
   |---|---|---|
   | 2002 camera phone (VGA, 640 × 480) | 307,200 | 921,600 bytes ≈ 0.9 MB |
   | 12 MP phone photo (4032 × 3024) | 12,192,768 | ≈ 36.6 MB |
   | One 4K video frame (3840 × 2160) | 8,294,400 | ≈ 24.9 MB |

4. **Compression (JPEG)** typically shrinks a photo 10–20×, by throwing away detail the eye is less likely to notice. Early phones used fixed, often strong compression to save space.
5. **Video** = many frames per second (commonly 24–60; ~30 is typical). One minute of raw 4K at 30 fps would be about 45 GB — so video is always heavily compressed.
6. **Better photos need both**: a camera that captures more detail (pixels, light) and storage to keep it.

## Why old phone photos were poor (the real causes)
- **Tiny sensor and lens**: very little light reaches the sensor → noise ("দানাদার") and blur, worst in dim light.
- **Few pixels**: 0.1–0.3 MP in the first camera phones (2000–2002) → blocky detail.
- **Basic processing** and **fixed JPEG compression** chosen at the factory.
- **Storage**: e.g. the Nokia 7650 (2002) had ~4 MB (≈ 3.6 MB usable) for photos, messages and contacts together.
- Note: megapixels alone don't predict quality — a big, clean 12 MP image from a good sensor beats a noisy one with more pixels.

## Where the analogy breaks
- Tiles have fixed physical size; pixels have no size of their own — the same image can be shown large or small.
- A tile is one solid colour bought from a shop; a pixel's colour is just three numbers.
- Blockiness isn't the only kind of bad photo: blur and grain come from the camera's optics and sensor, which the tile analogy doesn't cover.

## Try it
**Exercise:**
1. How many bytes does a raw 1920 × 1080 (Full HD) image take at 3 bytes per pixel?
2. With 4 MB of storage, how many raw VGA photos fit? How many if JPEG makes each one 10× smaller?
3. Why does a 1-minute video take far more space than one photo, even after compression?

## Code
See [`code/photo_size.py`](code/photo_size.py) — raw sizes for a 2002 phone photo, a 12 MP photo and a 4K frame, colour count, and what 4 MB vs 128 GB means.

## What I learned / found tricky
_Ifthy: write 2–3 lines in your own words here before committing._

## References
- Nokia 7650 (VGA camera, ~4 MB memory): https://en.wikipedia.org/wiki/Nokia_7650 · https://www.gsmarena.com/nokia_7650-288.php
- J-SH04, first commercial camera phone (0.11 MP): https://en.wikipedia.org/wiki/J-SH04
- Why phone cameras are limited (sensor size, light): https://petapixel.com/2022/04/27/why-is-shooting-with-a-smartphone-so-deeply-unsatisfying/
- Camera phone technology (fixed JPEG compression, processing): https://www.computerworld.com/article/1538861/the-abcs-of-camera-phone-technology.html
- Colour depth / true colour: https://en.wikipedia.org/wiki/Color_depth
- JPEG format and typical compression: https://www.loc.gov/preservation/digital/formats/fdd/fdd000017.shtml
- Pixel binning and 12 MP defaults: https://www.androidauthority.com/what-is-pixel-binning-966179/
