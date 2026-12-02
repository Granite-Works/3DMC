"""Print the type names in the 1.21.11 overworld factor function."""

from __future__ import annotations

import json
import sys
from pathlib import Path


def types(value: object, found: set[str]) -> None:
    if isinstance(value, dict):
        kind = value.get("type")
        if isinstance(kind, str):
            found.add(kind)
        for child in value.values():
            types(child, found)
    elif isinstance(value, list):
        for child in value:
            types(child, found)


def main() -> None:
    cache = Path(sys.argv[1])
    body = json.loads((cache / "data/minecraft/worldgen/density_function/overworld/factor.json").read_text(encoding="utf-8"))
    found: set[str] = set()
    types(body, found)
    print(" ".join(sorted(found)))


if __name__ == "__main__":
    main()
