"""Run a labeled column comparison without printing the seed or coordinates."""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path

PROBE = Path(__file__).resolve().parent
ROOT = PROBE.parents[2]


def main() -> None:
    world = Path(sys.argv[1])
    cache = Path(sys.argv[2])
    mode = sys.argv[3]
    version = sys.argv[4]
    region = Path(sys.argv[5]) if len(sys.argv) > 5 else world / "region"
    seed_file = Path(sys.argv[6]) if len(sys.argv) > 6 else world / "level.dat"
    seed = subprocess.check_output(
        [sys.executable, str(PROBE / "read_seed.py"), str(seed_file)],
        text=True,
    ).strip()
    sample = subprocess.check_output(
        [sys.executable, str(PROBE / "sample_columns.py"), str(region), "40", mode],
        text=True,
    )
    compared = subprocess.run(
        [sys.executable, str(PROBE / "compare_columns.py"), str(cache), seed, version],
        input=sample,
        text=True,
        capture_output=True,
        check=False,
    )
    sys.stdout.write(compared.stdout)
    sys.stderr.write(compared.stderr)
    raise SystemExit(compared.returncode)


if __name__ == "__main__":
    main()
