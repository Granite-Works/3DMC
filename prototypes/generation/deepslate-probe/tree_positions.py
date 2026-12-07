"""Draw trees_snowy positions for one chunk.

The count is the Java 26.3 weighted list: 0 with weight 9, 1 with weight 1.
The random is the legacy decoration seed, then feature seed step 9 index 1.
That index is trees_snowy's place in the snowy_plains vegetation step.
Positions are not a match until an official chunk is compared.
"""

from __future__ import annotations

import sys

MASK = (1 << 48) - 1
MULTIPLIER = 25214903917
INCREMENT = 11


class JavaRandom:
    def __init__(self) -> None:
        self.state = 0

    def set_seed(self, seed: int) -> None:
        self.state = (seed ^ MULTIPLIER) & MASK

    def _next(self, bits: int) -> int:
        self.state = (self.state * MULTIPLIER + INCREMENT) & MASK
        value = self.state >> (48 - bits)
        if bits == 32 and value >= 2**31:
            return value - 2**32
        return value

    def next_int(self, bound: int) -> int:
        if bound & (bound - 1) == 0:
            return (bound * self._next(31)) >> 31
        while True:
            sample = self._next(31)
            remainder = sample % bound
            if sample - remainder + (bound - 1) >= 0:
                return remainder

    def next_long(self) -> int:
        high = self._next(32)
        low = self._next(32)
        return (high << 32) + low


def decoration_seed(world_seed: int, block_x: int, block_z: int) -> int:
    random = JavaRandom()
    random.set_seed(world_seed)
    first = random.next_long() | 1
    second = random.next_long() | 1
    return (block_x * first + block_z * second) ^ world_seed


def tree_positions(world_seed: int, chunk_x: int, chunk_z: int) -> list[tuple[int, int]]:
    origin_x = chunk_x * 16
    origin_z = chunk_z * 16
    random = JavaRandom()
    seed = decoration_seed(world_seed, origin_x, origin_z)
    # snowy_plains vegetation step 9, trees_snowy is the second entry.
    random.set_seed(seed + 1 + 10000 * 9)
    total = 10
    pick = random.next_int(total)
    count = 0 if pick < 9 else 1
    positions = []
    for _ in range(count):
        positions.append((origin_x + random.next_int(16), origin_z + random.next_int(16)))
    return positions


def main() -> int:
    world_seed = int(sys.argv[1])
    chunk_x = int(sys.argv[2])
    chunk_z = int(sys.argv[3])
    first = tree_positions(world_seed, chunk_x, chunk_z)
    second = tree_positions(world_seed, chunk_x, chunk_z)
    if first != second:
        raise SystemExit("tree positions were not deterministic")
    if not first:
        print(f"chunk={chunk_x},{chunk_z} count=0 accuracy=unmeasured")
        return 0
    for x, z in first:
        print(f"chunk={chunk_x},{chunk_z} x={x} z={z} accuracy=unmeasured")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
