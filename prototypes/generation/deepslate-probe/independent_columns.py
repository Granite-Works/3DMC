"""Seed-to-surface columns using Cubiomes biomes, not reference-world biomes.

The stored reference biome is counted only as a diagnostic comparison.
"""

from __future__ import annotations

import subprocess
import sys
import time
from pathlib import Path

PROBE = Path(__file__).resolve().parent
RUNNER = PROBE / "dist" / "deepslate-probe" / "column.js"
BIOMEGRID = PROBE.parents[0] / "xpple-biome-probe" / "biomegrid.exe"


def run_columns(cache: str, seed: str, rows: list[tuple[str, str, str]]) -> tuple[dict[tuple[str, str], dict[str, str]], float, str]:
    payload = "".join(f"{x} {z} {biome}\n" for x, z, biome in rows)
    started = time.perf_counter()
    result = subprocess.run(
        ["node", str(RUNNER), cache, seed, "26.3"],
        input=payload,
        text=True,
        capture_output=True,
        check=False,
    )
    elapsed = time.perf_counter() - started
    if result.returncode != 0:
        sys.stderr.write(result.stderr)
        raise SystemExit(result.returncode)
    predicted: dict[tuple[str, str], dict[str, str]] = {}
    for line in result.stdout.splitlines():
        parts = dict(item.split("=", 1) for item in line.split() if "=" in item)
        if "x" in parts and "z" in parts:
            predicted[(parts["x"], parts["z"])] = parts
    return predicted, elapsed, result.stderr.strip()


def biome_at(version: str, seed: str, x: str, z: str, y: str) -> str:
    result = subprocess.run(
        [str(BIOMEGRID), version, seed, "overworld", x, z, "1", "1", "4", y],
        text=True,
        capture_output=True,
        check=False,
    )
    if result.returncode != 0:
        sys.stderr.write(result.stderr)
        raise SystemExit(result.returncode)
    for line in result.stdout.splitlines():
        parts = dict(item.split("=", 1) for item in line.split() if "=" in item)
        if "biome" in parts:
            name = parts["biome"]
            return name if ":" in name else "minecraft:" + name
    raise SystemExit("biome sample missing")


def main() -> None:
    cache, seed = sys.argv[1], sys.argv[2]
    rows = [line.split() for line in sys.stdin.read().splitlines() if line.strip()]
    first, first_elapsed, first_memory = run_columns(cache, seed, [(row[0], row[1], "none") for row in rows])
    queries = []
    for row in rows:
        ground = first[(row[0], row[1])]["ground_y"]
        sample_y = ground if ground != "none" else "64"
        queries.append((row[0], row[1], biome_at("26.3", seed, row[0], row[1], sample_y)))
    second, second_elapsed, second_memory = run_columns(cache, seed, queries)
    biome_equal = ground_equal = water_equal = surface_equal = 0
    for x, z, ground, water, surface, reference_biome in rows:
        got = second[(x, z)]
        independent = next(biome for bx, bz, biome in queries if bx == x and bz == z)
        if independent == reference_biome:
            biome_equal += 1
        if got["ground_y"] == ground:
            ground_equal += 1
        if got["water_y"] == water:
            water_equal += 1
        if got["surface"] == surface:
            surface_equal += 1
    print(
        f"columns={len(rows)} independent_biome_equal={biome_equal} ground_equal={ground_equal} "
        f"water_equal={water_equal} surface_equal={surface_equal} "
        f"first_pass_s={first_elapsed:.3f} surface_pass_s={second_elapsed:.3f} "
        f"biome_origin=cubiomes accuracy=approximate vegetation=unsupported "
        f"first_memory={first_memory} surface_memory={second_memory}"
    )


if __name__ == "__main__":
    main()
