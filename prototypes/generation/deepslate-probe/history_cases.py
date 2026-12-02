"""Compare material-rule support in the pre-26.3 Deepslate revision."""

from __future__ import annotations

import re
import urllib.request

PARENT = "824686762f2591b613a611c594cd5132499d4f82"
HEADERS = {"User-Agent": "3dmc-local-evaluation"}


def get(path: str) -> str:
    url = f"https://raw.githubusercontent.com/misode/deepslate/{PARENT}/{path}"
    request = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(request, timeout=60) as response:
        return response.read().decode("utf-8")


def main() -> None:
    material = get("src/worldgen/MaterialSystem.ts")
    print("material_cases", ",".join(re.findall(r"case '([^']+)'", material)))
    settings = get("src/worldgen/NoiseGeneratorSettings.ts")
    start = settings.find("export function fromJson")
    print(settings[start:start + 900])
    noise = get("src/math/noise/NormalNoise.ts")
    start = noise.find("public static fromJson")
    print(noise[start:start + 500])


if __name__ == "__main__":
    main()
