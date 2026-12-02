"""List generated chunks and allowed structure starts.

Buried treasure, chests, and ore ids are skipped and not printed.
"""

from __future__ import annotations

import sys
from pathlib import Path

from read_chunk import iter_chunks

ALLOWED = (
    ("village", "minecraft:village"),
    ("ocean_ruin", "minecraft:ocean_ruin"),
    ("shipwreck", "minecraft:shipwreck"),
    ("mineshaft", "minecraft:mineshaft"),
    ("ruined_portal", "minecraft:ruined_portal"),
)
SKIPPED = ("buried", "treasure", "chest", "ore")


def kind_for(structure_id: str) -> str | None:
    lowered = structure_id.lower()
    if any(word in lowered for word in SKIPPED):
        return None
    for kind, prefix in ALLOWED:
        if structure_id.startswith(prefix):
            return kind
    return None


def main() -> None:
    region_dir = Path(sys.argv[1])
    seen: set[tuple[int, int]] = set()
    for path in sorted(region_dir.glob("r.*.*.mca")):
        for chunk in iter_chunks(path):
            x = int(chunk["xPos"])
            z = int(chunk["zPos"])
            if (x, z) in seen:
                continue
            seen.add((x, z))
            print(f"gen {x} {z}")
            structures = chunk.get("structures")
            if not isinstance(structures, dict):
                continue
            starts = structures.get("starts")
            if not isinstance(starts, dict):
                continue
            for structure_id in starts:
                if not isinstance(structure_id, str):
                    continue
                kind = kind_for(structure_id)
                if kind is None:
                    continue
                print(f"{kind} {x} {z}")


if __name__ == "__main__":
    main()
