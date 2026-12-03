"""Count worldgen files that mention snow. Names and counts only. No seeds."""

from __future__ import annotations

from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
VERSIONS = ("java-1.21.11", "java-26.3")
NEEDLES = ("minecraft:snow", "minecraft:snow_block", "minecraft:powder_snow")


def main() -> int:
    for version in VERSIONS:
        base = (
            ROOT
            / "tests"
            / "fixtures"
            / "reference-worlds"
            / "disposable"
            / version
            / "datapack-cache"
            / "data"
            / "minecraft"
            / "worldgen"
        )
        print(version)
        if not base.exists():
            print(" missing")
            continue
        for folder in sorted(path for path in base.iterdir() if path.is_dir()):
            count = 0
            for file in folder.rglob("*.json"):
                text = file.read_text(encoding="utf-8")
                if any(needle in text for needle in NEEDLES):
                    count += 1
            if count:
                print(f" {folder.name} {count}")
            if folder.name == "material_rule":
                stems = [
                    file.stem
                    for file in sorted(folder.rglob("*.json"))
                    if "ore" not in file.stem and any(needle in file.read_text(encoding="utf-8") for needle in NEEDLES)
                ]
                if stems:
                    print(" material_rule_names", " ".join(stems))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
