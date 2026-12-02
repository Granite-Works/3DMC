"""Count how biome_is entries are stored in the 1.21.11 overworld surface rule."""

from __future__ import annotations

import json
import sys
from pathlib import Path


def walk(value: object, counts: dict[str, int]) -> None:
    if isinstance(value, dict):
        if "biome_is" in value:
            entries = value["biome_is"]
            if isinstance(entries, list):
                for entry in entries:
                    if isinstance(entry, str):
                        kind = "tag" if entry.startswith("#") else "id"
                        counts[kind] = counts.get(kind, 0) + 1
                    elif isinstance(entry, dict):
                        counts["object"] = counts.get("object", 0) + 1
                    else:
                        counts[type(entry).__name__] = counts.get(type(entry).__name__, 0) + 1
        for child in value.values():
            walk(child, counts)
    elif isinstance(value, list):
        for child in value:
            walk(child, counts)


def main() -> None:
    cache = Path(sys.argv[1])
    settings = json.loads((cache / "data/minecraft/worldgen/noise_settings/overworld.json").read_text(encoding="utf-8"))
    counts: dict[str, int] = {}
    walk(settings["surface_rule"], counts)
    print(counts)


if __name__ == "__main__":
    main()
