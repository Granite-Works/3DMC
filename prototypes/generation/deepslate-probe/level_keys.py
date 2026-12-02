"""Print level.dat key names only, so the stored seed can be found."""

from __future__ import annotations

import gzip
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "reference-sample"))
from read_chunk import read_nbt


def keys(value: object, prefix: str, depth: int) -> None:
    if depth > 3 or not isinstance(value, dict):
        return
    for key, child in value.items():
        path = f"{prefix}.{key}" if prefix else str(key)
        print(path)
        keys(child, path, depth + 1)


def main() -> None:
    raw = Path(sys.argv[1]).read_bytes()
    try:
        data = gzip.decompress(raw)
    except OSError:
        data = raw
    keys(read_nbt(data), "", 0)


if __name__ == "__main__":
    main()
