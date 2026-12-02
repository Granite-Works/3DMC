"""Print Holder and MaterialRule parsers. Does not save the source."""

from __future__ import annotations

import urllib.request

COMMIT = "ee4a40f06bdaece8657cf8b77fe9a99362da6ac9"
HEADERS = {"User-Agent": "3dmc-local-evaluation"}


def fetch(path: str) -> str:
    url = f"https://raw.githubusercontent.com/misode/deepslate/{COMMIT}/{path}"
    request = urllib.request.Request(url, headers=HEADERS)
    return urllib.request.urlopen(request, timeout=60).read().decode("utf-8")


def main() -> None:
    holder = fetch("src/core/Holder.ts")
    print("===== Holder.ts lines", holder.count("\n") + 1, "=====")
    print(holder)
    material = fetch("src/worldgen/MaterialSystem.ts")
    print("===== MaterialSystem fromJson region =====")
    lines = material.splitlines()
    for index, line in enumerate(lines, start=1):
        if "fromJson" in line or "export function" in line or "export class" in line:
            print(f"{index}: {line}")


if __name__ == "__main__":
    main()
