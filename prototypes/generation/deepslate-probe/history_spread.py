"""Print aquifer spread cell sizes from Deepslate revisions."""

from __future__ import annotations

import urllib.request

HEADERS = {"User-Agent": "3dmc-local-evaluation", "Accept": "text/plain"}
REVISIONS = {
    "before-volume-refactor": "58b200989f9e",
    "pinned": "ee4a40f06bdaece8657cf8b77fe9a99362da6ac9",
}


def main() -> None:
    for label, revision in REVISIONS.items():
        url = f"https://raw.githubusercontent.com/misode/deepslate/{revision}/src/worldgen/Aquifer.ts"
        request = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(request, timeout=60) as response:
            text = response.read().decode("utf-8")
        print(label)
        for line in text.splitlines():
            stripped = line.strip()
            if "fluidLevel" in stripped or "spread" in stripped.lower() or "/ 16" in stripped or "/ 40" in stripped or "* 10" in stripped:
                print(" ", stripped)


if __name__ == "__main__":
    main()
