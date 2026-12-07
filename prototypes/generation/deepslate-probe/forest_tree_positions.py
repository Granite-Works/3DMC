"""Draw forest tree attempts for one chunk.

trees_birch_and_oak_leaf_litter is vegetation step 9, index 2.
The count is 10 with weight 9 and 11 with weight 1, then in_square.
The chunk generator wraps an xoroshiro source, and the feature seed uses that
source. The default index stays 2, the forest file index.
"""

from __future__ import annotations

import struct
import sys

STEP = 9
INDEX = 2
MASK64 = (1 << 64) - 1
SILVER = 0x6A09E667F3BCC909
GOLDEN = 0x9E3779B97F4A7C15


def _u64(value: int) -> int:
    return value & MASK64


def _s64(value: int) -> int:
    value = _u64(value)
    return value - (1 << 64) if value >= (1 << 63) else value


def _rotl(value: int, distance: int) -> int:
    value = _u64(value)
    return _u64((value << distance) | (value >> (64 - distance)))


def _mix_stafford13(value: int) -> int:
    value = _u64(value)
    value = _u64((value ^ (value >> 30)) * 0xBF58476D1CE4E5B9)
    value = _u64((value ^ (value >> 27)) * 0x94D049BB133111EB)
    return _s64(value ^ (value >> 31))


class Xoroshiro128PlusPlus:
    def __init__(self, seed_lo: int, seed_hi: int) -> None:
        self.seed_lo = _s64(seed_lo)
        self.seed_hi = _s64(seed_hi)
        if _u64(self.seed_lo) | _u64(self.seed_hi) == 0:
            self.seed_lo = _s64(GOLDEN)
            self.seed_hi = _s64(SILVER)

    def next_long(self) -> int:
        left = self.seed_lo
        right = self.seed_hi
        result = _s64(_rotl(_s64(left) + _s64(right), 17) + _s64(left))
        right = _u64(_s64(right) ^ _s64(left))
        self.seed_lo = _s64(_rotl(left, 49) ^ right ^ _u64(right << 21))
        self.seed_hi = _s64(_rotl(right, 28))
        return result


class FeatureRandom:
    """WorldgenRandom wrapped around XoroshiroRandomSource."""

    def __init__(self) -> None:
        self.generator = Xoroshiro128PlusPlus(0, 0)

    def set_seed(self, seed: int) -> None:
        mixed_lo = _u64(_u64(seed) ^ SILVER)
        mixed_hi = _u64(mixed_lo + GOLDEN)
        self.generator = Xoroshiro128PlusPlus(_mix_stafford13(mixed_lo), _mix_stafford13(mixed_hi))

    def next(self, bits: int) -> int:
        value = _u64(self.generator.next_long()) >> (64 - bits)
        if bits == 32 and value >= 2**31:
            return value - 2**32
        return value

    def next_long(self) -> int:
        high = self.next(32)
        low = self.next(32)
        return _s64((_s64(high) << 32) + _s64(low))

    def next_float(self) -> float:
        sample = float(self.next(24))
        return struct.unpack(">f", struct.pack(">f", sample * struct.unpack(">f", struct.pack(">f", 5.9604645e-8))[0]))[0]

    def next_int(self, bound: int) -> int:
        if bound & (bound - 1) == 0:
            return (bound * self.next(31)) >> 31
        while True:
            sample = self.next(31)
            remainder = sample % bound
            if sample - remainder + (bound - 1) >= 0:
                return remainder

    def set_decoration_seed(self, world_seed: int, block_x: int, block_z: int) -> int:
        self.set_seed(world_seed)
        first = self.next_long() | 1
        second = self.next_long() | 1
        mixed = _s64(_s64(_s64(block_x) * first) + _s64(_s64(block_z) * second)) ^ _s64(world_seed)
        self.set_seed(mixed)
        return mixed

    def set_feature_seed(self, decoration_seed: int, index: int, step: int) -> None:
        self.set_seed(_s64(decoration_seed + index + (10000 * step)))


def forest_tree_positions(
    world_seed: int, chunk_x: int, chunk_z: int, index: int = INDEX
) -> list[tuple[int, int]]:
    origin_x = chunk_x * 16
    origin_z = chunk_z * 16
    random = FeatureRandom()
    decoration = random.set_decoration_seed(world_seed, origin_x, origin_z)
    random.set_feature_seed(decoration, index, STEP)
    count = 10 if random.next_int(10) < 9 else 11
    return [
        (origin_x + random.next_int(16), origin_z + random.next_int(16))
        for _ in range(count)
    ]


def main() -> int:
    world_seed = int(sys.argv[1])
    chunk_x = int(sys.argv[2])
    chunk_z = int(sys.argv[3])
    first = forest_tree_positions(world_seed, chunk_x, chunk_z)
    second = forest_tree_positions(world_seed, chunk_x, chunk_z)
    if first != second:
        raise SystemExit("forest tree positions were not deterministic")
    print(f"chunk={chunk_x},{chunk_z} count={len(first)} index={INDEX}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
