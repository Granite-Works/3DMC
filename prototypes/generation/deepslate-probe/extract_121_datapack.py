"""Copy Java 1.21.11 worldgen JSON into the gitignored disposable cache."""

from __future__ import annotations

import zipfile
from pathlib import Path

JAR = Path(r"F:\3DMCWorld\tests\fixtures\reference-worlds\disposable\java-1.21.11\versions\1.21.11\server-1.21.11.jar")
CACHE = Path(r"F:\3DMCWorld\tests\fixtures\reference-worlds\disposable\java-1.21.11\datapack-cache")
PREFIXES = (
    "data/minecraft/worldgen/density_function/",
    "data/minecraft/worldgen/noise/",
    "data/minecraft/worldgen/noise_settings/overworld.json",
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
    print(f"wrote={written}")


if __name__ == "__main__":
    main()
