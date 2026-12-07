"""Score the first forest tree attempt at the sorted feature index.

FeaturePlacer runs the feature after each attempt's placement modifiers.
The selector's nextFloat calls sit inside that feature, so later attempts
are not drawn here. The index stays 28. This script does not print the seed.
"""

from __future__ import annotations

import json
import struct
import sys
import zipfile
from pathlib import Path

PROBE = Path(__file__).resolve().parent
ROOT = PROBE.parents[2]
sys.path.insert(0, str(PROBE))

from feature_order import log_columns
from forest_tree_positions import FeatureRandom
from read_chunk import block_at, iter_chunks
from read_chunk_biomes import biome_at, chunk_bytes, parse_root, section_block

JAR = ROOT / "tests/fixtures/reference-worlds/disposable/java-26.3/versions/26.3/server-26.3.jar"
DECLARATION = ROOT / "tests/evidence/GEN-04/2026-12-07-predicted-forest-declaration.md"
REGION = (
    ROOT
    / "tests/fixtures/reference-worlds/disposable/java-26.3-fresh-d-2026-12-07"
    / "world/dimensions/minecraft/overworld/region/r.0.-1.mca"
)
FEATURE = "minecraft:trees_birch_and_oak_leaf_litter"
CHOICES = (
    (0.0025, "minecraft:fallen_birch_tree"),
    (0.2, "minecraft:birch_bees_0002_leaf_litter"),
    (0.1, "minecraft:fancy_oak_bees_0002_leaf_litter"),
    (0.0125, "minecraft:fallen_oak_tree"),
)
DEFAULT = "minecraft:oak_bees_0002_leaf_litter"
STRAIGHT = {
    "minecraft:birch_bees_0002_leaf_litter": 5,
    "minecraft:oak_bees_0002_leaf_litter": 4,
}
INDEX = 28
STEP = 9


def read_seed() -> int:
    for line in DECLARATION.read_text(encoding="utf-8").splitlines():
        if line.startswith("| Seed |"):
            return int("".join(char for char in line if char.isdigit()))
    raise SystemExit("declaration has no seed")


def height(root: dict, name: str, x: int, z: int) -> int:
    heightmaps = root.get("Heightmaps")
    if not isinstance(heightmaps, dict):
        raise SystemExit("chunk has no heightmaps")
    words = heightmaps.get(name)
    if not isinstance(words, list):
        raise SystemExit(f"chunk has no {name}")
    position = (x & 15) + (z & 15) * 16
    bits = 9
    word = int(words[position // (64 // bits)]) & ((1 << 64) - 1)
    stored = (word >> ((position % (64 // bits)) * bits)) & ((1 << bits) - 1)
    return stored - 64


def biome_has_feature(name: str) -> bool:
    plain = name.removeprefix("minecraft:")
    with zipfile.ZipFile(JAR) as archive:
        payload = json.loads(archive.read(f"data/minecraft/worldgen/biome/{plain}.json"))
    for step in payload["features"]:
        if any(entry == FEATURE for entry in step):
            return True
    return False


def supports_vegetation() -> set[str]:
    found: set[str] = set()

    def expand(name: str, seen: set[str]) -> None:
        if name in seen:
            return
        seen.add(name)
        path = f"data/minecraft/tags/block/{name.removeprefix('#minecraft:')}.json"
        with zipfile.ZipFile(JAR) as archive:
            payload = json.loads(archive.read(path))
        for value in payload.get("values", []):
            if isinstance(value, dict):
                value = value.get("id", "")
            if value.startswith("#"):
                expand(value, seen)
            else:
                found.add(value.removeprefix("minecraft:"))

    expand("#minecraft:supports_vegetation", set())
    return found


def block_at_column(root: dict, x: int, y: int, z: int) -> str:
    sections = root.get("sections")
    if not isinstance(sections, list):
        return "missing"
    for section in sections:
        if isinstance(section, dict) and section.get("Y") == y >> 4:
            return section_block(section, x, y, z).removeprefix("minecraft:")
    return "missing"


def column_logs(x: int, z: int, name: str) -> int:
    count = 0
    for chunk in iter_chunks(REGION):
        if int(chunk.get("xPos", -999999)) != 8 or int(chunk.get("zPos", -999999)) != -16:
            continue
        origin_x = int(chunk["xPos"]) * 16
        origin_z = int(chunk["zPos"]) * 16
        local_x = x - origin_x
        local_z = z - origin_z
        for section in chunk.get("sections", []):
            if not isinstance(section, dict) or "block_states" not in section:
                continue
            for local_y in range(16):
                if block_at(section, local_x, local_y, local_z).endswith(name):
                    count += 1
    return count


def selector(random: FeatureRandom) -> str:
    for chance, feature in CHOICES:
        sample = random.next_float()
        limit = struct.unpack(">f", struct.pack(">f", chance))[0]
        if sample < limit:
            return feature
    return DEFAULT


def main() -> int:
    seed = read_seed()
    random = FeatureRandom()
    decoration = random.set_decoration_seed(seed, 8 * 16, -16 * 16)
    random.set_feature_seed(decoration, INDEX, STEP)
    count = 10 if random.next_int(10) < 9 else 11
    root = parse_root(chunk_bytes(REGION, 8, -16))
    columns: set[tuple[int, int]] = set()
    for chunk in iter_chunks(REGION):
        if int(chunk.get("xPos", -999999)) == 8 and int(chunk.get("zPos", -999999)) == -16:
            columns = log_columns(chunk)
            break
    soils = supports_vegetation()
    for attempt in range(count):
        x = 8 * 16 + random.next_int(16)
        z = -16 * 16 + random.next_int(16)
        surface = height(root, "WORLD_SURFACE", x, z)
        floor = height(root, "OCEAN_FLOOR", x, z)
        if surface - floor > 0:
            print(f"attempt={attempt} x={x} z={z} filter=water")
            continue
        biome = biome_at(root, x, floor, z)
        if not biome_has_feature(biome):
            print(f"attempt={attempt} x={x} z={z} filter=biome biome={biome}")
            continue
        choice = selector(random)
        hit = int((x, z) in columns)
        if choice not in STRAIGHT:
            print(f"attempt={attempt} x={x} z={z} choice={choice} hit={hit} stop=unmodeled")
            return 0
        ground = block_at_column(root, x, floor - 1, z)
        if ground not in soils:
            print(f"attempt={attempt} x={x} z={z} y={floor} choice={choice} hit={hit} sapling=rejected ground={ground}")
            continue
        trunk = STRAIGHT[choice] + random.next_int(3) + random.next_int(1)
        print(
            f"attempt={attempt} x={x} z={z} y={floor} choice={choice} hit={hit} "
            f"ground={ground} trunk={trunk} matching_logs={column_logs(x, z, 'birch_log' if 'birch' in choice else 'oak_log')} stop=foliage"
        )
        return 0
    print(f"count={count} logs={len(columns)} placed=0")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
