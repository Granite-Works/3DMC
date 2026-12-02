"""Ask a local official server to generate a square of chunks, then stop it.

The square is the spawn neighborhood. No player joins.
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
    java = Path(sys.argv[2]) if len(sys.argv) > 2 else JAVA
    jar = Path(sys.argv[3]) if len(sys.argv) > 3 else JAR
    lock = directory / "world" / "session.lock"
    if lock.exists():
        lock.unlink()
    process = subprocess.Popen(
        [str(java), "-Xmx2G", "-jar", str(jar), "nogui"],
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
            if "Done (" in line or "Too many chunks" in line or "Marked" in line:
                print(line.strip())
            if "Done (" in line:
                ready = True

    thread = threading.Thread(target=drain, daemon=True)
    thread.start()
    started = time.monotonic()
    while not ready and time.monotonic() - started < 120:
        time.sleep(0.2)
    if not ready:
        process.kill()
        raise SystemExit("server did not finish starting")
    process.stdin.write("forceload add -112 -112 127 127\n")
    process.stdin.flush()
    time.sleep(75)
    process.stdin.write("save-all\n")
    process.stdin.flush()
    time.sleep(5)
    process.stdin.write("stop\n")
    process.stdin.flush()
    process.wait(timeout=60)
    print("stopped", process.returncode)


if __name__ == "__main__":
    main()
