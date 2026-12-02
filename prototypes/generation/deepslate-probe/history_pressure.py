"""Print the aquifer pressure returns from Deepslate revisions.

Only the return lines are shown. This does not vendor another revision.
"""

from __future__ import annotations

import urllib.request

HEADERS = {"User-Agent": "3dmc-local-evaluation", "Accept": "text/plain"}
REVISIONS = {
    "before-volume-refactor": "58b200989f9e",
    "volume-refactor": "9d59fc260ace",
    "pinned": "ee4a40f06bdaece8657cf8b77fe9a99362da6ac9",
}


def main() -> None:
    for label, revision in REVISIONS.items():
        url = f"https://raw.githubusercontent.com/misode/deepslate/{revision}/src/worldgen/Aquifer.ts"
        request = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(request, timeout=60) as response:
            text = response.read().decode("utf-8")
        print(label)
        lines = text.splitlines()
        for index, line in enumerate(lines):
            stripped = line.strip()
            if "calculatePressure" in stripped or "similarity" in stripped and "const" in stripped or stripped.startswith("return 2") or stripped.startswith("return pressure") or stripped.startswith("return gradient"):
                print(f"  {index + 1}: {stripped}")


if __name__ == "__main__":
    main()
