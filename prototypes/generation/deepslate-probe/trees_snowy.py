"""Report trees_snowy type and placement names. No counts and no seeds."""

from __future__ import annotations

import json
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
VERSIONS = {
    "java-1.21.11": ("1.21.11", "server-1.21.11.jar"),
    "java-26.3": ("26.3", "server-26.3.jar"),
}


def main() -> int:
    for version, (folder, jar_name) in VERSIONS.items():
        jar = (
            ROOT
            / "tests"
            / "fixtures"
            / "reference-worlds"
            / "disposable"
            / version
            / "versions"
            / folder
            / jar_name
        )
        print(version)
        if not jar.exists():
            print(" missing")
            continue
        with zipfile.ZipFile(jar) as archive:
            feature_name = next((name for name in archive.namelist() if name.endswith("feature/trees_snowy.json")), "")
            placed_name = next((name for name in archive.namelist() if name.endswith("placed_feature/trees_snowy.json")), "")
            if not feature_name or not placed_name:
                print(" no-json")
                continue
            feature = json.loads(archive.read(feature_name))
            placed = json.loads(archive.read(placed_name))
        placement = [
            str(item.get("type", "none")).split(":")[-1]
            for item in placed.get("placement", [])
            if isinstance(item, dict)
        ]
        print(" type", str(feature.get("type", "none")).split(":")[-1])
        print(" placement", " ".join(placement) or "none")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
