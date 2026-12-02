"""Print the 1.21.11 preliminary-surface upper bound as types and numbers."""

from __future__ import annotations

import json
import sys
from pathlib import Path


def show(value: object, depth: int = 0) -> None:
    indent = "  " * depth
    if isinstance(value, dict):
        kind = str(value.get("type", "object")).replace("minecraft:", "")
        numbers = []
        for key, child in value.items():
            if isinstance(child, (int, float)) and key != "type":
                numbers.append(f"{key}={child}")
        argument = value.get("argument")
        if isinstance(argument, str):
            numbers.append("argument=" + argument.replace("minecraft:", ""))
        print(f"{indent}{kind} {' '.join(numbers)}".rstrip())
        for key, child in value.items():
            if isinstance(child, (dict, list)):
                print(f"{indent}{key}:")
                show(child, depth + 1)
    elif isinstance(value, list):
        for child in value:
            show(child, depth)
    else:
        print(f"{indent}{value}")


def main() -> None:
    cache = Path(sys.argv[1])
    settings = json.loads((cache / "data/minecraft/worldgen/noise_settings/overworld.json").read_text(encoding="utf-8"))
    show(settings["noise_router"]["preliminary_surface_level"]["upper_bound"])


if __name__ == "__main__":
    main()
