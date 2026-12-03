"""Print biome temperature field names. No numeric values and no seeds."""

from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
VERSIONS = ("java-1.21.11", "java-26.3")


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
        / "biome"
    )


def report(version: str) -> int:
    folder = biome_dir(version)
    if not folder.exists():
        print(version, "missing")
        return 0
    modifiers: set[str] = set()
    frozen: list[str] = []
    snowy = "missing"
    for path in sorted(folder.rglob("*.json")):
        body = json.loads(path.read_text(encoding="utf-8"))
        modifier = body.get("temperature_modifier")
        if isinstance(modifier, str):
            name = modifier.split(":")[-1]
            modifiers.add(name)
            if name == "frozen":
                frozen.append(path.stem)
        if path.stem == "snowy_plains":
            snowy = "modifier" if isinstance(modifier, str) else "no-modifier"
    print(version, "modifiers", " ".join(sorted(modifiers)) or "none")
    print(version, "frozen", " ".join(frozen) or "none")
    print(version, "snowy_plains", snowy)
    return 0


def main() -> int:
    versions = sys.argv[1:] or list(VERSIONS)
    for version in versions:
        report(version)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
