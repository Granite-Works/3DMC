"""Print the shape of the 1.21.11 preliminary surface function. No coordinates."""

from __future__ import annotations

import json
import sys
from pathlib import Path


def shape(value: object, depth: int = 0) -> None:
    if depth > 8:
        return
    if isinstance(value, dict):
        kind = value.get("type")
        shown = []
        for key in ("xz_scale", "y_scale", "argument", "value", "min", "max", "from_y", "to_y", "from_value", "to_value", "cell_height", "lower_bound"):
            if key in value and not isinstance(value[key], (dict, list)):
                shown.append(f"{key}={value[key]}")
        if kind is not None or shown:
            print(f"{'  ' * depth}{kind or 'object'} {' '.join(shown)}")
        for key, child in value.items():
            if isinstance(child, (dict, list)):
                print(f"{'  ' * depth}{key}:")
                shape(child, depth + 1)
    elif isinstance(value, list):
        for child in value[:6]:
            shape(child, depth)


def main() -> None:
    cache = Path(sys.argv[1])
    settings = json.loads((cache / "data/minecraft/worldgen/noise_settings/overworld.json").read_text(encoding="utf-8"))
    router = settings["noise_router"]["preliminary_surface_level"]
    print("router", type(router).__name__)
    if isinstance(router, dict) and "upper_bound" in router:
        print("upper_bound")
        shape(router["upper_bound"])
        return
    if isinstance(router, str):
        name = router.replace("minecraft:", "")
        body = json.loads((cache / "data/minecraft/worldgen/density_function" / f"{name}.json").read_text(encoding="utf-8"))
        shape(body)
    else:
        shape(router)


if __name__ == "__main__":
    main()
