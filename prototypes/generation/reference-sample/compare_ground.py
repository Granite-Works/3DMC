"""Compare library density air Y with ground, not with water or leaves.

The library is not modified. GEN-04 is not updated by this script.
"""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path

EXE = Path(__file__).resolve().parents[1] / "xpple-biome-probe" / "heightscan.exe"


def main() -> None:
    version = sys.argv[1]
    seed = sys.argv[2]
    rows = [line.split() for line in sys.stdin.read().splitlines() if line.strip()]
    points = "".join(f"{row[0]} {row[1]}\n" for row in rows)
    started = subprocess.run(
        [str(EXE), version, seed],
        input=points,
        text=True,
        capture_output=True,
        check=False,
    )
    if started.returncode != 0:
        sys.stderr.write(started.stderr)
        raise SystemExit(started.returncode)
    library: dict[tuple[str, str], int] = {}
    for line in started.stdout.splitlines():
        parts = dict(item.split("=", 1) for item in line.split() if "=" in item)
        library[(parts["x"], parts["z"])] = int(parts["terrain_air_y"])
    within_one = 0
    water_rows = 0
    vegetation_rows = 0
    water_match = 0
    vegetation_match = 0
    farthest = 0
    for x, z, ground, water, vegetation in rows:
        air = library[(x, z)]
        delta = abs(air - int(ground))
        farthest = max(farthest, delta)
        if delta <= 1:
            within_one += 1
        if water != "none":
            water_rows += 1
            if air == int(water):
                water_match += 1
        if vegetation != "none":
            vegetation_rows += 1
            if air == int(vegetation):
                vegetation_match += 1
    print(
        f"columns={len(rows)} ground_within_one={within_one} farthest_ground_delta={farthest} "
        f"water_rows={water_rows} water_equal={water_match} "
        f"vegetation_rows={vegetation_rows} vegetation_equal={vegetation_match} "
        f"origin=library accuracy=approximate"
    )


if __name__ == "__main__":
    main()
