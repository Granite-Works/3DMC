"""Print sorted step positions for the three overworld disks.

The order is the same 26.3 preset stream used for disk_sand. This does not
draw a chunk and does not change an index.
"""

from __future__ import annotations

import subprocess
import zipfile

from feature_order import JAR, JAVAP, Builder, biome_features, distinct, parse_methods, sorted_steps

NAMES = (
    "minecraft:disk_sand",
    "minecraft:disk_clay",
    "minecraft:disk_gravel",
)


def positions() -> list[tuple[str, int, int]]:
    text = subprocess.check_output(
        [str(JAVAP), "-c", "-p", "-classpath", str(JAR), "net.minecraft.world.level.biome.OverworldBiomeBuilder"],
        text=True,
        encoding="utf-8",
        errors="replace",
    )
    builder = Builder(parse_methods(text))
    builder.run("OverworldBiomeBuilder", [builder])
    builder.run("addBiomes", [builder, "consumer"])
    order = distinct(builder.emitted)
    if len(order) != 56:
        raise SystemExit(f"biome count changed: {len(order)}")
    with zipfile.ZipFile(JAR) as archive:
        steps = sorted_steps([biome_features(archive, name) for name in order])
    if steps == "cycle":
        raise SystemExit("feature order has a cycle")
    found = []
    for name in NAMES:
        matches = [
            (step, position)
            for step, features in steps.items()
            for position, feature in enumerate(features)
            if feature == name
        ]
        if len(matches) != 1:
            raise SystemExit(f"{name} positions={matches}")
        found.append((name, matches[0][0], matches[0][1]))
    return found


def main() -> int:
    found = positions()
    if found != positions():
        raise SystemExit("sorted disk positions were not deterministic")
    for name, step, position in found:
        print(f"{name} step={step} position={position}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
