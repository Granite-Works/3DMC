"""Print biome and tag names in material rules that mention snow. No numbers and no seeds."""

from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
VERSIONS = ("java-1.21.11", "java-26.3")
NEEDLES = ("minecraft:snow", "minecraft:snow_block", "minecraft:powder_snow")


def biome_dir(version: str) -> Path:
    return (
        ROOT
        / "tests"
        / "fixtures"
        / "reference-worlds"
        / "disposable"
        / version
        / "datapack-cache"
        / "data"
        / "minecraft"
        / "worldgen"
        / "material_rule"
    )


def names_in(value: object, found: set[str]) -> None:
    if isinstance(value, dict):
        for child in value.values():
            names_in(child, found)
    elif isinstance(value, list):
        for child in value:
            names_in(child, found)
    elif isinstance(value, str) and (value.startswith("minecraft:") or value.startswith("#minecraft:")):
        leaf = value.split(":")[-1]
        if leaf not in {"snow", "snow_block", "powder_snow", "block", "sequence", "condition"}:
            found.add(value)


def main() -> int:
    for version in VERSIONS:
        folder = biome_dir(version)
        print(version)
        if not folder.exists():
            print(" missing")
            continue
        for path in sorted(folder.rglob("*.json")):
            if "ore" in path.stem:
                continue
            text = path.read_text(encoding="utf-8")
            if not any(needle in text for needle in NEEDLES):
                continue
            found: set[str] = set()
            names_in(json.loads(text), found)
            biomes = sorted(name for name in found if "/biome" in name or name.startswith("#") or "snowy_plains" in name)
            print(path.stem, " ".join(biomes) or "no-biome-name")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
