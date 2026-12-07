"""Read stored quart biomes from one disposable region chunk.

Prints biome names at requested columns. Does not print a seed.
"""

from __future__ import annotations

import gzip
import math
import struct
import sys
import zlib
from pathlib import Path


def parse_payload(kind: int, buf: bytes, index: int) -> tuple[object, int]:
    if kind == 1:
        return struct.unpack_from(">b", buf, index)[0], index + 1
    if kind == 2:
        return struct.unpack_from(">h", buf, index)[0], index + 2
    if kind == 3:
        return struct.unpack_from(">i", buf, index)[0], index + 4
    if kind == 4:
        return struct.unpack_from(">q", buf, index)[0], index + 8
    if kind == 5:
        return struct.unpack_from(">f", buf, index)[0], index + 4
    if kind == 6:
        return struct.unpack_from(">d", buf, index)[0], index + 8
    if kind == 7:
        count = struct.unpack_from(">i", buf, index)[0]
        index += 4
        return buf[index : index + count], index + count
    if kind == 8:
        count = struct.unpack_from(">H", buf, index)[0]
        index += 2
        return buf[index : index + count].decode("utf-8"), index + count
    if kind == 9:
        item_kind = buf[index]
        index += 1
        count = struct.unpack_from(">i", buf, index)[0]
        index += 4
        items = []
        for _ in range(count):
            value, index = parse_payload(item_kind, buf, index)
            items.append(value)
        return items, index
    if kind == 10:
        values: dict[str, object] = {}
        while True:
            tag = buf[index]
            index += 1
            if tag == 0:
                return values, index
            count = struct.unpack_from(">H", buf, index)[0]
            index += 2
            name = buf[index : index + count].decode("utf-8")
            index += count
            value, index = parse_payload(tag, buf, index)
            values[name] = value
    if kind == 11:
        count = struct.unpack_from(">i", buf, index)[0]
        index += 4
        values = list(struct.unpack_from(f">{count}i", buf, index))
        return values, index + 4 * count
    if kind == 12:
        count = struct.unpack_from(">i", buf, index)[0]
        index += 4
        values = list(struct.unpack_from(f">{count}q", buf, index))
        return values, index + 8 * count
    raise ValueError(f"unsupported nbt type {kind}")


def parse_root(buf: bytes) -> dict[str, object]:
    kind = buf[0]
    name_length = struct.unpack_from(">H", buf, 1)[0]
    value, _ = parse_payload(kind, buf, 3 + name_length)
    if not isinstance(value, dict):
        raise ValueError("chunk root is not a compound")
    return value


def chunk_bytes(region: Path, chunk_x: int, chunk_z: int) -> bytes:
    data = region.read_bytes()
    location = 4 * ((chunk_x & 31) + (chunk_z & 31) * 32)
    offset = int.from_bytes(data[location : location + 3], "big")
    if offset == 0:
        raise ValueError(f"chunk {chunk_x} {chunk_z} is not stored")
    start = offset * 4096
    length = int.from_bytes(data[start : start + 4], "big")
    compression = data[start + 4]
    payload = data[start + 5 : start + 4 + length]
    if compression == 1:
        return gzip.decompress(payload)
    if compression == 2:
        return zlib.decompress(payload)
    if compression == 3:
        return payload
    raise ValueError(f"unsupported compression {compression}")


def palette_name(entry: object) -> str:
    if isinstance(entry, str):
        return entry.split(":")[-1]
    if isinstance(entry, dict):
        for key in ("Name", "name", "id"):
            name = entry.get(key)
            if isinstance(name, str):
                return name.split(":")[-1]
        for name in entry.values():
            if isinstance(name, str) and ":" in name:
                return name.split(":")[-1]
    return "unknown"


def unpack_indices(words: list[int], bits: int, count: int) -> list[int]:
    mask = (1 << bits) - 1
    per_word = 64 // bits
    indices = []
    for position in range(count):
        word = words[position // per_word] & ((1 << 64) - 1)
        indices.append((word >> ((position % per_word) * bits)) & mask)
    return indices


def section_biomes(section: dict[str, object]) -> list[str] | None:
    biomes = section.get("biomes")
    if not isinstance(biomes, dict):
        return None
    palette = biomes.get("palette")
    if not isinstance(palette, list) or not palette:
        return None
    names = [palette_name(entry) for entry in palette]
    if len(names) == 1:
        return names * 64
    data = biomes.get("data")
    if not isinstance(data, list):
        return None
    bits = max(1, math.ceil(math.log2(len(names))))
    indices = unpack_indices([int(word) for word in data], bits, 64)
    return [names[index] if 0 <= index < len(names) else "unknown" for index in indices]


def surface_y(root: dict[str, object], x: int, z: int) -> int | None:
    heightmaps = root.get("Heightmaps")
    if not isinstance(heightmaps, dict):
        return None
    words = heightmaps.get("WORLD_SURFACE")
    if not isinstance(words, list):
        return None
    local_x = x & 15
    local_z = z & 15
    position = local_x + local_z * 16
    bits = 9
    per_word = 64 // bits
    word = int(words[position // per_word]) & ((1 << 64) - 1)
    stored = (word >> ((position % per_word) * bits)) & ((1 << bits) - 1)
    return stored - 65


def section_block(section: dict[str, object], x: int, y: int, z: int) -> str:
    states = section.get("block_states")
    if not isinstance(states, dict):
        return "missing"
    palette = states.get("palette")
    if not isinstance(palette, list) or not palette:
        return "missing"
    names = [palette_name(entry) for entry in palette]
    local_x = x & 15
    local_y = y & 15
    local_z = z & 15
    if len(names) == 1:
        return names[0]
    data = states.get("data")
    if not isinstance(data, list):
        return "missing"
    bits = max(4, math.ceil(math.log2(len(names))))
    position = (local_y << 8) | (local_z << 4) | local_x
    per_word = 64 // bits
    word = int(data[position // per_word]) & ((1 << 64) - 1)
    index = (word >> ((position % per_word) * bits)) & ((1 << bits) - 1)
    if index < 0 or index >= len(names):
        return "unknown"
    return names[index]


def biome_at(root: dict[str, object], x: int, y: int, z: int) -> str:
    sections = root.get("sections")
    if not isinstance(sections, list):
        return "missing"
    section_y = y >> 4
    chosen = None
    for section in sections:
        if isinstance(section, dict) and section.get("Y") == section_y:
            chosen = section
            break
    if not isinstance(chosen, dict):
        return "missing"
    cells = section_biomes(chosen)
    if cells is None:
        return "missing"
    local_x = (x & 15) >> 2
    local_y = (y & 15) >> 2
    local_z = (z & 15) >> 2
    return cells[(local_y * 4 + local_z) * 4 + local_x]


def main() -> int:
    region = Path(sys.argv[1])
    points = [tuple(int(part) for part in arg.split(",")) for arg in sys.argv[2:]]
    for x, y, z in points:
        chunk_x = x // 16
        chunk_z = z // 16
        region_x = chunk_x >> 5
        region_z = chunk_z >> 5
        path = region / f"r.{region_x}.{region_z}.mca"
        root = parse_root(chunk_bytes(path, chunk_x, chunk_z))
        surface = surface_y(root, x, z)
        sample_y = surface if surface is not None else y
        sections = root.get("sections")
        block = "missing"
        if isinstance(sections, list):
            for section in sections:
                if isinstance(section, dict) and section.get("Y") == (sample_y >> 4):
                    block = section_block(section, x, sample_y, z)
                    break
        solid_y = sample_y if block not in {"water", "air", "missing"} else None
        solid = block if solid_y is not None else "none"
        if solid_y is None and isinstance(sections, list):
            for lower in range(sample_y - 1, sample_y - 48, -1):
                found = "missing"
                for section in sections:
                    if isinstance(section, dict) and section.get("Y") == (lower >> 4):
                        found = section_block(section, x, lower, z)
                        break
                if found not in {"water", "air", "missing"}:
                    solid_y = lower
                    solid = found
                    break
        solid_text = "none" if solid_y is None else str(solid_y)
        print(
            f"x={x} y={sample_y} z={z} stored={biome_at(root, x, sample_y, z)} "
            f"block={block} solid_y={solid_text} solid={solid}"
        )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
