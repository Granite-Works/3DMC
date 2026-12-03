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
            def named(leaf: str, kind: str) -> str:
                suffixes = (f"/worldgen/{kind}/{leaf}.json", f"/worldgen/configured_{kind}/{leaf}.json")
                return next((name for name in archive.namelist() if name.endswith(suffixes)), "")

            feature_name = named("trees_snowy", "feature")
            placed_name = named("trees_snowy", "placed_feature")
            if not feature_name or not placed_name:
                print(" no-json")
                continue
            feature = json.loads(archive.read(feature_name))
            placed = json.loads(archive.read(placed_name))
            child_types: dict[str, str] = {}
            for leaf in ("fallen_spruce_tree", "spruce_checked"):
                child_name = named(leaf, "feature")
                if not child_name:
                    placed_child = named(leaf, "placed_feature")
                    if not placed_child:
                        child_types[leaf] = "no-json"
                        continue
                    placed_body = json.loads(archive.read(placed_child))
                    feature_id = placed_body.get("feature")
                    child_types[leaf] = feature_id.split(":")[-1] if isinstance(feature_id, str) else "placed"
                    if isinstance(feature_id, str):
                        resolved = named(feature_id.split(":")[-1], "feature")
                        if resolved:
                            resolved_body = json.loads(archive.read(resolved))
                            child_types[leaf] += " " + str(resolved_body.get("type", "none")).split(":")[-1]
                    continue
                child = json.loads(archive.read(child_name))
                kind = str(child.get("type", "none")).split(":")[-1]
                if kind == "none":
                    kind = "keys " + " ".join(sorted(str(key) for key in child))
                child_types[leaf] = kind
            config_key_names: dict[str, str] = {}
            for leaf in ("fallen_tree", "spruce"):
                configured = named(leaf, "feature")
                if not configured:
                    match = next((name for name in archive.namelist() if name.endswith(f"/{leaf}.json")), "")
                    config_key_names[leaf] = match.split("worldgen/")[-1] if match else "no-json"
                    continue
                configured_body = json.loads(archive.read(configured))
                configured_config = configured_body.get("config")
                if isinstance(configured_config, dict):
                    config_key_names[leaf] = " ".join(sorted(configured_config))
                else:
                    config_key_names[leaf] = "top " + " ".join(sorted(str(key) for key in configured_body if key != "type"))
        placement = [
            str(item.get("type", "none")).split(":")[-1]
            for item in placed.get("placement", [])
            if isinstance(item, dict)
        ]
        print(" type", str(feature.get("type", "none")).split(":")[-1])
        print(" placement", " ".join(placement) or "none")
        chosen: list[str] = []

        def walk(value: object) -> None:
            if isinstance(value, dict):
                feature_id = value.get("feature")
                if isinstance(feature_id, str):
                    chosen.append(feature_id.split(":")[-1])
                for child in value.values():
                    walk(child)
            elif isinstance(value, list):
                for child in value:
                    walk(child)

        walk(feature)
        body = feature.get("config") if isinstance(feature.get("config"), dict) else feature
        default = body.get("default") if isinstance(body, dict) else None
        if isinstance(default, str):
            chosen.append(default.split(":")[-1])
        elif isinstance(default, dict):
            chosen.append(str(default.get("type", "inline")).split(":")[-1])
        print(" keys", " ".join(sorted(str(key) for key in feature)) or "none")
        config = feature.get("config")
        config_keys = " ".join(sorted(config)) if isinstance(config, dict) else "none"
        print(" config", config_keys)
        entries = body.get("features") if isinstance(body, dict) else None
        print(" choices", len(entries) if isinstance(entries, list) else 0)
        print(" features", " ".join(dict.fromkeys(chosen)) or "none")
        for leaf, kind in child_types.items():
            print(" ", leaf, kind)
        for leaf, key_names in config_key_names.items():
            print(" ", leaf, "keys", key_names)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
