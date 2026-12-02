"""Count distinct key sets in official noise files."""

from __future__ import annotations

import json
import zipfile
from collections import Counter
from pathlib import Path

JARS = {
    "26.3": Path(r"F:\3DMCWorld\tests\fixtures\reference-worlds\disposable\java-26.3\versions\26.3\server-26.3.jar"),
    "1.21.11": Path(r"F:\3DMCWorld\tests\fixtures\reference-worlds\disposable\java-1.21.11\versions\1.21.11\server-1.21.11.jar"),
}


def main() -> None:
    for label, path in JARS.items():
        counts: Counter[str] = Counter()
        with zipfile.ZipFile(path) as archive:
            for name in archive.namelist():
                if not name.startswith("data/minecraft/worldgen/noise/") or not name.endswith(".json"):
                    continue
                with archive.open(name) as handle:
                    loaded = json.load(handle)
                if isinstance(loaded, dict):
                    counts[",".join(sorted(loaded.keys()))] += 1
                else:
                    counts[type(loaded).__name__] += 1
            with archive.open("data/minecraft/worldgen/density_function/zero.json") as handle:
                zero = json.load(handle)
            print(label, "zero_type", type(zero).__name__)
        for key, count in sorted(counts.items()):
            print(label, count, key)


if __name__ == "__main__":
    main()
