"""Roll disk_sand radius once per attempt that passes its filters.

DiskFeature samples uniform radius 2 through 6 with one nextInt after the
water filter and the biome filter. A rejected filter consumes nothing.
The saved chunk has no OCEAN_FLOOR_WG map, so the floor is the highest
blocks_motion block in the saved column. A log, leaf, snow, or ice floor
stops the draw because that column changed after the disk step. The index
stays 30. The radius range is not changed. This script does not print the seed.
"""

from __future__ import annotations

import json
import sys
import zipfile
from pathlib import Path

PROBE = Path(__file__).resolve().parent
ROOT = PROBE.parents[2]
sys.path.insert(0, str(PROBE))

from feature_order import read_seed
from forest_tree_positions import FeatureRandom
from read_chunk_biomes import biome_at, chunk_bytes, parse_root, section_block

JAR = ROOT / "tests/fixtures/reference-worlds/disposable/java-26.3/versions/26.3/server-26.3.jar"
SEED = ROOT / "tests/evidence/worldgen-data/2026-12-07-disk-sand-draw.md"
REGION = (
    ROOT
    / "tests/fixtures/reference-worlds/disposable/java-26.3-fresh-2026-12-07"
    / "world/dimensions/minecraft/overworld/region/r.19.19.mca"
)
FEATURE = "minecraft:disk_sand"
INDEX = 30
STEP = 6
COUNT = 3
CHUNK = (625, 627)
COLUMNS = ((10008, 10040), (10009, 10033))
RAISED = {"snow", "snow_block", "ice", "frosted_ice", "powder_snow"}


def motion_blocks() -> set[str]:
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
            if isinstance(value, str) and value.startswith("#"):
                expand(value, seen)
            elif isinstance(value, str):
                found.add(value.removeprefix("minecraft:"))

    expand("#minecraft:blocks_motion", set())
    return found


def biome_has_feature(name: str) -> bool:
    plain = name.removeprefix("minecraft:")
    with zipfile.ZipFile(JAR) as archive:
        payload = json.loads(archive.read(f"data/minecraft/worldgen/biome/{plain}.json"))
    return any(FEATURE in step for step in payload["features"])


def block_at_column(root: dict, x: int, y: int, z: int) -> str:
    sections = root.get("sections")
    if not isinstance(sections, list):
        return "missing"
    for section in sections:
        if isinstance(section, dict) and section.get("Y") == y >> 4:
            return section_block(section, x, y, z)
    return "missing"


def floor_y(root: dict, motion: set[str], x: int, z: int) -> tuple[int, str] | None:
    for y in range(319, -65, -1):
        name = block_at_column(root, x, y, z)
        if name in motion:
            return y, name
    return None


def raised(name: str) -> bool:
    return (
        "leaves" in name
        or name.endswith(("_log", "_wood", "_stem", "_hyphae"))
        or name in RAISED
    )


def draw(root: dict, motion: set[str], seed: int) -> list[str]:
    random = FeatureRandom()
    decoration = random.set_decoration_seed(seed, CHUNK[0] * 16, CHUNK[1] * 16)
    random.set_feature_seed(decoration, INDEX, STEP)
    lines = []
    for attempt in range(COUNT):
        x = CHUNK[0] * 16 + random.next_int(16)
        z = CHUNK[1] * 16 + random.next_int(16)
        found = floor_y(root, motion, x, z)
        if found is None:
            lines.append(f"attempt={attempt} x={x} z={z} stop=missing")
            return lines
        motion_y, top = found
        placement_y = motion_y + 1
        if raised(top):
            lines.append(f"attempt={attempt} x={x} z={z} y={placement_y} floor={top} stop=column")
            return lines
        fluid = block_at_column(root, x, placement_y, z)
        if fluid != "water":
            lines.append(f"attempt={attempt} x={x} z={z} y={placement_y} floor={top} fluid={fluid} filter=water")
            continue
        biome = biome_at(root, x, placement_y, z)
        if not biome_has_feature(biome):
            lines.append(f"attempt={attempt} x={x} z={z} y={placement_y} filter=biome biome={biome}")
            continue
        radius = random.next_int(5) + 2
        distances = []
        for column_x, column_z in COLUMNS:
            squared = (x - column_x) ** 2 + (z - column_z) ** 2
            distances.append(f"{column_x},{column_z}:{squared}:{'in' if squared <= radius * radius else 'out'}")
        lines.append(
            f"attempt={attempt} x={x} z={z} y={placement_y} floor={top} radius={radius} "
            + " ".join(distances)
        )
    return lines


def main() -> int:
    seed = read_seed(SEED)
    root = parse_root(chunk_bytes(REGION, *CHUNK))
    motion = motion_blocks()
    if "water" in motion:
        raise SystemExit("water is inside the motion tag")
    first = draw(root, motion, seed)
    if first != draw(root, motion, seed):
        raise SystemExit("disk radius draw was not deterministic")
    print("\n".join(first))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
