"""Session 002 — bits, bytes and the 1000 vs 1024 mystery."""

BITS_PER_BYTE = 8

DECIMAL = {"KB": 1000**1, "MB": 1000**2, "GB": 1000**3, "TB": 1000**4}  # what the box says
BINARY = {"KiB": 1024**1, "MiB": 1024**2, "GiB": 1024**3, "TiB": 1024**4}  # what Windows calculates


def patterns(bits: int) -> int:
    """How many different values `bits` bits can hold."""
    return 2**bits


def shown_by_windows(marketed_gb: float) -> float:
    """A drive sold as `marketed_gb` GB, as Windows reports it (in GiB, labelled 'GB')."""
    total_bytes = marketed_gb * DECIMAL["GB"]
    return total_bytes / BINARY["GiB"]


if __name__ == "__main__":
    print(f"1 byte = {BITS_PER_BYTE} bits -> {patterns(BITS_PER_BYTE)} patterns (0..{patterns(8) - 1})")
    print()

    for size in [16, 32, 64, 128, 1000]:
        print(f"Box says {size:>5} GB -> Windows shows {shown_by_windows(size):8.1f} GB")
    print()

    # The gap grows with each step, because 1024/1000 is multiplied once per step.
    for (d_name, d), (b_name, b) in zip(DECIMAL.items(), BINARY.items()):
        gap = (1 - d / b) * 100
        print(f"1 {d_name} = {d:>16,} bytes | 1 {b_name} = {b:>18,} bytes | gap {gap:4.1f}%")

    assert round(shown_by_windows(64), 1) == 59.6
