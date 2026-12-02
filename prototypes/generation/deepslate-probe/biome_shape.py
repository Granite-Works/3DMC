"""Describe 26.3 biome and multi-noise parameter shapes. No climate numbers."""

from __future__ import annotations

import json
import zipfile
from pathlib import Path

JAR = Path(r"F:\3DMCWorld\tests\fixtures\reference-worlds\disposable\java-26.3\versions\26.3\server-26.3.jar")


def shape(value: object, depth: int = 0) -> str:
    if isinstance(value, dict):
        if depth >= 2:
            return "object:" + ",".join(sorted(value.keys())[:10])
        inner = ",".join(f"{key}={shape(child, depth + 1)}" for key, child in list(value.items())[:8])
        return "object{" + inner + "}"
    if isinstance(value, list):
        if not value:
            return "list:0"
        return f"list:{len(value)}:{shape(value[0], depth + 1)}"
    if isinstance(value, str):
        return "string"
    if isinstance(value, bool):
        return "bool"
    if isinstance(value, (int, float)):
        return "number"
    return type(value).__name__


def main() -> None:
    with zipfile.ZipFile(JAR) as archive:
        biomes = sorted(
            name for name in archive.namelist()
            if name.startswith("data/minecraft/worldgen/biome/") and name.endswith(".json")
        )
        with archive.open(biomes[0]) as handle:
            loaded = json.load(handle)
        print("biome_file", biomes[0].rsplit("/", 1)[1])
        print(shape(loaded))
        lists = sorted(
            name for name in archive.namelist()
            if "multi_noise_biome_source_parameter_list" in name and name.endswith(".json")
        )
        for name in lists:
            with archive.open(name) as handle:
                payload = json.load(handle)
            print("list", name.rsplit("/", 1)[1], shape(payload))


if __name__ == "__main__":
    main()
