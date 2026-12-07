"""Draw ocean disk attempts for one chunk.

Ocean and deep ocean list these at underground-ores step 6:
index 26 disk_sand, count 3; index 27 disk_clay, no count modifier;
index 28 disk_gravel, no count modifier. Each attempt is in_square.
The random is the same legacy decoration seed used for disk_sand.
These indices are not changed after a comparison. This does not place ore.
"""

from __future__ import annotations

import sys

from tree_positions import JavaRandom, decoration_seed

STEP = 6
DRAWS = (
    ("disk_sand", 26, 3),
    ("disk_clay", 27, 1),
    ("disk_gravel", 28, 1),
)


def disk_positions(world_seed: int, chunk_x: int, chunk_z: int, index: int, count: int) -> list[tuple[int, int]]:
    origin_x = chunk_x * 16
    origin_z = chunk_z * 16
    random = JavaRandom()
    seed = decoration_seed(world_seed, origin_x, origin_z)
    random.set_seed(seed + index + 10000 * STEP)
    positions = []
    for _ in range(count):
        positions.append((origin_x + random.next_int(16), origin_z + random.next_int(16)))
    return positions


def main() -> int:
    world_seed = int(sys.argv[1])
    chunk_x = int(sys.argv[2])
    chunk_z = int(sys.argv[3])
    for name, index, count in DRAWS:
        first = disk_positions(world_seed, chunk_x, chunk_z, index, count)
        second = disk_positions(world_seed, chunk_x, chunk_z, index, count)
        if first != second:
            raise SystemExit("disk positions were not deterministic")
        for x, z in first:
            print(f"{name} index={index} chunk={chunk_x},{chunk_z} x={x} z={z} accuracy=unmeasured")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
