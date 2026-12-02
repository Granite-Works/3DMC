"""Count material-rule type names in the local 26.3 cache."""

from __future__ import annotations

import json
from collections import Counter
from pathlib import Path

CACHE = Path(r"F:\3DMCWorld\tests\fixtures\reference-worlds\disposable\java-26.3\datapack-cache")


def walk(value: object, counts: Counter[str]) -> None:
    if isinstance(value, dict):
        kind = value.get("type")
        if isinstance(kind, str):
            counts[kind] += 1
        for child in value.values():
            walk(child, counts)
    elif isinstance(value, list):
        for child in value:
            walk(child, counts)


def main() -> None:
    counts: Counter[str] = Counter()
    for path in (CACHE / "data/minecraft/worldgen/material_rule").rglob("*.json"):
        walk(json.loads(path.read_text(encoding="utf-8")), counts)
    for name, count in sorted(counts.items()):
        print(count, name)
    print("--- condition ---")
    counts = Counter()
    for folder in ("material_condition", "material_rule"):
        for path in (CACHE / "data/minecraft/worldgen" / folder).rglob("*.json"):
            walk(json.loads(path.read_text(encoding="utf-8")), counts)
    for name, count in sorted(counts.items()):
        if name.startswith("minecraft:") and name.split(":", 1)[1] not in {"block", "sequence", "condition", "ore_vein"}:
            print(name)


if __name__ == "__main__":
    main()
