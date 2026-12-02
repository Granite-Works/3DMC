"""Print aquifer grid offsets from Deepslate revisions."""

from __future__ import annotations

import urllib.request

HEADERS = {"User-Agent": "3dmc-local-evaluation", "Accept": "text/plain"}


def main() -> None:
    for label, revision in (("before-volume-refactor", "58b200989f9e"), ("pinned", "ee4a40f06bdaece8657cf8b77fe9a99362da6ac9")):
        url = f"https://raw.githubusercontent.com/misode/deepslate/{revision}/src/worldgen/Aquifer.ts"
        request = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(request, timeout=60) as response:
            text = response.read().decode("utf-8")
        print(label)
        for line in text.splitlines():
            stripped = line.strip()
            if "nextInt" in stripped or "skipSampling" in stripped or "skip_sampling" in stripped:
                print(" ", stripped)


if __name__ == "__main__":
    main()
