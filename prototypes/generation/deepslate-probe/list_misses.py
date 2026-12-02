"""Print preliminary-seed columns whose ground or surface disagrees.

Ore, chest, and buried-treasure names are replaced with hidden.
"""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path

RUNNER = Path(__file__).resolve().parent / "dist" / "deepslate-probe" / "column.js"
HIDDEN = ("_ore", "ancient_debris", "chest", "barrel", "spawner", "treasure")


def visible(name: str) -> str:
    block = name.removeprefix("minecraft:")
    if any(part in block for part in HIDDEN):
        return "hidden"
    return name


def main() -> None:
    cache, seed = sys.argv[1], sys.argv[2]
    rows = [line.split() for line in sys.stdin.read().splitlines() if line.strip()]
    payload = "".join(f"{row[0]} {row[1]} {row[5]}\n" for row in rows)
    started = subprocess.run(
        ["node", str(RUNNER), cache, seed, "26.3"],
        input=payload,
        text=True,
        capture_output=True,
        check=False,
    )
    if started.returncode != 0:
        sys.stderr.write(started.stderr)
        raise SystemExit(started.returncode)
    predicted = {}
    for line in started.stdout.splitlines():
        parts = dict(item.split("=", 1) for item in line.split() if "=" in item)
        predicted[(parts["x"], parts["z"])] = parts
    for x, z, ground, water, surface, biome in rows:
        got = predicted[(x, z)]
        ground_delta = "na" if got["ground_y"] == "none" else str(int(got["ground_y"]) - int(ground))
        if got["ground_y"] == ground and got["water_y"] == water and visible(got["surface"]) == surface:
            continue
        print(
            f"{x} {z} ground {ground}->{got['ground_y']} ({ground_delta}) "
            f"water {water}->{got['water_y']} surface {surface}->{visible(got['surface'])} biome {biome}"
        )


if __name__ == "__main__":
    main()
