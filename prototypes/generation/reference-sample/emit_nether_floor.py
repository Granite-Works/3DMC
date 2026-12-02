import sys
from pathlib import Path
sys.path.insert(0, r"F:\3DMCWorld\prototypes\generation\reference-sample")
from read_chunk import iter_chunks, block_at, biome_at

root = Path(sys.argv[1])
chunks = 0
columns = 0
for path in sorted(root.glob("r.*.mca")):
    for chunk in iter_chunks(path):
        if chunk.get("Status") != "minecraft:full":
            continue
        chunks += 1
        sections = {int(s["Y"]): s for s in chunk.get("sections", []) if isinstance(s, dict)}
        ox = int(chunk["xPos"]) * 16
        oz = int(chunk["zPos"]) * 16
        for qz in range(4):
            for qx in range(4):
                by_y = {}
                for y in range(128):
                    section = sections.get(y >> 4)
                    if section is None or "block_states" not in section:
                        by_y[y] = ("missing", "missing")
                        continue
                    lx, ly, lz = qx * 4, y & 15, qz * 4
                    name = block_at(section, lx, ly, lz).removeprefix("minecraft:")
                    biome = biome_at(section, lx, ly, lz).removeprefix("minecraft:")
                    by_y[y] = (name, biome)
                for y in range(126, 0, -1):
                    name, biome = by_y[y]
                    above = by_y[y + 1][0]
                    if name not in ("air", "bedrock", "missing", "cave_air") and above in ("air", "cave_air"):
                        columns += 1
                        print(f"{ox + qx * 4} {y} {oz + qz * 4} {biome}")
                        break
print(f"chunks={chunks} columns={columns}", file=sys.stderr)
