"""Create a disposable Java 1.21.11 world directory for one unused seed.

The seed is chosen before either generator runs. This does not start the server.
"""

from __future__ import annotations

import secrets
import subprocess
from pathlib import Path

ROOT = Path(r"F:\3DMCWorld\tests\fixtures\reference-worlds\disposable")
SOURCE = ROOT / "java-1.21.11"
TARGET = ROOT / "java-1.21.11-seed-d"


def link(name: str) -> None:
    destination = TARGET / name
    if destination.exists():
        return
    subprocess.check_call(["cmd", "/c", "mklink", "/J", str(destination), str(SOURCE / name)])


def main() -> None:
    seed = secrets.randbits(63)
    TARGET.mkdir(parents=True, exist_ok=True)
    link("libraries")
    link("versions")
    (TARGET / "eula.txt").write_text("eula=true\n", encoding="utf-8")
    (TARGET / "server.properties").write_text(
        "\n".join([
            "enable-rcon=false",
            "online-mode=false",
            "spawn-monsters=false",
            "spawn-animals=false",
            "generate-structures=true",
            "level-type=minecraft:normal",
            "level-name=world",
            f"level-seed={seed}",
            "view-distance=8",
            "simulation-distance=6",
            "max-players=1",
            "spawn-protection=0",
            "server-port=25572",
            "difficulty=peaceful",
            "sync-chunk-writes=true",
            "",
        ]),
        encoding="utf-8",
    )
    (TARGET / "holdout-seed.txt").write_text(str(seed) + "\n", encoding="utf-8")
    print(seed)


if __name__ == "__main__":
    main()
