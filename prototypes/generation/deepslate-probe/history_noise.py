"""Find Deepslate revisions whose noise parser reads the 1.21.11 field names."""

from __future__ import annotations

import json
import urllib.request

HEADERS = {"User-Agent": "3dmc-local-evaluation", "Accept": "application/vnd.github+json"}


def get(url: str) -> bytes:
    request = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(request, timeout=60) as response:
        return response.read()


def main() -> None:
    commits = json.loads(get("https://api.github.com/repos/misode/deepslate/commits?path=src/math/noise/NormalNoise.ts&per_page=30"))
    print("commits", len(commits))
    for commit in commits:
        sha = commit["sha"]
        date = commit["commit"]["committer"]["date"]
        message = commit["commit"]["message"].splitlines()[0]
        text = get(f"https://raw.githubusercontent.com/misode/deepslate/{sha}/src/math/noise/NormalNoise.ts").decode("utf-8")
        first = "firstOctave" in text
        amplitudes = "amplitudes" in text
        base = "base_amplitude" in text
        print(f"{sha[:12]} {date[:10]} firstOctave={first} amplitudes={amplitudes} base_amplitude={base} {message}")


if __name__ == "__main__":
    main()
