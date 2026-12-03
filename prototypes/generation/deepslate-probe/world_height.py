"""Print official min_y and height for the three dimensions. No seeds."""

from __future__ import annotations

import json
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
VERSIONS = {
    "java-1.21.11": ("1.21.11", "server-1.21.11.jar"),
    "java-26.3": ("26.3", "server-26.3.jar"),
}
DIMENSIONS = ("overworld", "nether", "end")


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
            for dimension in DIMENSIONS:
                name = next(
                    (
                        item
                        for item in archive.namelist()
                        if item.endswith(f"/worldgen/noise_settings/{dimension}.json")
                    ),
                    "",
                )
                if not name:
                    print(" ", dimension, "no-json")
                    continue
                body = json.loads(archive.read(name))
                if not isinstance(body, dict):
                    print(" ", dimension, "not-object")
                    continue
                noise = body.get("noise")
                if not isinstance(noise, dict):
                    print(" ", dimension, "noise", "none")
                    continue
                print(
                    " ",
                    dimension,
                    "min_y",
                    noise.get("min_y", "none"),
                    "height",
                    noise.get("height", "none"),
                )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
