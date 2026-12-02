"""Emit one stored surface biome per quart column from official region files.

The output is `x y z biome` with the minecraft: prefix removed. Ore, chests,
and buried treasure are not read.
"""

from __future__ import annotations

import sys
from pathlib import Path

from read_chunk import biome_at, block_at, iter_chunks


def surface(chunk: dict, local_x: int, local_z: int) -> tuple[int, str, str] | None:
    sections = {
        int(section["Y"]): section
        for section in chunk.get("sections", [])
        if isinstance(section, dict) and "Y" in section
    }
    for section_y in sorted(sections, reverse=True):
        section = sections[section_y]
        if "block_states" not in section:
            continue
        for local_y in range(15, -1, -1):
            name = block_at(section, local_x, local_y, local_z)
            if name in ("minecraft:air", "missing"):
                continue
            world_y = section_y * 16 + local_y
            biome_section = sections.get(world_y >> 4)
            biome = "missing"
            if isinstance(biome_section, dict):
                biome = biome_at(biome_section, local_x, world_y & 15, local_z)
            return world_y, name.removeprefix("minecraft:"), biome.removeprefix("minecraft:")
    return None


def main() -> None:
    region_dir = Path(sys.argv[1])
    chunks = 0
    columns = 0
    for path in sorted(region_dir.glob("r.*.mca")):
        for chunk in iter_chunks(path):
            if chunk.get("Status") != "minecraft:full":
                continue
            chunks += 1
            origin_x = int(chunk["xPos"]) * 16
            origin_z = int(chunk["zPos"]) * 16
            for quart_z in range(4):
                for quart_x in range(4):
                    found = surface(chunk, quart_x * 4, quart_z * 4)
                    if found is None:
                        continue
                    world_y, _block, biome = found
                    columns += 1
                    print(f"{origin_x + quart_x * 4} {world_y} {origin_z + quart_z * 4} {biome}")
    print(f"chunks={chunks} columns={columns}", file=sys.stderr)


if __name__ == "__main__":
    main()
