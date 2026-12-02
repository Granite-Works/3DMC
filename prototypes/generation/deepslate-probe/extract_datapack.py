"""Copy Java 26.3 worldgen JSON into the gitignored disposable cache.

The cache is a local input for the Deepslate prototype. It is not committed.
"""

from __future__ import annotations

import zipfile
from pathlib import Path

JAR = Path(r"F:\3DMCWorld\tests\fixtures\reference-worlds\disposable\java-26.3\versions\26.3\server-26.3.jar")
CACHE = Path(r"F:\3DMCWorld\tests\fixtures\reference-worlds\disposable\java-26.3\datapack-cache")
PREFIXES = (
    "data/minecraft/worldgen/density_function/",
    "data/minecraft/worldgen/noise/",
    "data/minecraft/worldgen/noise_settings/overworld.json",
    "data/minecraft/worldgen/material_rule/",
    "data/minecraft/worldgen/material_condition/",
    "data/minecraft/worldgen/biome/",
    "data/minecraft/tags/worldgen/biome/",
)


def main() -> None:
    written = 0
    with zipfile.ZipFile(JAR) as archive:
        for name in archive.namelist():
            if not name.endswith(".json"):
                continue
            if not any(name.startswith(prefix) or name == prefix for prefix in PREFIXES):
                continue
            target = CACHE / name
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(archive.read(name))
            written += 1
    print(f"wrote={written} cache={CACHE}")


if __name__ == "__main__":
    main()
