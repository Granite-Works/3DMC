"""Compare Deepslate columns with official holdout columns.

The runner receives the stored biome at the official ground cell. It does not
choose a biome. GEN rows are not updated here.
"""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path

NODE = "node"
PROBE = Path(__file__).resolve().parent


def main() -> None:
    cache = sys.argv[1]
    seed = sys.argv[2]
    version = sys.argv[3] if len(sys.argv) > 3 else "26.3"
    runner_name = "column121.js" if version == "1.21.11" else "column.js"
    runner = PROBE / "dist" / "deepslate-probe" / runner_name
    rows = [line.split() for line in sys.stdin.read().splitlines() if line.strip()]
    payload = "".join(f"{row[0]} {row[1]} {row[5]}\n" for row in rows)
    started = subprocess.run(
        [NODE, str(runner), cache, seed, version],
        input=payload,
        text=True,
        capture_output=True,
        check=False,
    )
    if started.returncode != 0:
        sys.stderr.write(started.stderr)
        raise SystemExit(started.returncode)
    predicted: dict[tuple[str, str], dict[str, str]] = {}
    for line in started.stdout.splitlines():
        parts = dict(item.split("=", 1) for item in line.split() if "=" in item)
        predicted[(parts["x"], parts["z"])] = parts
    ground_match = ground_within_one = water_match = surface_match = density_match = density_rows = 0
    aquifer_shift: dict[int, int] = {}
    density_shift: dict[int, int] = {}
    preliminary_shift: dict[int, int] = {}
    preliminary_direct_shift: dict[int, int] = {}
    preliminary_upper_shift: dict[int, int] = {}
    surface_mismatches: dict[str, int] = {}
    density_miss_biomes: dict[str, int] = {}
    water_delta_counts: dict[str, int] = {}
    water_rows = dry_rows = 0
    farthest = 0
    bandlands = 0
    for x, z, ground, water, surface, _biome in rows:
        got = predicted[(x, z)]
        delta = abs(int(got["ground_y"]) - int(ground)) if got["ground_y"] != "none" else 999
        if delta == 0:
            ground_match += 1
        density_y = got.get("density_ground_y")
        if density_y is not None:
            density_rows += 1
            if density_y != "none" and int(density_y) == int(ground):
                density_match += 1
            if density_y != "none":
                density_gap = int(density_y) - int(ground)
                density_shift[density_gap] = density_shift.get(density_gap, 0) + 1
                if density_gap != 0:
                    miss = f"{_biome} {density_gap}"
                    density_miss_biomes[miss] = density_miss_biomes.get(miss, 0) + 1
            if density_y != "none" and got["ground_y"] != "none":
                shift = int(got["ground_y"]) - int(density_y)
                aquifer_shift[shift] = aquifer_shift.get(shift, 0) + 1
        preliminary_y = got.get("preliminary_y")
        if preliminary_y is not None and preliminary_y != "none":
            gap = int(preliminary_y) - int(ground)
            preliminary_shift[gap] = preliminary_shift.get(gap, 0) + 1
        direct_y = got.get("preliminary_direct_y")
        if direct_y is not None and direct_y != "none":
            gap = int(direct_y) - int(ground)
            preliminary_direct_shift[gap] = preliminary_direct_shift.get(gap, 0) + 1
        upper_y = got.get("preliminary_upper_y")
        if upper_y is not None and upper_y != "none":
            gap = int(upper_y) - int(ground)
            preliminary_upper_shift[gap] = preliminary_upper_shift.get(gap, 0) + 1
        if delta <= 1:
            ground_within_one += 1
        farthest = max(farthest, delta)
        if water == "none":
            dry_rows += 1
            if got["water_y"] == "none":
                water_match += 1
            else:
                water_delta_counts["false_water"] = water_delta_counts.get("false_water", 0) + 1
        else:
            water_rows += 1
            if got["water_y"] == water:
                water_match += 1
            elif got["water_y"] == "none":
                water_delta_counts["missing_water"] = water_delta_counts.get("missing_water", 0) + 1
            else:
                key = str(int(got["water_y"]) - int(water))
                water_delta_counts[key] = water_delta_counts.get(key, 0) + 1
        if got["surface"] == surface:
            surface_match += 1
        else:
            pair = f"{_biome} {surface}->{got['surface']}"
            surface_mismatches[pair] = surface_mismatches.get(pair, 0) + 1
        if got["bandlands"] != "not_invoked":
            bandlands += 1
    print(
        f"columns={len(rows)} ground_equal={ground_match} "
        f"{f'density_ground_equal={density_match} density_minus_official={dict(sorted(density_shift.items()))} density_miss_biomes={density_miss_biomes} aquifer_shift={dict(sorted(aquifer_shift.items()))} preliminary_minus_official={dict(sorted(preliminary_shift.items()))} preliminary_direct_minus_official={dict(sorted(preliminary_direct_shift.items()))} preliminary_upper_minus_official={dict(sorted(preliminary_upper_shift.items()))} ' if density_rows else ''}"
        f"ground_within_one={ground_within_one} farthest_ground_delta={farthest} "
        f"water_rows={water_rows} dry_rows={dry_rows} water_equal={water_match} "
        f"surface_equal={surface_match} surface_mismatches={surface_mismatches} water_deltas={water_delta_counts} bandlands_invoked_columns={bandlands} "
        f"biome_origin=official_column ore_placement=unsupported"
    )


if __name__ == "__main__":
    main()
