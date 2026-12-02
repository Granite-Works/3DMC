"""Split official columns into ground, water, and vegetation.

Ground is the highest block that is not air, water, or vegetation.
The block name is not printed. Ore, chests, and buried treasure are not named.
"""

from __future__ import annotations

import sys
from pathlib import Path

from read_chunk import block_at, iter_chunks

VEGETATION = {
    "short_grass",
    "tall_grass",
    "fern",
    "large_fern",
    "dead_bush",
    "seagrass",
    "tall_seagrass",
    "kelp",
    "kelp_plant",
    "vine",
    "cave_vines",
    "cave_vines_plant",
    "moss_carpet",
    "pink_petals",
    "hanging_roots",
    "spore_blossom",
    "azalea",
    "flowering_azalea",
    "sweet_berry_bush",
    "cactus",
    "sugar_cane",
    "bamboo",
    "cobweb",
}


def category(name: str) -> str:
    block = name.removeprefix("minecraft:")
    if block in ("air", "cave_air", "void_air", "missing"):
        return "skip"
    if block in ("water", "bubble_column"):
        return "water"
    if block.endswith(("_leaves", "_log", "_wood", "_sapling")) or block in VEGETATION:
        return "vegetation"
    return "ground"


def components(chunk: dict, local_x: int, local_z: int) -> tuple[int | None, int | None, int | None]:
    sections = {
        int(section["Y"]): section
        for section in chunk.get("sections", [])
        if isinstance(section, dict) and "Y" in section
    }
    ground = None
    water = None
    vegetation = None
    for section_y in sorted(sections, reverse=True):
        section = sections[section_y]
        if "block_states" not in section:
            continue
        for local_y in range(15, -1, -1):
            kind = category(block_at(section, local_x, local_y, local_z))
            world_y = section_y * 16 + local_y
            if kind == "vegetation" and vegetation is None:
                vegetation = world_y
            elif kind == "water" and water is None:
                water = world_y
            elif kind == "ground":
                ground = world_y
                return ground, water, vegetation
    return ground, water, vegetation


def main() -> None:
    region_dir = Path(sys.argv[1])
    limit = int(sys.argv[2])
    want_dry = len(sys.argv) > 3 and sys.argv[3] == "dry"
    emitted = 0
    for path in sorted(region_dir.glob("r.*.mca")):
        for chunk in iter_chunks(path):
            if chunk.get("Status") != "minecraft:full":
                continue
            origin_x = int(chunk["xPos"]) * 16
            origin_z = int(chunk["zPos"]) * 16
            for local_x, local_z in ((0, 0), (8, 8)):
                ground, water, vegetation = components(chunk, local_x, local_z)
                if ground is None:
                    continue
                if want_dry and water is not None:
                    continue
                print(
                    f"{origin_x + local_x} {origin_z + local_z} {ground} "
                    f"{water if water is not None else 'none'} "
                    f"{vegetation if vegetation is not None else 'none'}"
                )
                emitted += 1
                if emitted >= limit:
                    return


if __name__ == "__main__":
    main()
