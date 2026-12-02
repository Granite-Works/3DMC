"""List external imports in the pinned Deepslate revision. Does not save that source."""

from __future__ import annotations

import json
import re
import urllib.request

COMMIT = "ee4a40f06bdaece8657cf8b77fe9a99362da6ac9"
HEADERS = {"User-Agent": "3dmc-local-evaluation"}


def get(url: str) -> bytes:
    request = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(request, timeout=60) as response:
        return response.read()


def main() -> None:
    package = json.loads(get(f"https://raw.githubusercontent.com/misode/deepslate/{COMMIT}/package.json"))
    print("name", package.get("name"), "version", package.get("version"), "license", package.get("license"))
    print("dependencies", json.dumps(package.get("dependencies", {})))
    print("devDependencies", json.dumps(package.get("devDependencies", {})))
    print("exports", json.dumps(package.get("exports", {})))
    tree = json.loads(get(f"https://api.github.com/repos/misode/deepslate/git/trees/{COMMIT}?recursive=1"))["tree"]
    paths = [
        item["path"]
        for item in tree
        if item["path"].endswith(".ts") and "node_modules" not in item["path"]
    ]
    print("typescript_files", len(paths))
    pattern = re.compile(r"""(?:from|import)\s*(?:\(\s*)?['"]([^'"]+)['"]""")
    for path in sorted(paths):
        text = get(f"https://raw.githubusercontent.com/misode/deepslate/{COMMIT}/{path}").decode("utf-8")
        external = sorted({match for match in pattern.findall(text) if not match.startswith(".")})
        if external:
            print(path + " " + ",".join(external))


if __name__ == "__main__":
    main()
