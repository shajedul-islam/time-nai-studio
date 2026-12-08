"""Session 003 — why sharper photos need more bytes.

Raw (uncompressed) size of a photo = width x height x bytes per pixel.
Phones save JPEG, which is typically 10-20x smaller, but loses some detail.
"""

BYTES_PER_PIXEL = 3  # red, green, blue: one byte each (24-bit colour)

PHOTOS = {
    "2002 camera phone (VGA)": (640, 480),
    "12 MP phone photo": (4032, 3024),
    "4K video frame": (3840, 2160),
}


def raw_bytes(width: int, height: int, bytes_per_pixel: int = BYTES_PER_PIXEL) -> int:
    return width * height * bytes_per_pixel


def colours(bits_per_channel: int = 8, channels: int = 3) -> int:
    return (2**bits_per_channel) ** channels


if __name__ == "__main__":
    print(f"Colours with 3 bytes per pixel: {colours():,}")  # 16,777,216
    print()
    for name, (w, h) in PHOTOS.items():
        size = raw_bytes(w, h)
        print(f"{name:26} {w}x{h} = {w * h:>10,} pixels -> {size / 1e6:6.1f} MB raw, ~{size / 10 / 1e6:5.2f} MB as JPEG (10:1)")
    print()

    old_phone_storage = 4 * 10**6  # ~4 MB (Nokia 7650, 2002)
    vga = raw_bytes(640, 480)
    print(f"Raw VGA photos that fit in 4 MB: {old_phone_storage // vga}")
    print(f"128 GB is {128 * 10**9 // old_phone_storage:,} times 4 MB")

    seconds, fps = 60, 30
    frame = raw_bytes(3840, 2160)
    print(f"One minute of raw 4K video at {fps} fps: {frame * fps * seconds / 1e9:.1f} GB (that's why video is compressed)")

    assert vga == 921_600
    assert colours() == 16_777_216
