"""Inspect the Deepslate revision before the 26.3 noise refactor."""

from __future__ import annotations

import json
import urllib.request

HEADERS = {"User-Agent": "3dmc-local-evaluation", "Accept": "application/vnd.github+json"}
SHA = "58b200989f9e"


def get(url: str) -> str:
    request = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(request, timeout=60) as response:
        return response.read().decode("utf-8")


def main() -> None:
    commit = json.loads(get(f"https://api.github.com/repos/misode/deepslate/commits/{SHA}"))
    parent = commit["parents"][0]["sha"]
    print("parent", parent, commit["commit"]["committer"]["date"][:10])
    files = {
        "noise": f"https://raw.githubusercontent.com/misode/deepslate/{parent}/src/math/noise/NormalNoise.ts",
        "settings": f"https://raw.githubusercontent.com/misode/deepslate/{parent}/src/worldgen/NoiseGeneratorSettings.ts",
        "router": f"https://raw.githubusercontent.com/misode/deepslate/{parent}/src/worldgen/NoiseRouter.ts",
    }
    for label, url in files.items():
        text = get(url)
        print("----", label, "lines", text.count("\n") + 1)
        for needle in (
            "firstOctave",
            "amplitudes",
            "base_amplitude",
            "surface_rule",
            "material_rule",
            "aquifers_enabled",
            "preliminary_surface_level",
            "chunk_surface_level",
            "fromJson",
        ):
            if needle in text:
                print(" ", needle)
        if label == "noise":
            start = text.find("public static fromJson")
            print(text[start:start + 700])


if __name__ == "__main__":
    main()
