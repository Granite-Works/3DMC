"""Draw forest tree attempts for one chunk.

trees_birch_and_oak_leaf_litter is vegetation step 9, index 2.
The count is 10 with weight 9 and 11 with weight 1, then in_square.
The random is the legacy decoration seed. The index stays 2.
"""

from __future__ import annotations

import sys

from tree_positions import JavaRandom, decoration_seed

STEP = 9
INDEX = 2


def forest_tree_positions(world_seed: int, chunk_x: int, chunk_z: int) -> list[tuple[int, int]]:
    origin_x = chunk_x * 16
    origin_z = chunk_z * 16
    random = JavaRandom()
    random.set_seed(decoration_seed(world_seed, origin_x, origin_z) + INDEX + 10000 * STEP)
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
