"""Print Deepslate parser case labels and 26.3 datapack type names."""

from __future__ import annotations

import json
import re
import urllib.request
import zipfile
from collections import Counter
from pathlib import Path

COMMIT = "ee4a40f06bdaece8657cf8b77fe9a99362da6ac9"
HEADERS = {"User-Agent": "3dmc-local-evaluation"}
JAR = Path(r"F:\3DMCWorld\tests\fixtures\reference-worlds\disposable\java-26.3\versions\26.3\server-26.3.jar")


def fetch(path: str) -> str:
    url = f"https://raw.githubusercontent.com/misode/deepslate/{COMMIT}/{path}"
    request = urllib.request.Request(url, headers=HEADERS)
    return urllib.request.urlopen(request, timeout=60).read().decode("utf-8")


def cases(text: str, label: str) -> None:
    found = re.findall(r"case '([^']+)'", text)
    print(label, ",".join(found))


def types_in_jar(prefix: str) -> Counter[str]:
    counts: Counter[str] = Counter()
    with zipfile.ZipFile(JAR) as archive:
        for name in archive.namelist():
            if not name.startswith(prefix) or not name.endswith(".json"):
                continue
            with archive.open(name) as handle:
                loaded = json.load(handle)
            if isinstance(loaded, dict) and isinstance(loaded.get("type"), str):
                counts[loaded["type"]] += 1
            elif isinstance(loaded, str):
                counts["reference"] += 1
            else:
                counts["untyped"] += 1
    return counts


def main() -> None:
    cases(fetch("src/worldgen/DensityFunction.ts"), "density")
    material = fetch("src/worldgen/MaterialSystem.ts")
    rule = material.split("export function fromJson(obj: unknown): MaterialRule", 1)[1]
    rule = rule.split("export function fromJson(obj: unknown): MaterialCondition", 1)[0]
    condition = material.split("export function fromJson(obj: unknown): MaterialCondition", 1)[1]
    cases(rule, "material_rule")
    cases(condition, "material_condition")
    print("material_rule_head")
    print("\n".join(rule.splitlines()[:40]))
    for prefix in (
        "data/minecraft/worldgen/density_function/",
        "data/minecraft/worldgen/material_rule/",
        "data/minecraft/worldgen/material_condition/",
        "data/minecraft/worldgen/noise/",
    ):
        print("JAR", prefix)
        for name, count in sorted(types_in_jar(prefix).items()):
            print(f"  {name} {count}")


if __name__ == "__main__":
    main()
