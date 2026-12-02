"""Separate the density zero-crossing from the aquifer ground.

Counts only. Coordinates are not printed.
"""

from __future__ import annotations

import subprocess
import sys
from collections import Counter
from pathlib import Path

PROBE = Path(__file__).resolve().parent
RUNNER = PROBE / "dist" / "deepslate-probe" / "column.js"
SAMPLE = PROBE / "sample_columns.py"


def sample(region: str, limit: str, mode: str) -> list[list[str]]:
    args = ["py", "-3", str(SAMPLE), region, limit, mode]
    result = subprocess.run(args, text=True, capture_output=True, check=False)
    if result.returncode != 0:
        sys.stderr.write(result.stderr)
        raise SystemExit(result.returncode)
    return [line.split() for line in result.stdout.splitlines() if line.strip()]


def main() -> None:
    cache, seed, region, mode, limit = sys.argv[1:6]
    rows = sample(region, limit, mode)
    payload = "".join(f"{row[0]} {row[1]} {row[5]}\n" for row in rows)
    started = subprocess.run(
        ["node", str(RUNNER), cache, seed, "26.3", "stage"],
        input=payload,
        text=True,
        capture_output=True,
        check=False,
    )
    if started.returncode != 0:
        sys.stderr.write(started.stderr)
        raise SystemExit(started.returncode)
    sys.stderr.write(started.stderr)
    predicted: dict[tuple[str, str], dict[str, str]] = {}
    for line in started.stdout.splitlines():
        parts = dict(item.split("=", 1) for item in line.split() if "=" in item)
        if "x" in parts:
            predicted[(parts["x"], parts["z"])] = parts
    density_delta: Counter[int] = Counter()
    aquifer_delta: Counter[int] = Counter()
    same = density_match = aquifer_match = 0
    for x, z, ground, _water, _surface, _biome in rows:
        got = predicted[(x, z)]
        official = int(ground)
        density_y = got["density_ground_y"]
        aquifer_y = got["ground_y"]
        if density_y == aquifer_y:
            same += 1
        if density_y != "none":
            delta = int(density_y) - official
            density_delta[delta] += 1
            if delta == 0:
                density_match += 1
        if aquifer_y != "none":
            delta = int(aquifer_y) - official
            aquifer_delta[delta] += 1
            if delta == 0:
                aquifer_match += 1
    print(
        f"mode={mode} columns={len(rows)} density_equal={density_match} "
        f"aquifer_equal={aquifer_match} density_equals_aquifer={same}"
    )
    print("density_delta " + " ".join(f"{delta}:{count}" for delta, count in sorted(density_delta.items())))
    print("aquifer_delta " + " ".join(f"{delta}:{count}" for delta, count in sorted(aquifer_delta.items())))


if __name__ == "__main__":
    main()
