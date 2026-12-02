"""Print key names for 26.3 biome and dimension files. No parameter values."""

from __future__ import annotations

import json
import zipfile
from collections import Counter
from pathlib import Path

JAR = Path(r"F:\3DMCWorld\tests\fixtures\reference-worlds\disposable\java-26.3\versions\26.3\server-26.3.jar")


def main() -> None:
    keys: Counter[str] = Counter()
    with zipfile.ZipFile(JAR) as archive:
        interesting = [
            name
            for name in archive.namelist()
            if name.endswith(".json") and (
                "/worldgen/biome/" in name
                or "/dimension/" in name
                or name.endswith("worldgen/multi_noise_biome_source_parameter_list/")
                or "multi_noise" in name
            )
        ]
        print("files", len(interesting))
        folders: Counter[str] = Counter()
        for name in interesting:
            folder = name.rsplit("/", 1)[0]
            folders[folder] += 1
        for folder, count in sorted(folders.items()):
            print(count, folder)
        biomes = [name for name in interesting if "/worldgen/biome/" in name and name.endswith(".json")]
        with archive.open(biomes[0]) as handle:
            loaded = json.load(handle)
        if isinstance(loaded, dict):
            print("biome_keys", ",".join(sorted(loaded.keys())))
            for key, value in loaded.items():
                if isinstance(value, dict):
                    print("biome." + key, ",".join(sorted(value.keys())[:12]))
                elif isinstance(value, list):
                    print("biome." + key, "list", len(value))
                else:
                    print("biome." + key, type(value).__name__)


if __name__ == "__main__":
    main()
