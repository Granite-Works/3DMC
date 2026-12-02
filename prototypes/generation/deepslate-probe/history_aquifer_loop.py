"""Print the pre-refactor aquifer sampling loop."""

from __future__ import annotations

import urllib.request

PARENT = "58b200989f9e59be3cc6a9d9468355b9d693e03f"
HEADERS = {"User-Agent": "3dmc-local-evaluation"}


def main() -> None:
    url = f"https://raw.githubusercontent.com/misode/deepslate/{PARENT}/src/worldgen/Aquifer.ts"
    request = urllib.request.Request(url, headers=HEADERS)
    text = urllib.request.urlopen(request, timeout=60).read().decode("utf-8")
    lines = text.splitlines()
    for index, line in enumerate(lines):
        if "SURFACE_SAMPLING" in line and "for" in line:
            print("\n".join(lines[index:index + 25]))
            print("---")


if __name__ == "__main__":
    main()
