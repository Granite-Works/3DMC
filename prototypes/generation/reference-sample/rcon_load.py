"""Load the pre-registered sample chunks through local RCON.

The password stays in the gitignored server.properties file.
"""

from __future__ import annotations

import json
import socket
import struct
import sys
import time
from pathlib import Path


def packet(request_id: int, kind: int, payload: str) -> bytes:
    body = struct.pack("<ii", request_id, kind) + payload.encode("utf-8") + b"\x00\x00"
    return struct.pack("<i", len(body)) + body


def receive(sock: socket.socket) -> tuple[int, int, str]:
    header = b""
    while len(header) < 4:
        header += sock.recv(4 - len(header))
    length = struct.unpack("<i", header)[0]
    data = b""
    while len(data) < length:
        data += sock.recv(length - len(data))
    request_id, kind = struct.unpack("<ii", data[:8])
    return request_id, kind, data[8:-2].decode("utf-8", "replace")


def command(sock: socket.socket, text: str) -> str:
    sock.sendall(packet(2, 2, text))
    _, _, payload = receive(sock)
    return payload


def main() -> None:
    properties = Path(sys.argv[1])
    points = json.loads(Path(sys.argv[2]).read_text(encoding="utf-8"))
    values = {}
    for line in properties.read_text(encoding="utf-8").splitlines():
        if "=" in line and not line.startswith("#"):
            key, value = line.split("=", 1)
            values[key] = value
    host = values.get("server-ip") or "127.0.0.1"
    port = int(values["rcon.port"])
    password = values["rcon.password"]
    with socket.create_connection((host, port), timeout=10) as sock:
        sock.sendall(packet(1, 3, password))
        request_id, _, _ = receive(sock)
        if request_id == -1:
            raise SystemExit("RCON authentication failed")
        chunks = sorted({
            (point.get("dimension", "overworld"), point["x"] >> 4, point["z"] >> 4)
            for point in points["points"]
        })
        for dimension, chunk_x, chunk_z in chunks:
            x = chunk_x << 4
            z = chunk_z << 4
            load = f"forceload add {x} {z} {x + 15} {z + 15}"
            if dimension == "nether":
                load = f"execute in minecraft:the_nether run {load}"
            elif dimension == "end":
                load = f"execute in minecraft:the_end run {load}"
            print(command(sock, load))
        time.sleep(15)
        print(command(sock, "save-all flush"))
        time.sleep(1)


if __name__ == "__main__":
    main()
