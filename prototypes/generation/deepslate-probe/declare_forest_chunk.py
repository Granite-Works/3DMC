"""Declare one predicted forest chunk, generate it, and score the tree draw once.

The search grid is fixed before the probe runs. The first scale-4 forest cell is the
only chunk generated. The tree index stays 2. This script does not print the seed.
"""

from __future__ import annotations

import re
import secrets
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
PROBE = Path(__file__).resolve().parent
EVIDENCE = ROOT / "tests" / "evidence" / "GEN-04" / "2026-12-07-predicted-forest-declaration.md"
WORLD = ROOT / "tests" / "fixtures" / "reference-worlds" / "disposable" / "java-26.3-fresh-d-2026-12-07"
BIOMEGRID = ROOT / "prototypes" / "generation" / "xpple-biome-probe" / "biomegrid.exe"
ORIGIN = -248
COUNT = 32
STEP = 16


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


def first_forest(seed: int) -> tuple[int, int] | None:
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
        if "biome=forest" not in line.split():
            continue
        parts = dict(item.split("=", 1) for item in line.split() if "=" in item)
        return int(parts["x"]), int(parts["z"])
    return None


def write_declaration(seed: int, chosen: tuple[int, int] | None) -> None:
    chosen_line = "None in the declared grid."
    if chosen is not None:
        chosen_line = f"Block {chosen[0]}, {chosen[1]} before generation."
    EVIDENCE.write_text(
        "\n".join(
            [
                "# Predicted forest chunk, declared before generation",
                "",
                "| Field | Value |",
                "|---|---|",
                "| Date | 2026-12-07 |",
                "| Test | GEN-04 diagnostic. This declaration is not a pass. |",
                "| Edition / version | Java 26.3 |",
                f"| Seed | {seed} |",
                f"| Search | Scale 4 at Y 64. Origin {ORIGIN}, {ORIGIN}. {COUNT} by {COUNT} samples, step {STEP}. |",
                "| Choice | The first sample whose predicted name is forest. No later sample is tried. |",
                f"| Chosen | {chosen_line} |",
                "| Feature | Forest vegetation step 9, index 2. The index stays 2. |",
                "",
                "The world directory is tests/fixtures/reference-worlds/disposable/java-26.3-fresh-d-2026-12-07.",
                "",
            ]
        ),
        encoding="utf-8",
    )


def main() -> int:
    seed = new_seed(known_seeds())
    chosen = first_forest(seed)
    write_declaration(seed, chosen)
    if chosen is None:
        print("predicted_forest=none")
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
    print(f"chunk={chunk_x},{chunk_z} center={x},{z} generator={completed.returncode}")
    return completed.returncode


if __name__ == "__main__":
    raise SystemExit(main())
