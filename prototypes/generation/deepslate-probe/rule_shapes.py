"""Print key sets for unsupported material rule and condition types."""

from __future__ import annotations

import json
from pathlib import Path

CACHE = Path(r"F:\3DMCWorld\tests\fixtures\reference-worlds\disposable\java-26.3\datapack-cache\data\minecraft\worldgen")
WANTED = {"minecraft:bandlands", "minecraft:hole", "minecraft:steep"}


def walk(value: object, found: list[tuple[str, str]]) -> None:
    if isinstance(value, dict):
        kind = value.get("type")
        if isinstance(kind, str) and kind in WANTED:
            found.append((kind, ",".join(sorted(key for key in value.keys() if key != "type"))))
        for child in value.values():
            walk(child, found)
    elif isinstance(value, list):
        for child in value:
            walk(child, found)


def main() -> None:
    found: list[tuple[str, str]] = []
    for path in CACHE.rglob("*.json"):
        walk(json.loads(path.read_text(encoding="utf-8")), found)
    for kind, keys in sorted(set(found)):
        print(kind, keys or "(no other keys)")


if __name__ == "__main__":
    main()
