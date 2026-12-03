"""Print material-rule type names. No values and no coordinates."""

from __future__ import annotations

import json
import sys
from pathlib import Path


def walk(value, found: set[str]) -> None:
    if isinstance(value, dict):
        kind = value.get("type")
        if isinstance(kind, str):
            found.add(kind.split(":")[-1])
        for child in value.values():
            walk(child, found)
    elif isinstance(value, list):
        for child in value:
            walk(child, found)


def references(value, found: set[str]) -> None:
    if isinstance(value, str) and value.startswith("minecraft:"):
        name = value.split(":")[-1]
        if "ore" in name or "debris" in name or "chest" in name or "treasure" in name:
            return
        found.add(name)
    elif isinstance(value, dict):
        for child in value.values():
            references(child, found)
    elif isinstance(value, list):
        for child in value:
            references(child, found)


def main() -> None:
    body = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    found: set[str] = set()
    names: set[str] = set()
    walk(body, found)
    references(body, names)
    print("types", " ".join(sorted(found)))
    print("names", " ".join(sorted(names)))


if __name__ == "__main__":
    main()
