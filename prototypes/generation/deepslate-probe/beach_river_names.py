"""Say whether beach and river are named in the official surface rules. No seeds."""

from __future__ import annotations

import json
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
VERSIONS = {
    "java-1.21.11": ("1.21.11", "server-1.21.11.jar"),
    "java-26.3": ("26.3", "server-26.3.jar"),
}
TARGETS = ("beach", "river")


def named(value: object, found: set[str]) -> None:
    if isinstance(value, str):
        leaf = value.split(":")[-1].split("/")[-1]
        if leaf in TARGETS or any(leaf.startswith(f"{target}_") for target in TARGETS):
            found.add(leaf)
    elif isinstance(value, dict):
        for child in value.values():
            named(child, found)
    elif isinstance(value, list):
        for child in value:
            named(child, found)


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
            settings_name = next(
                (name for name in archive.namelist() if name.endswith("/worldgen/noise_settings/overworld.json")),
                "",
            )
            if not settings_name:
                print(" no-settings")
                continue
            settings = json.loads(archive.read(settings_name))
            rule = settings.get("surface_rule", settings.get("material_rule"))
            found: set[str] = set()
            named(rule, found)
            print(" rule", " ".join(sorted(found)) if found else "none")
            for target in TARGETS:
                matches = sorted({
                    name.split("worldgen/")[-1]
                    for name in archive.namelist()
                    if name.endswith(f"/{target}.json") and "worldgen/" in name
                })
                print(" ", target, "files", " ".join(matches) if matches else "none")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
