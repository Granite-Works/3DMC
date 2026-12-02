"""Print the decimal seed stored in a disposable level.dat."""

from __future__ import annotations

import gzip
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "reference-sample"))
from read_chunk import read_nbt


def find_seed(value: object) -> int | None:
    if isinstance(value, dict):
        for key, child in value.items():
            if key == "seed" and isinstance(child, int):
                return child
            found = find_seed(child)
            if found is not None:
                return found
    return None


def main() -> None:
    raw = Path(sys.argv[1]).read_bytes()
    try:
        data = gzip.decompress(raw)
    except OSError:
        data = raw
    seed = find_seed(read_nbt(data))
    if seed is None:
        raise SystemExit("seed missing")
    print(seed)


if __name__ == "__main__":
    main()
