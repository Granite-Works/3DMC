"""Compare aquifer surface sampling before and after the density-volume refactor."""

from __future__ import annotations

import json
import urllib.request

HEADERS = {"User-Agent": "3dmc-local-evaluation", "Accept": "application/vnd.github+json"}
REFACTOR = "9d59fc260ace"


def get(url: str) -> str:
    request = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(request, timeout=60) as response:
        return response.read().decode("utf-8")


def show(label: str, text: str) -> None:
    for line in text.splitlines():
        if "sampleX" in line or "sampleZ" in line or "SURFACE_SAMPLING" in line and "private static" in line:
            print(label, line.strip())


def main() -> None:
    commit = json.loads(get(f"https://api.github.com/repos/misode/deepslate/commits/{REFACTOR}"))
    parent = commit["parents"][0]["sha"]
    print("parent", parent)
    before = get(f"https://raw.githubusercontent.com/misode/deepslate/{parent}/src/worldgen/Aquifer.ts")
    after = get(f"https://raw.githubusercontent.com/misode/deepslate/{REFACTOR}/src/worldgen/Aquifer.ts")
    show("before", before)
    show("after", after)


if __name__ == "__main__":
    main()
