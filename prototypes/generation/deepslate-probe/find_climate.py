"""Locate climate-parameter JSON in the 26.3 jar. Prints paths and key names only."""

from __future__ import annotations

import json
import zipfile
from pathlib import Path

JAR = Path(r"F:\3DMCWorld\tests\fixtures\reference-worlds\disposable\java-26.3\versions\26.3\server-26.3.jar")
NEEDLES = ("continentalness", "weirdness", "erosion", "depth", "humidity")


def main() -> None:
    with zipfile.ZipFile(JAR) as archive:
        for name in archive.namelist():
            if not name.endswith(".json") or "worldgen" not in name:
                continue
            if name.startswith("data/minecraft/worldgen/biome/"):
                continue
            raw = archive.read(name)
            text = raw.decode("utf-8", errors="ignore")
            if any(needle in text for needle in NEEDLES):
                loaded = json.loads(raw)
                keys = ",".join(sorted(loaded.keys())[:12]) if isinstance(loaded, dict) else type(loaded).__name__
                print(name, keys)


if __name__ == "__main__":
    main()
