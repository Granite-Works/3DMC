"""Print key names from official noise JSON. Does not print parameter values."""

from __future__ import annotations

import json
import zipfile
from pathlib import Path

JAR = Path(r"F:\3DMCWorld\tests\fixtures\reference-worlds\disposable\java-26.3\versions\26.3\server-26.3.jar")
OLD = Path(r"F:\3DMCWorld\tests\fixtures\reference-worlds\disposable\java-1.21.11\versions\1.21.11\server-1.21.11.jar")


def keys_of(archive: zipfile.ZipFile, name: str) -> str:
    with archive.open(name) as handle:
        loaded = json.load(handle)
    if isinstance(loaded, dict):
        return ",".join(sorted(loaded.keys()))
    return type(loaded).__name__


def main() -> None:
    for label, path in (("26.3", JAR), ("1.21.11", OLD)):
        with zipfile.ZipFile(path) as archive:
            names = sorted(
                name
                for name in archive.namelist()
                if name.startswith("data/minecraft/worldgen/noise/") and name.endswith(".json")
            )
            print(label, "noise_files", len(names))
            print(label, "sample", names[0], keys_of(archive, names[0]))
            with archive.open("data/minecraft/worldgen/noise_settings/overworld.json") as handle:
                settings = json.load(handle)
            noise = settings.get("noise")
            if isinstance(noise, dict):
                print(label, "settings.noise", ",".join(sorted(noise.keys())))
            untyped = []
            for name in archive.namelist():
                if not name.startswith("data/minecraft/worldgen/density_function/") or not name.endswith(".json"):
                    continue
                with archive.open(name) as handle:
                    loaded = json.load(handle)
                if not isinstance(loaded, dict) or "type" not in loaded:
                    untyped.append(name)
            print(label, "untyped_density", " ".join(untyped))


if __name__ == "__main__":
    main()
