"""Print the keys used by selected surface rule types. No values."""

from __future__ import annotations

import json
from pathlib import Path

PATH = (
    Path(__file__).resolve().parents[3]
    / "tests"
    / "fixtures"
    / "reference-worlds"
    / "disposable"
    / "java-1.21.11"
    / "datapack-cache"
    / "data"
    / "minecraft"
    / "worldgen"
    / "noise_settings"
    / "overworld.json"
)
WANTED = {"temperature", "noise_threshold", "hole", "steep", "bandlands"}


def walk(value, found: dict[str, set[str]]) -> None:
    if isinstance(value, dict):
        kind = value.get("type")
        if isinstance(kind, str):
            name = kind.split(":")[-1]
            if name in WANTED:
                found.setdefault(name, set()).update(key for key in value if key != "type")
        for child in value.values():
            walk(child, found)
    elif isinstance(value, list):
        for child in value:
            walk(child, found)


def main() -> None:
    if not PATH.exists():
        print("missing")
        return
    found: dict[str, set[str]] = {}
    walk(json.loads(PATH.read_text(encoding="utf-8")), found)
    for name in sorted(found):
        print(name, " ".join(sorted(found[name])))


if __name__ == "__main__":
    main()
