"""Re-read labelled columns from an official disposable region directory.

Prints the biome and block at explicit positions, plus log and leaf counts
for the recorded surface columns. It does not print ore, chests, or loot.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

from read_chunk import biome_at, block_at, iter_chunks

BEACH_CELLS = [
    {"x": x, "y": 62, "z": z}
    for z in (8, 12, 16, 20, 24)
    for x in (240, 244, 248, 252, 256)
]
BEACH_CELLS.extend(
    [
        {"x": 248, "y": 60, "z": 16},
        {"x": 248, "y": 63, "z": 16},
        {"x": 251, "y": 62, "z": 19},
    ]
)

SURFACE_COLUMNS = [
    {"split": "tuning", "x": 0, "z": 0},
    {"split": "tuning", "x": 15, "z": 0},
    {"split": "tuning", "x": -1, "z": -1},
    {"split": "tuning", "x": 31, "z": -17},
    {"split": "tuning", "x": 128, "z": 256},
    {"split": "tuning", "x": -100, "z": 64},
    {"split": "tuning", "x": 63, "z": 64},
    {"split": "tuning", "x": 7, "z": 8},
    {"split": "holdout", "x": 200, "z": -200},
    {"split": "holdout", "x": -512, "z": 128},
    {"split": "holdout", "x": 1000, "z": 1000},
    {"split": "holdout", "x": -33, "z": 17},
    {"split": "holdout", "x": 255, "z": -1},
    {"split": "holdout", "x": 8, "z": -8},
    {"split": "holdout", "x": 4096, "z": 16},
    {"split": "holdout", "x": -2048, "z": 2048},
]


def load_needed(region_dir: Path, points: list[dict]) -> dict[tuple[int, int], dict]:
    chunks: dict[tuple[int, int], dict] = {}
    regions: set[Path] = set()
    wanted: set[tuple[int, int]] = set()
    for point in points:
        chunk_x = point["x"] >> 4
        chunk_z = point["z"] >> 4
        wanted.add((chunk_x, chunk_z))
        regions.add(region_dir / f"r.{chunk_x >> 5}.{chunk_z >> 5}.mca")
    for path in sorted(regions):
        if not path.is_file():
            continue
        for chunk in iter_chunks(path):
            key = (int(chunk["xPos"]), int(chunk["zPos"]))
            if key in wanted:
                chunks[key] = chunk
    return chunks


def section_map(chunk: dict) -> dict[int, dict]:
    sections = chunk.get("sections")
    if not isinstance(sections, list):
        raise ValueError("chunk has no sections")
    return {
        int(section["Y"]): section
        for section in sections
        if isinstance(section, dict) and "Y" in section
    }


def cell(chunk: dict, x: int, y: int, z: int) -> dict:
    sections = section_map(chunk)
    section = sections.get(y >> 4)
    if section is None:
        biome = "missing"
        block = "missing"
    else:
        biome = biome_at(section, x & 15, y & 15, z & 15)
        block = block_at(section, x & 15, y & 15, z & 15)
    return {
        "x": x,
        "y": y,
        "z": z,
        "biome": biome,
        "block": block,
        "data_version": chunk.get("DataVersion"),
    }


def vegetation_kind(name: str) -> str | None:
    bare = name.removeprefix("minecraft:")
    if bare.endswith(("_log", "_wood", "_stem")):
        return "log"
    if bare.endswith("_leaves"):
        return "leaf"
    return None


def column(chunk: dict, x: int, z: int, split: str) -> dict:
    sections = section_map(chunk)
    surface_y = None
    surface_block = "missing"
    log_count = 0
    leaf_count = 0
    for section_y in sorted(sections):
        section = sections[section_y]
        if "block_states" not in section:
            continue
        for local_y in range(16):
            name = block_at(section, x & 15, local_y, z & 15)
            kind = vegetation_kind(name)
            if kind == "log":
                log_count += 1
            elif kind == "leaf":
                leaf_count += 1
            if name not in {"minecraft:air", "missing"}:
                surface_y = section_y * 16 + local_y
                surface_block = name
    surface_biome = "missing"
    if surface_y is not None:
        section = sections.get(surface_y >> 4)
        if isinstance(section, dict):
            surface_biome = biome_at(section, x & 15, surface_y & 15, z & 15)
    return {
        "split": split,
        "x": x,
        "z": z,
        "surface_y": surface_y,
        "surface_block": surface_block,
        "surface_biome": surface_biome,
        "log_count": log_count,
        "leaf_count": leaf_count,
        "data_version": chunk.get("DataVersion"),
    }


def main() -> None:
    region_dir = Path(sys.argv[1])
    points = [*BEACH_CELLS, *SURFACE_COLUMNS]
    chunks = load_needed(region_dir, points)
    beach = []
    missing_beach = []
    for point in BEACH_CELLS:
        chunk = chunks.get((point["x"] >> 4, point["z"] >> 4))
        if chunk is None:
            missing_beach.append(point)
            continue
        beach.append(cell(chunk, point["x"], point["y"], point["z"]))
    columns = []
    missing_columns = []
    for point in SURFACE_COLUMNS:
        chunk = chunks.get((point["x"] >> 4, point["z"] >> 4))
        if chunk is None:
            missing_columns.append({"x": point["x"], "z": point["z"]})
            continue
        columns.append(column(chunk, point["x"], point["z"], point["split"]))
    json.dump(
        {
            "beach_cells": beach,
            "missing_beach": missing_beach,
            "columns": columns,
            "missing_columns": missing_columns,
        },
        sys.stdout,
        indent=2,
    )
    sys.stdout.write("\n")


if __name__ == "__main__":
    main()
