"""Declare one predicted snowy-plains chunk and score trees_snowy once.

The search grid and the sorted feature index are fixed before the probe.
The first scale-4 snowy_plains cell is the only chunk generated. The index
stays 49. This script does not print the seed.
"""

from __future__ import annotations

import re
import secrets
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
PROBE = Path(__file__).resolve().parent
sys.path.insert(0, str(PROBE))
sys.path.insert(0, str(PROBE.parent / "reference-sample"))

from feature_order import log_columns
from forest_tree_positions import FeatureRandom
from read_chunk import iter_chunks

DECLARATION = ROOT / "tests" / "evidence" / "GEN-06" / "2026-12-07-predicted-snowy-declaration.md"
RESULT = ROOT / "tests" / "evidence" / "GEN-06" / "2026-12-07-predicted-snowy-chunk.md"
WORLD = ROOT / "tests" / "fixtures" / "reference-worlds" / "disposable" / "java-26.3-fresh-e-2026-12-07"
BIOMEGRID = ROOT / "prototypes" / "generation" / "xpple-biome-probe" / "biomegrid.exe"
ORIGIN = -248
COUNT = 32
STEP = 16
FEATURE_STEP = 9
FEATURE_INDEX = 49


def known_seeds() -> set[int]:
    found: set[int] = set()
    for path in (ROOT / "tests" / "evidence").rglob("*.md"):
        for match in re.findall(r"\d{15,}", path.read_text(encoding="utf-8")):
            found.add(int(match))
    return found


def new_seed(used: set[int]) -> int:
    for _ in range(16):
        candidate = (1 << 62) + secrets.randbits(60)
        if candidate not in used:
            return candidate
    raise SystemExit("no fresh seed")


def first_snowy(seed: int) -> tuple[int, int] | None:
    result = subprocess.run(
        [
            str(BIOMEGRID),
            "26.3",
            str(seed),
            "overworld",
            str(ORIGIN),
            str(ORIGIN),
            str(COUNT),
            str(COUNT),
            str(STEP),
        ],
        check=True,
        text=True,
        capture_output=True,
    )
    for line in result.stdout.splitlines():
        if "biome=snowy_plains" not in line.split():
            continue
        parts = dict(item.split("=", 1) for item in line.split() if "=" in item)
        return int(parts["x"]), int(parts["z"])
    return None


def write_declaration(seed: int, chosen: tuple[int, int] | None) -> None:
    chosen_line = "None in the declared grid."
    if chosen is not None:
        chosen_line = f"Block {chosen[0]}, {chosen[1]} before generation."
    DECLARATION.parent.mkdir(parents=True, exist_ok=True)
    DECLARATION.write_text(
        "\n".join(
            [
                "# Predicted snowy plains chunk, declared before generation",
                "",
                "| Field | Value |",
                "|---|---|",
                "| Date | 2026-12-07 |",
                "| Test | GEN-06 diagnostic. This declaration is not a pass. |",
                "| Edition / version | Java 26.3 |",
                f"| Seed | {seed} |",
                f"| Search | Scale 4 at Y 64. Origin {ORIGIN}, {ORIGIN}. {COUNT} by {COUNT} samples, step {STEP}. |",
                "| Choice | The first sample whose predicted name is snowy_plains. No later sample is tried. |",
                f"| Chosen | {chosen_line} |",
                "| Feature | trees_snowy, vegetation step 9, sorted position 49. The index stays 49. |",
                "",
                "The world directory is tests/fixtures/reference-worlds/disposable/java-26.3-fresh-e-2026-12-07.",
                "",
            ]
        ),
        encoding="utf-8",
    )


def snowy_positions(world_seed: int, chunk_x: int, chunk_z: int) -> list[tuple[int, int]]:
    origin_x = chunk_x * 16
    origin_z = chunk_z * 16
    random = FeatureRandom()
    decoration = random.set_decoration_seed(world_seed, origin_x, origin_z)
    random.set_feature_seed(decoration, FEATURE_INDEX, FEATURE_STEP)
    count = 0 if random.next_int(10) < 9 else 1
    return [
        (origin_x + random.next_int(16), origin_z + random.next_int(16))
        for _ in range(count)
    ]


def score(seed: int, chunk_x: int, chunk_z: int) -> None:
    attempts = snowy_positions(seed, chunk_x, chunk_z)
    if attempts != snowy_positions(seed, chunk_x, chunk_z):
        raise SystemExit("snowy draw was not deterministic")
    region_x = chunk_x >> 5
    region_z = chunk_z >> 5
    region = (
        WORLD
        / "world"
        / "dimensions"
        / "minecraft"
        / "overworld"
        / "region"
        / f"r.{region_x}.{region_z}.mca"
    )
    columns: set[tuple[int, int]] = set()
    if region.exists():
        for chunk in iter_chunks(region):
            if int(chunk.get("xPos", -999999)) == chunk_x and int(chunk.get("zPos", -999999)) == chunk_z:
                columns = log_columns(chunk)
                break
    hits = sum(position in columns for position in attempts)
    nearest = "none"
    if attempts and columns:
        nearest = str(
            min(
                max(abs(x - column_x), abs(z - column_z))
                for x, z in attempts
                for column_x, column_z in columns
            )
        )
    RESULT.write_text(
        "\n".join(
            [
                "# Predicted snowy plains chunk",
                "",
                "| Field | Value |",
                "|---|---|",
                "| Date | 2026-12-07 |",
                "| Test | GEN-06 diagnostic. The row stays not started. |",
                f"| Chunk | {chunk_x}, {chunk_z} |",
                f"| Count | {len(attempts)} |",
                f"| Log columns | {len(columns)} |",
                f"| Hits | {hits} |",
                f"| Nearest | {nearest} |",
                "",
                "The draw uses the chunk-generator xoroshiro source at the sorted step position 49. The count is 0 with weight 9 and 1 with weight 1, then in_square. The trunk placer was not applied. No other index was tried. GEN-06 stays not started.",
                "",
            ]
        ),
        encoding="utf-8",
    )
    print(f"chunk={chunk_x},{chunk_z} count={len(attempts)} logs={len(columns)} hits={hits} nearest={nearest}")


def main() -> int:
    if DECLARATION.exists():
        print("declaration-exists")
        return 0
    seed = new_seed(known_seeds())
    chosen = first_snowy(seed)
    write_declaration(seed, chosen)
    if chosen is None:
        print("predicted_snowy=none")
        return 0
    x, z = chosen
    chunk_x = x // 16
    chunk_z = z // 16
    block_x = chunk_x * 16
    block_z = chunk_z * 16
    completed = subprocess.run(
        [
            sys.executable,
            str(PROBE / "fresh_overworld.py"),
            str(WORLD),
            str(seed),
            str(block_x),
            str(block_z),
            str(block_x + 15),
            str(block_z + 15),
        ]
    )
    if completed.returncode != 0:
        print(f"generator={completed.returncode}")
        return completed.returncode
    score(seed, chunk_x, chunk_z)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
