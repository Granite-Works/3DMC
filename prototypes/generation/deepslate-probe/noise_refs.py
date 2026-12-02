"""Print reference identifiers in overworld noise settings. Never prints object bodies."""

from __future__ import annotations

import json
import sys
import zipfile
from pathlib import Path


def describe(value: object, depth: int = 0) -> str:
    if isinstance(value, str):
        return "ref:" + value
    if isinstance(value, bool):
        return "bool:" + str(value).lower()
    if isinstance(value, (int, float)) and not isinstance(value, bool):
        return "number"
    if isinstance(value, list):
        return f"list:{len(value)}"
    if isinstance(value, dict):
        if depth >= 1:
            return "object:" + ",".join(sorted(value.keys())[:8])
        return "object"
    if value is None:
        return "null"
    return type(value).__name__


def main() -> None:
    with zipfile.ZipFile(Path(sys.argv[1])) as archive:
        with archive.open("data/minecraft/worldgen/noise_settings/overworld.json") as handle:
            settings = json.load(handle)
    print("default_block", describe(settings.get("default_block")))
    print("default_fluid", describe(settings.get("default_fluid")))
    print("material_rule", describe(settings.get("material_rule")))
    print("surface_rule", describe(settings.get("surface_rule"), 1))
    router = settings.get("noise_router")
    if isinstance(router, dict):
        for key in sorted(router):
            print("router." + key, describe(router[key]))
    aquifers = settings.get("aquifers")
    if isinstance(aquifers, dict):
        for key in sorted(aquifers):
            print("aquifers." + key, describe(aquifers[key]))
    elif "aquifers_enabled" in settings:
        print("aquifers_enabled", describe(settings.get("aquifers_enabled")))


if __name__ == "__main__":
    main()
