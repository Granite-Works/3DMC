"""Count world-generation JSON entries inside an official server jar.

Prints paths and counts only. It does not extract or print file bodies.
Nested jars are opened in memory.
"""

from __future__ import annotations

import sys
import zipfile
from collections import Counter
from pathlib import Path


def interesting(name: str) -> bool:
    lowered = name.replace("\\", "/")
    return "/worldgen/" in lowered or lowered.endswith("/worldgen") or "reports/" in lowered


def walk(archive: zipfile.ZipFile, prefix: str, counts: Counter[str], names: list[str]) -> None:
    for info in archive.infolist():
        name = info.filename
        if name.endswith(".jar"):
            with archive.open(info) as handle:
                data = handle.read()
            if data[:2] != b"PK":
                continue
            import io
            with zipfile.ZipFile(io.BytesIO(data)) as nested:
                walk(nested, f"{prefix}{name}!", counts, names)
            continue
        if not interesting(name):
            continue
        folder = "/".join(name.split("/")[:-1])
        counts[f"{prefix}{folder}"] += 1
        if name.endswith("noise_settings/overworld.json") or name.endswith("worldgen/noise_settings/overworld.json"):
            names.append(f"{prefix}{name}")


def main() -> None:
    path = Path(sys.argv[1])
    counts: Counter[str] = Counter()
    names: list[str] = []
    with zipfile.ZipFile(path) as archive:
        walk(archive, "", counts, names)
    print(f"archive={path.name} groups={len(counts)} named_overworld={len(names)}")
    for folder, count in sorted(counts.items()):
        print(f"{count:5d} {folder}")
    for name in names:
        print(f"overworld_settings {name}")


if __name__ == "__main__":
    main()
