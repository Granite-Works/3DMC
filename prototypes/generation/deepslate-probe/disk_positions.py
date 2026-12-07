"""Draw disk_sand attempt positions for one chunk.

The count is the constant 3 from the placed feature. Each attempt is in_square.
The random is the chunk generator's xoroshiro source, then feature seed
step 6 index 26. That index is disk_sand's place in the beach and river
underground-ores step, after underwater_magma. This does not place ore.
The default index stays 26, the beach and river file index.
"""

from __future__ import annotations

import sys

from forest_tree_positions import FeatureRandom

STEP = 6
INDEX = 26
COUNT = 3


def disk_sand_positions(
    world_seed: int, chunk_x: int, chunk_z: int, index: int = INDEX
) -> list[tuple[int, int]]:
    origin_x = chunk_x * 16
    origin_z = chunk_z * 16
    random = FeatureRandom()
    decoration = random.set_decoration_seed(world_seed, origin_x, origin_z)
    random.set_feature_seed(decoration, index, STEP)
    positions = []
    for _ in range(COUNT):
        positions.append((origin_x + random.next_int(16), origin_z + random.next_int(16)))
    return positions


def main() -> int:
    world_seed = int(sys.argv[1])
    chunk_x = int(sys.argv[2])
    chunk_z = int(sys.argv[3])
    first = disk_sand_positions(world_seed, chunk_x, chunk_z)
    second = disk_sand_positions(world_seed, chunk_x, chunk_z)
    if first != second:
        raise SystemExit("disk positions were not deterministic")
    for x, z in first:
        print(f"chunk={chunk_x},{chunk_z} x={x} z={z} accuracy=unmeasured")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
