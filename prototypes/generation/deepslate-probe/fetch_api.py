"""Print the public Deepslate worldgen API surface. Does not save the source."""

from __future__ import annotations

import urllib.request

COMMIT = "ee4a40f06bdaece8657cf8b77fe9a99362da6ac9"
HEADERS = {"User-Agent": "3dmc-local-evaluation"}
FILES = [
    "src/worldgen/main.ts",
    "src/worldgen/WorldgenRegistries.ts",
    "src/worldgen/NoiseGeneratorSettings.ts",
    "src/worldgen/NoiseChunkGenerator.ts",
    "src/math/random/XoroshiroRandom.ts",
    "test/worldgen/NoiseChunkGenerator.test.ts",
    "LICENSE",
]


def main() -> None:
    for path in FILES:
        url = f"https://raw.githubusercontent.com/misode/deepslate/{COMMIT}/{path}"
        request = urllib.request.Request(url, headers=HEADERS)
        text = urllib.request.urlopen(request, timeout=60).read().decode("utf-8")
        print("\n===== " + path + " lines " + str(text.count("\n") + 1) + " =====")
        print(text)


if __name__ == "__main__":
    main()
