"""Print the type chain of the aquifer spread function. No noise bodies."""

from __future__ import annotations

import json
import sys
from pathlib import Path


def chain(value, root: Path, depth: int = 0) -> str:
    if depth > 6:
        return "..."
    if isinstance(value, str):
        name = value.split(":")[-1]
        path = root / "density_function" / f"{name}.json"
        return f"ref({name})->{chain(json.loads(path.read_text(encoding='utf-8')), root, depth + 1)}"
    if isinstance(value, dict):
        kind = str(value.get("type", "object")).split(":")[-1]
        kids = []
        for key in ("argument", "input", "argument1", "left", "argument2", "right"):
            if key in value:
                kids.append(chain(value[key], root, depth + 1))
        if kids:
            return f"{kind}({', '.join(kids)})"
        return kind
    if isinstance(value, (int, float)):
        return "number"
    return type(value).__name__


def main() -> None:
    cache = Path(sys.argv[1])
    settings = json.loads((cache / "worldgen" / "noise_settings" / "overworld.json").read_text(encoding="utf-8"))
    root = cache / "worldgen"
    for key in ("fluid_level_spread", "fluid_level_floodedness"):
        value = settings["aquifers"][key]
        print(key, chain(value, root))
        body = value
        if isinstance(value, str):
            name = value.split(":")[-1]
            body = json.loads((root / "density_function" / f"{name}.json").read_text(encoding="utf-8"))
        if isinstance(body, dict):
            print(" ", key, "keys", sorted(body.keys()))


if __name__ == "__main__":
    main()
