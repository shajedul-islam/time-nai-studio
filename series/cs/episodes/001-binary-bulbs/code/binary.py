"""Session 001 — binary <-> decimal by hand."""


def binary_to_decimal(bits: str) -> int:
    total = 0
    for position, bit in enumerate(reversed(bits)):
        if bit == "1":
            total += 2 ** position  # place values: 1, 2, 4, 8, ...
    return total


def decimal_to_binary(n: int) -> str:
    if n == 0:
        return "0"
    bits = ""
    while n > 0:
        bits = str(n % 2) + bits  # remainder is the next bit (right to left)
        n //= 2
    return bits


if __name__ == "__main__":
    for b in ["1", "10", "101", "111", "1010", "11111111"]:
        d = binary_to_decimal(b)
        assert d == int(b, 2)
        assert decimal_to_binary(d) == b
        print(f"{b:>8} (binary) = {d:>3} (decimal)")
    print("\n3 bulbs can show", 2 ** 3, "patterns; 8 bulbs can show", 2 ** 8)
