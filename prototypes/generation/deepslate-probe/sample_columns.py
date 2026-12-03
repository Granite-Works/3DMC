"""Print holdout columns for the Deepslate comparison.

Surface names that would reveal ore, chests, or buried treasure are replaced
with hidden. The biome is the stored cell at the ground block.
"""

from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "reference-sample"))
from column_components import category
from read_chunk import biome_at, block_at, iter_chunks

HIDDEN = ("_ore", "ancient_debris", "chest", "barrel", "spawner", "treasure")
COVER = {"ice", "packed_ice", "blue_ice", "frosted_ice", "snow", "snow_block", "powder_snow"}
CORAL = {
    "tube_coral", "brain_coral", "bubble_coral", "fire_coral", "horn_coral",
    "tube_coral_fan", "brain_coral_fan", "bubble_coral_fan", "fire_coral_fan", "horn_coral_fan",
    "tube_coral_wall_fan", "brain_coral_wall_fan", "bubble_coral_wall_fan", "fire_coral_wall_fan", "horn_coral_wall_fan",
    "tube_coral_block", "brain_coral_block", "bubble_coral_block", "fire_coral_block", "horn_coral_block",
    "dead_tube_coral", "dead_brain_coral", "dead_bubble_coral", "dead_fire_coral", "dead_horn_coral",
    "dead_tube_coral_fan", "dead_brain_coral_fan", "dead_bubble_coral_fan", "dead_fire_coral_fan", "dead_horn_coral_fan",
    "dead_tube_coral_wall_fan", "dead_brain_coral_wall_fan", "dead_bubble_coral_wall_fan", "dead_fire_coral_wall_fan", "dead_horn_coral_wall_fan",
    "dead_tube_coral_block", "dead_brain_coral_block", "dead_bubble_coral_block", "dead_fire_coral_block", "dead_horn_coral_block",
}
PLANTS = {
    "poppy", "dandelion", "blue_orchid", "allium", "azure_bluet", "oxeye_daisy",
    "cornflower", "lily_of_the_valley", "wither_rose", "torchflower", "pitcher_plant",
    "sunflower", "lilac", "rose_bush", "peony", "white_tulip", "red_tulip",
    "orange_tulip", "pink_tulip", "lily_pad", "leaf_litter", "wildflowers",
}


def visible(name: str) -> str:
    block = name.removeprefix("minecraft:")
    if any(part in block for part in HIDDEN):
        return "hidden"
    return name


def main() -> None:
    region = Path(sys.argv[1])
    limit = int(sys.argv[2])
    want_dry = len(sys.argv) > 3 and sys.argv[3] == "dry"
    want_ocean = len(sys.argv) > 3 and sys.argv[3] == "ocean"
    emitted = 0
    for path in sorted(region.glob("r.*.mca")):
        for chunk in iter_chunks(path):
            if chunk.get("Status") != "minecraft:full":
                continue
            origin_x = int(chunk["xPos"]) * 16
            origin_z = int(chunk["zPos"]) * 16
            sections = {
                int(section["Y"]): section
                for section in chunk.get("sections", [])
                if isinstance(section, dict) and "Y" in section
            }
            for local_x, local_z in ((0, 0), (8, 8)):
                ground = None
                water = None
                surface_name = "missing"
                for section_y in sorted(sections, reverse=True):
                    section = sections[section_y]
                    if "block_states" not in section:
                        continue
                    for local_y in range(15, -1, -1):
                        name = block_at(section, local_x, local_y, local_z)
                        kind = category(name)
                        block = name.removeprefix("minecraft:")
                        world_y = section_y * 16 + local_y
                        if kind == "skip" or kind == "vegetation" or block in PLANTS:
                            continue
                        if kind == "water":
                            if water is None:
                                water = world_y
                            continue
                        if surface_name == "missing":
                            surface_name = visible(name)
                        if block in COVER or block in CORAL:
                            continue
                        if kind == "ground":
                            ground = world_y
                            break
                    if ground is not None:
                        break
                if ground is None:
                    continue
                if want_dry and water is not None:
                    continue
                if want_ocean and water is None:
                    continue
                section = sections[ground >> 4]
                biome = biome_at(section, local_x, ground & 15, local_z)
                print(
                    f"{origin_x + local_x} {origin_z + local_z} {ground} "
                    f"{water if water is not None else 'none'} {surface_name} {biome}"
                )
                emitted += 1
                if emitted >= limit:
                    return


if __name__ == "__main__":
    main()
