"""Generate a small fresh disposable Overworld, then stop.

The seed is an argument. This script does not print it.
"""

from __future__ import annotations

import subprocess
import sys
import threading
import time
from pathlib import Path

JAVA = Path(r"C:\Program Files\Eclipse Adoptium\jdk-25.0.5.8-hotspot\bin\java.exe")
JAR = Path(r"F:\3DMCWorld\tests\fixtures\reference-worlds\disposable\java-26.3\server.jar")


def main() -> None:
    directory = Path(sys.argv[1])
    seed = sys.argv[2]
    box = [int(sys.argv[3]), int(sys.argv[4]), int(sys.argv[5]), int(sys.argv[6])] if len(sys.argv) == 7 else [-32, -32, 79, 79]
    directory.mkdir(parents=True, exist_ok=True)
    (directory / "eula.txt").write_text("eula=true\n", encoding="utf-8")
    (directory / "server.properties").write_text(
        "\n".join(
            [
                "enable-rcon=false",
                "enable-query=false",
                "online-mode=false",
                "spawn-animals=false",
                "spawn-monsters=false",
                "spawn-protection=0",
                "view-distance=4",
                "simulation-distance=4",
                "max-players=1",
                "server-ip=127.0.0.1",
                "server-port=25598",
                "level-name=world",
                "level-type=minecraft\\:normal",
                "generate-structures=true",
                f"level-seed={seed}",
                "motd=3dmc-fresh-26.3",
                "",
            ]
        ),
        encoding="utf-8",
    )
    lock = directory / "world" / "session.lock"
    if lock.exists():
        lock.unlink()
    process = subprocess.Popen(
        [str(JAVA), "-Xmx2G", "-jar", str(JAR), "nogui"],
        cwd=directory,
        stdin=subprocess.PIPE,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        text=True,
        bufsize=1,
    )
    assert process.stdin is not None
    assert process.stdout is not None
    ready = False

    def drain() -> None:
        nonlocal ready
        assert process.stdout is not None
        for line in process.stdout:
            if "Done (" in line:
                ready = True
                print("ready")
            elif line.startswith("ERROR") or "FAILED" in line:
                print(line.strip())

    thread = threading.Thread(target=drain, daemon=True)
    thread.start()
    started = time.monotonic()
    while not ready and time.monotonic() - started < 180:
        time.sleep(0.2)
    if not ready:
        process.kill()
        raise SystemExit("server did not finish starting")
    process.stdin.write(f"forceload add {box[0]} {box[1]} {box[2]} {box[3]}\n")
    process.stdin.flush()
    time.sleep(25)
    process.stdin.write("save-all\n")
    process.stdin.flush()
    time.sleep(3)
    process.stdin.write("stop\n")
    process.stdin.flush()
    process.wait(timeout=90)
    print("stopped", process.returncode)


if __name__ == "__main__":
    main()
