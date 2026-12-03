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


def result_names(value: object, names: set[str]) -> None:
    if isinstance(value, dict):
        state = value.get("result_state")
        if isinstance(state, dict) and isinstance(state.get("Name"), str):
            names.add(str(state["Name"]).split(":")[-1])
        for child in value.values():
            result_names(child, names)
    elif isinstance(value, list):
        for child in value:
            result_names(child, names)


def beach_context(value: object, kind: str, found: set[str]) -> None:
    if isinstance(value, dict):
        next_kind = str(value.get("type", kind)).split(":")[-1]
        biome_is = value.get("biome_is")
        if isinstance(biome_is, list) and any(isinstance(item, str) and item.split(":")[-1] == "beach" for item in biome_is):
            found.add(f"condition {next_kind}")
        if_true = value.get("if_true")
        nested: set[str] = set()
        if if_true is not None:
            beach_context(if_true, next_kind, nested)
        if any(item.startswith("condition ") for item in nested):
            names: set[str] = set()
            result_names(value.get("then_run"), names)
            if names:
                found.add("then " + " ".join(sorted(names)))
        found.update(nested)
        for key, child in value.items():
            if key != "if_true":
                beach_context(child, next_kind, found)
    elif isinstance(value, list):
        for child in value:
            beach_context(child, kind, found)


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
            context: set[str] = set()
            beach_context(rule, "none", context)
            print(" rule", " ".join(sorted(found)) if found else "none")
            print(" beach", " ".join(sorted(context)) if context else "none")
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
