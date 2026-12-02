"""Fetch the pre-26.3 Deepslate worldgen subset. It is not the pinned revision.

The tree stays under the gitignored vendor directory. Nothing is installed.
"""

from __future__ import annotations

import json
import urllib.request
from pathlib import Path

COMMIT = "824686762f2591b613a611c594cd5132499d4f82"
HEADERS = {"User-Agent": "3dmc-local-evaluation"}
ROOT = Path(__file__).resolve().parents[1] / "vendor" / "deepslate-121"
PREFIXES = ("src/core/", "src/math/", "src/nbt/", "src/util/", "src/worldgen/")


def get(url: str) -> bytes:
    request = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(request, timeout=60) as response:
        return response.read()


def main() -> None:
    tree = json.loads(get(f"https://api.github.com/repos/misode/deepslate/git/trees/{COMMIT}?recursive=1"))["tree"]
    files = [
        item["path"]
        for item in tree
        if item["type"] == "blob" and item["path"].startswith(PREFIXES)
    ]
    files.append("LICENSE")
    for path in files:
        target = ROOT / path
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(get(f"https://raw.githubusercontent.com/misode/deepslate/{COMMIT}/{path}"))
    (ROOT / "REVISION").write_text(COMMIT + "\n", encoding="utf-8")
    print(f"files={len(files)} root={ROOT}")


if __name__ == "__main__":
    main()
