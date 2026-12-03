"""Report the official freeze_top_layer feature names. No seeds and no rule bodies."""

from __future__ import annotations

import json
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
VERSIONS = {
    "java-1.21.11": ("1.21.11", "server-1.21.11.jar"),
    "java-26.3": ("26.3", "server-26.3.jar"),
}


def disposable(version: str) -> Path:
    return ROOT / "tests" / "fixtures" / "reference-worlds" / "disposable" / version


def feature_names(version: str) -> list[str]:
    path = (
        disposable(version)
        / "datapack-cache"
        / "data"
        / "minecraft"
        / "worldgen"
        / "biome"
        / "snowy_plains.json"
    )
    if not path.exists():
        return []
    body = json.loads(path.read_text(encoding="utf-8"))
    names: list[str] = []
    for step in body.get("features", []):
        if isinstance(step, list):
            names.extend(str(item).split(":")[-1] for item in step)
    return names


def main() -> int:
    for version, (folder, jar_name) in VERSIONS.items():
        names = feature_names(version)
        declared = "yes" if "freeze_top_layer" in names else "no"
        print(version, "snowy_plains", declared)
        jar = disposable(version) / "versions" / folder / jar_name
        if not jar.exists():
            print(version, "jar", "missing")
            continue
        with zipfile.ZipFile(jar) as archive:
            feature_name = next((name for name in archive.namelist() if name.endswith("feature/freeze_top_layer.json")), "")
            placed_name = next((name for name in archive.namelist() if name.endswith("placed_feature/freeze_top_layer.json")), "")
            if not feature_name or not placed_name:
                print(version, "jar", "no-json")
                continue
            feature = json.loads(archive.read(feature_name))
            placed = json.loads(archive.read(placed_name))
        placement = [item.get("type", "none").split(":")[-1] for item in placed.get("placement", []) if isinstance(item, dict)]
        print(version, "type", str(feature.get("type", "none")).split(":")[-1])
        print(version, "placement", " ".join(placement) or "none")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
