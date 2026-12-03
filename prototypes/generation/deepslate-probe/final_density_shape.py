"""Print the top of the 1.21.11 final_density function. No coordinates."""

from __future__ import annotations

import json
import sys
from pathlib import Path


def show(value: object, depth: int = 0) -> None:
    if depth > 5:
        return
    indent = "  " * depth
    if isinstance(value, dict):
        kind = str(value.get("type", "object")).replace("minecraft:", "")
        extras = []
        for key in ("cell_size_xz", "cell_size_y", "xz_scale", "y_scale", "argument"):
            child = value.get(key)
            if isinstance(child, (int, float, str)):
                extras.append(f"{key}={child}")
        print(f"{indent}{kind} {' '.join(extras)}".rstrip())
        for key, child in value.items():
            if isinstance(child, (dict, list)):
                print(f"{indent}{key}:")
                show(child, depth + 1)
    elif isinstance(value, list):
        for child in value[:4]:
            show(child, depth)
    elif isinstance(value, str):
        print(f"{indent}{value.replace('minecraft:', '')}")


def main() -> None:
    cache = Path(sys.argv[1])
    settings = json.loads((cache / "data/minecraft/worldgen/noise_settings/overworld.json").read_text(encoding="utf-8"))
    router = settings["noise_router"]["final_density"]
    show(router)
    noise = settings["noise"]
    print("noise", {key: noise[key] for key in ("height", "min_y", "size_horizontal", "size_vertical") if key in noise})


if __name__ == "__main__":
    main()
