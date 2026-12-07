"""Consume blob-foliage corner samples after the accepted birch trunk.

The free-height check uses the saved column. A cell that is not air, not
replaceable by trees, and not a log stops the draw, and no corner sample is
taken. When every cell is free, each corner of each leaf row takes one
nextInt(2). The beehive decorator then takes one nextFloat. A sample
below 0.002 would place a hive and is not modeled. The index stays 28 and the
trunk height is not changed. This script does not print the seed.
"""

from __future__ import annotations

import json
import struct
import zipfile

from first_tree_attempt import (
    INDEX,
    JAR,
    STEP,
    STRAIGHT,
    biome_at,
    biome_has_feature,
    block_at_column,
    chunk_bytes,
    height,
    parse_root,
    read_seed,
    selector,
    supports_vegetation,
)
from forest_tree_positions import FeatureRandom

REGION = __import__("first_tree_attempt").REGION
AIR = {"air", "cave_air", "void_air"}
LIMIT = 1
LOWER = 0
UPPER = 1


def tag(name: str) -> set[str]:
    found: set[str] = set()

    def expand(item: str, seen: set[str]) -> None:
        if item in seen:
            return
        seen.add(item)
        path = f"data/minecraft/tags/block/{item.removeprefix('#minecraft:')}.json"
        with zipfile.ZipFile(JAR) as archive:
            payload = json.loads(archive.read(path))
        for value in payload.get("values", []):
            if isinstance(value, dict):
                value = value.get("id", "")
            if isinstance(value, str) and value.startswith("#"):
                expand(value, seen)
            elif isinstance(value, str):
                found.add(value.removeprefix("minecraft:"))

    expand(name, set())
    return found


def footprint(root: dict, x: int, y: int, z: int, trunk: int, free: set[str]) -> str | None:
    for dy in range(trunk + 2):
        size = LOWER if dy < LIMIT else UPPER
        for dx in range(-size, size + 1):
            for dz in range(-size, size + 1):
                name = block_at_column(root, x + dx, y + dy, z + dz)
                if name not in free:
                    return f"x={x + dx} y={y + dy} z={z + dz} block={name}"
    return None


def corner_samples(random: FeatureRandom) -> list[int]:
    samples = []
    offset = 0
    foliage_height = 3
    radius = 2
    for row in range(offset, offset - foliage_height - 1, -1):
        row_radius = max(radius - 1 - int(row / 2), 0)
        for dx in range(-row_radius, row_radius + 1):
            for dz in range(-row_radius, row_radius + 1):
                if abs(dx) == row_radius and abs(dz) == row_radius:
                    samples.append(random.next_int(2))
    return samples


def draw(seed: int, root: dict, soils: set[str], free: set[str]) -> str:
    random = FeatureRandom()
    decoration = random.set_decoration_seed(seed, 8 * 16, -16 * 16)
    random.set_feature_seed(decoration, INDEX, STEP)
    count = 10 if random.next_int(10) < 9 else 11
    accepted = None
    for attempt in range(count):
        x = 8 * 16 + random.next_int(16)
        z = -16 * 16 + random.next_int(16)
        surface = height(root, "WORLD_SURFACE", x, z)
        floor = height(root, "OCEAN_FLOOR", x, z)
        if surface - floor > 0:
            continue
        if not biome_has_feature(biome_at(root, x, floor, z)):
            continue
        choice = selector(random)
        if choice not in STRAIGHT:
            return f"attempt={attempt} stop=unmodeled"
        if block_at_column(root, x, floor - 1, z) not in soils:
            continue
        trunk = STRAIGHT[choice] + random.next_int(3) + random.next_int(1)
        accepted = (attempt, x, z, floor, choice, trunk)
        break
    if accepted != (3, 143, -244, 68, "minecraft:birch_bees_0002_leaf_litter", 6):
        raise SystemExit(f"accepted draw changed: {accepted}")
    _, x, z, y, _, trunk = accepted
    blocked = footprint(root, x, y, z, trunk, free)
    if blocked is not None:
        return f"attempt=3 x={x} z={z} y={y} trunk={trunk} free=blocked {blocked} corners=0"
    samples = corner_samples(random)
    hive = random.next_float()
    limit = struct.unpack(">f", struct.pack(">f", 0.002))[0]
    if hive < limit:
        return (
            f"attempt=3 x={x} z={z} y={y} trunk={trunk} free=accepted "
            f"corners={len(samples)} hive={hive:.8f} stop=hive"
        )
    return (
        f"attempt=3 x={x} z={z} y={y} trunk={trunk} free=accepted "
        f"corners={len(samples)} samples={','.join(str(item) for item in samples)} "
        f"hive={hive:.8f} stop=litter"
    )


def main() -> int:
    seed = read_seed()
    root = parse_root(chunk_bytes(REGION, 8, -16))
    soils = supports_vegetation()
    free = AIR | tag("#minecraft:replaceable_by_trees") | tag("#minecraft:logs")
    first = draw(seed, root, soils, free)
    if first != draw(seed, root, soils, free):
        raise SystemExit("foliage corner draw was not deterministic")
    print(first)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
