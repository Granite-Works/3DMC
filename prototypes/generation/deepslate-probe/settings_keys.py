"""Print the top-level keys of a noise-settings file. No values."""

from __future__ import annotations

import json
import sys
from pathlib import Path


def main() -> None:
    root = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    print("root", sorted(root.keys()))
    noise = root.get("noise")
    if isinstance(noise, dict):
        print("noise", sorted(noise.keys()))
    router = root.get("noise_router")
    if isinstance(router, dict):
        print("router", sorted(router.keys()))
    default_block = root.get("default_block")
    print("default_block", type(default_block).__name__)


if __name__ == "__main__":
    main()
