"""Print the sorted position of freeze_top_layer.

The order is the same 26.3 preset stream used for the disks. This does not
draw a chunk and does not change an index.
"""

from __future__ import annotations

import subprocess
import zipfile

from feature_order import JAR, JAVAP, Builder, biome_features, distinct, parse_methods, sorted_steps


def position() -> tuple[int, int]:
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
    matches = [
        (step, index)
        for step, features in steps.items()
        for index, feature in enumerate(features)
        if feature == "minecraft:freeze_top_layer"
    ]
    if len(matches) != 1:
        raise SystemExit(f"freeze_top_layer positions={matches}")
    sand = [
        (step, index)
        for step, features in steps.items()
        for index, feature in enumerate(features)
        if feature == "minecraft:disk_sand"
    ]
    if sand != [(6, 30)]:
        raise SystemExit(f"disk_sand position changed: {sand}")
    return matches[0]


def main() -> int:
    found = position()
    if found != position():
        raise SystemExit("freeze position was not deterministic")
    print(f"minecraft:freeze_top_layer step={found[0]} position={found[1]}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
