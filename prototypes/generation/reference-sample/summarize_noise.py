"""Print the shape of official overworld noise settings, not the file body."""

from __future__ import annotations

import json
import sys
import zipfile
from pathlib import Path


def load_overworld(path: Path) -> dict:
    with zipfile.ZipFile(path) as archive:
        with archive.open("data/minecraft/worldgen/noise_settings/overworld.json") as handle:
            loaded = json.load(handle)
    if not isinstance(loaded, dict):
        raise SystemExit("noise settings are not an object")
    return loaded


def router_names(value: object) -> list[str]:
    if not isinstance(value, dict):
        return []
    return sorted(value.keys())


def main() -> None:
    settings = load_overworld(Path(sys.argv[1]))
    print("top " + ",".join(sorted(settings.keys())))
    for key in ("sea_level", "ore_veins_enabled", "aquifers_enabled", "legacy_random_source", "disable_mob_generation"):
        if key in settings:
            print(f"{key}={settings[key]}")
    for key in ("default_block", "default_fluid", "aquifers", "material_rule"):
        value = settings.get(key)
        if isinstance(value, dict):
            print(f"{key}_type=object keys={','.join(sorted(value.keys())[:12])}")
        elif isinstance(value, str):
            print(f"{key}_type=reference")
        elif value is None:
            print(f"{key}_type=absent")
        else:
            print(f"{key}_type={type(value).__name__}")
    print("noise_router " + ",".join(router_names(settings.get("noise_router"))))
    surface = settings.get("surface_rule")
    if isinstance(surface, dict):
        print("surface_rule_type=" + str(surface.get("type", "object")))
    elif isinstance(surface, str):
        print("surface_rule_ref=yes")
    else:
        print("surface_rule=absent")
    spawn = settings.get("spawn_target")
    print("spawn_target_count=" + str(len(spawn) if isinstance(spawn, list) else 0))


if __name__ == "__main__":
    main()
