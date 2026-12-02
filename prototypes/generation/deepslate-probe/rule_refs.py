"""Report whether non-ore material rules reference ore-vein rules."""

from __future__ import annotations

import zipfile
from pathlib import Path

JAR = Path(r"F:\3DMCWorld\tests\fixtures\reference-worlds\disposable\java-26.3\versions\26.3\server-26.3.jar")
PREFIX = "data/minecraft/worldgen/material_rule/"


def main() -> None:
    with zipfile.ZipFile(JAR) as archive:
        names = [name for name in archive.namelist() if name.startswith(PREFIX) and name.endswith(".json")]
        ore = [name for name in names if "ore_vein" in name]
        print("ore_rule_files", len(ore))
        for name in names:
            if "ore_vein" in name:
                continue
            text = archive.read(name).decode("utf-8")
            if "ore_vein" in text:
                print("references_ore", name)


if __name__ == "__main__":
    main()
