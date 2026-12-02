"""List Deepslate commits that touched Aquifer.ts. Messages only."""

from __future__ import annotations

import json
import urllib.request

HEADERS = {"User-Agent": "3dmc-local-evaluation", "Accept": "application/vnd.github+json"}


def main() -> None:
    url = "https://api.github.com/repos/misode/deepslate/commits?path=src/worldgen/Aquifer.ts&sha=ee4a40f06bdaece8657cf8b77fe9a99362da6ac9&per_page=20"
    request = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(request, timeout=60) as response:
        commits = json.loads(response.read().decode("utf-8"))
    for commit in commits:
        print(commit["sha"][:12], commit["commit"]["committer"]["date"], commit["commit"]["message"].splitlines()[0])


if __name__ == "__main__":
    main()
