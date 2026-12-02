"""Test the sea-level water hypothesis against column components.

Fluid top is sea_level - 1 when the library ground is below sea_level.
This is not an aquifer implementation. GEN-04 is not updated here.
"""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path

EXE = Path(__file__).resolve().parents[1] / "xpple-biome-probe" / "heightscan.exe"
SEA_LEVEL = 63


def main() -> None:
    version = sys.argv[1]
    seed = sys.argv[2]
    rows = [line.split() for line in sys.stdin.read().splitlines() if line.strip()]
    points = "".join(f"{row[0]} {row[1]}\n" for row in rows)
    started = subprocess.run([str(EXE), version, seed], input=points, text=True, capture_output=True, check=False)
    if started.returncode != 0:
        sys.stderr.write(started.stderr)
        raise SystemExit(started.returncode)
    library: dict[tuple[str, str], int] = {}
    for line in started.stdout.splitlines():
        parts = dict(item.split("=", 1) for item in line.split() if "=" in item)
        library[(parts["x"], parts["z"])] = int(parts["terrain_air_y"])
    predicted = 0
    matched = 0
    false_water = 0
    missed_water = 0
    for x, z, _ground, water, _vegetation in rows:
        air = library[(x, z)]
        expect_water = air < SEA_LEVEL
        if expect_water:
            predicted += 1
            if water != "none" and int(water) == SEA_LEVEL - 1:
                matched += 1
            if water == "none":
                false_water += 1
        elif water != "none":
            missed_water += 1
    print(
        f"columns={len(rows)} sea_level={SEA_LEVEL} predicted_water={predicted} "
        f"fluid_top_matched={matched} false_water={false_water} missed_water={missed_water} "
        f"origin=predicted accuracy=approximate"
    )


if __name__ == "__main__":
    main()
