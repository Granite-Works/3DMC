"""Read vanilla chunk biomes and the highest non-air block.

The script prints observations from a region file. It does not look for ore,
chests, or buried treasure. World files stay outside Git.
"""

from __future__ import annotations

import gzip
import json
import struct
import sys
import zlib
from pathlib import Path

TAG_END = 0
TAG_BYTE = 1
TAG_SHORT = 2
TAG_INT = 3
TAG_LONG = 4
TAG_FLOAT = 5
TAG_DOUBLE = 6
TAG_BYTE_ARRAY = 7
TAG_STRING = 8
TAG_LIST = 9
TAG_COMPOUND = 10
TAG_INT_ARRAY = 11
TAG_LONG_ARRAY = 12


def _read_string(data: bytes, index: int) -> tuple[str, int]:
    length = struct.unpack_from(">H", data, index)[0]
    index += 2
    return data[index : index + length].decode("utf-8"), index + length


def _read_payload(data: bytes, index: int, tag: int) -> tuple[object, int]:
    if tag == TAG_BYTE:
        return struct.unpack_from(">b", data, index)[0], index + 1
    if tag == TAG_SHORT:
        return struct.unpack_from(">h", data, index)[0], index + 2
    if tag == TAG_INT:
        return struct.unpack_from(">i", data, index)[0], index + 4
    if tag == TAG_LONG:
        return struct.unpack_from(">q", data, index)[0], index + 8
    if tag == TAG_FLOAT:
        return struct.unpack_from(">f", data, index)[0], index + 4
    if tag == TAG_DOUBLE:
        return struct.unpack_from(">d", data, index)[0], index + 8
    if tag == TAG_BYTE_ARRAY:
        length = struct.unpack_from(">i", data, index)[0]
        index += 4
        return data[index : index + length], index + length
    if tag == TAG_STRING:
        return _read_string(data, index)
    if tag == TAG_LIST:
        item_tag = data[index]
        length = struct.unpack_from(">i", data, index + 1)[0]
        index += 5
        values = []
        for _ in range(length):
            value, index = _read_payload(data, index, item_tag)
            values.append(value)
        return values, index
    if tag == TAG_COMPOUND:
        values: dict[str, object] = {}
        while True:
            item_tag = data[index]
            index += 1
            if item_tag == TAG_END:
                return values, index
            name, index = _read_string(data, index)
            value, index = _read_payload(data, index, item_tag)
            values[name] = value
    if tag == TAG_INT_ARRAY:
        length = struct.unpack_from(">i", data, index)[0]
        index += 4
        values = list(struct.unpack_from(f">{length}i", data, index))
        return values, index + length * 4
    if tag == TAG_LONG_ARRAY:
        length = struct.unpack_from(">i", data, index)[0]
        index += 4
        values = list(struct.unpack_from(f">{length}q", data, index))
        return values, index + length * 8
    raise ValueError(f"unsupported NBT tag {tag}")


def read_nbt(data: bytes) -> dict:
    if data[0] != TAG_COMPOUND:
        raise ValueError(f"root tag is {data[0]}")
    _, index = _read_string(data, 1)
    value, _ = _read_payload(data, index, TAG_COMPOUND)
    if not isinstance(value, dict):
        raise ValueError("root compound missing")
    return value


def decompress_chunk(blob: bytes, offset: int) -> bytes:
    length = int.from_bytes(blob[offset : offset + 4], "big")
    compression = blob[offset + 4]
    payload = blob[offset + 5 : offset + 4 + length]
    if compression == 1:
        return gzip.decompress(payload)
    if compression == 2:
        return zlib.decompress(payload)
    if compression == 3:
        return payload
    raise ValueError(f"unsupported chunk compression {compression}")


def iter_chunks(path: Path):
    blob = path.read_bytes()
    for index in range(1024):
        entry = int.from_bytes(blob[index * 4 : index * 4 + 4], "big")
        sector = entry >> 8
        count = entry & 0xFF
        if sector == 0 or count == 0:
            continue
        yield read_nbt(decompress_chunk(blob, sector * 4096))


def bits_for(palette_size: int, minimum: int) -> int:
    if palette_size <= 1:
        return 0
    bits = max(minimum, (palette_size - 1).bit_length())
    return bits


def packed_get(values: list[int], index: int, bits: int) -> int:
    if bits == 0:
        return 0
    per_long = 64 // bits
    mask = (1 << bits) - 1
    word = values[index // per_long]
    return (word >> ((index % per_long) * bits)) & mask


def palette_name(entry: object) -> str:
    if isinstance(entry, str):
        return entry
    if isinstance(entry, dict):
        for key in ("Name", "name", "id", ""):
            name = entry.get(key)
            if isinstance(name, str) and name.startswith("minecraft:"):
                return name
    return str(entry)


def block_at(section: dict, x: int, y: int, z: int) -> str:
    states = section.get("block_states")
    if not isinstance(states, dict):
        return "missing"
    palette = states.get("palette") or []
    if not palette:
        return "missing"
    data = states.get("data")
    if not isinstance(data, list) or len(palette) == 1:
        return palette_name(palette[0])
    bits = bits_for(len(palette), 4)
    index = (y << 8) | (z << 4) | x
    return palette_name(palette[packed_get(data, index, bits)])


def biome_at(section: dict, x: int, y: int, z: int) -> str:
    biomes = section.get("biomes")
    if not isinstance(biomes, dict):
        return "missing"
    palette = biomes.get("palette") or []
    if not palette:
        return "missing"
    data = biomes.get("data")
    if not isinstance(data, list) or len(palette) == 1:
        return palette_name(palette[0])
    bits = bits_for(len(palette), 1)
    quart_x = x >> 2
    quart_y = y >> 2
    quart_z = z >> 2
    index = quart_y * 16 + quart_z * 4 + quart_x
    return palette_name(palette[packed_get(data, index, bits)])


def sample(chunk: dict, x: int, z: int) -> dict:
    sections = chunk.get("sections")
    if not isinstance(sections, list):
        raise ValueError("chunk has no sections")
    by_y = {}
    for section in sections:
        if isinstance(section, dict) and "Y" in section:
            by_y[int(section["Y"])] = section
    surface_y = None
    surface_block = None
    for section_y in sorted(by_y, reverse=True):
        section = by_y[section_y]
        if "block_states" not in section:
            continue
        for local_y in range(15, -1, -1):
            name = block_at(section, x & 15, local_y, z & 15)
            if name != "minecraft:air" and name != "missing":
                surface_y = section_y * 16 + local_y
                surface_block = name
                break
        if surface_y is not None:
            break
    biome_section = by_y.get((surface_y >> 4) if surface_y is not None else 4)
    biome = "missing"
    if isinstance(biome_section, dict) and surface_y is not None:
        biome = biome_at(biome_section, x & 15, surface_y & 15, z & 15)
    return {
        "chunk_x": chunk.get("xPos"),
        "chunk_z": chunk.get("zPos"),
        "data_version": chunk.get("DataVersion"),
        "status": chunk.get("Status"),
        "x": x,
        "z": z,
        "surface_y": surface_y,
        "surface_block": surface_block,
        "biome": biome,
    }


def load_regions(region_dir: Path) -> dict[tuple[int, int], dict]:
    chunks: dict[tuple[int, int], dict] = {}
    for path in sorted(region_dir.glob("r.*.*.mca")):
        for chunk in iter_chunks(path):
            chunks[(int(chunk["xPos"]), int(chunk["zPos"]))] = chunk
    return chunks


def main() -> None:
    region_dir = Path(sys.argv[1])
    points = json.loads(Path(sys.argv[2]).read_text(encoding="utf-8"))
    chunks = load_regions(region_dir)
    missing = []
    rows = []
    for point in points:
        chunk_x = point["x"] >> 4
        chunk_z = point["z"] >> 4
        chunk = chunks.get((chunk_x, chunk_z))
        if chunk is None:
            missing.append({"x": point["x"], "z": point["z"], "chunk": [chunk_x, chunk_z]})
            continue
        rows.append(sample(chunk, point["x"], point["z"]))
    json.dump({"samples": rows, "missing": missing, "chunks": len(chunks)}, sys.stdout, indent=2)
    sys.stdout.write("\n")


if __name__ == "__main__":
    main()
