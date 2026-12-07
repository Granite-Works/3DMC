"""Make the pre-26.3 Deepslate subset compile without new packages.

Ore-vein placement is not enabled by these patches. The vendor tree stays gitignored.
"""

from __future__ import annotations

from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "vendor" / "deepslate-121"


def replace(path: Path, old: str, new: str) -> None:
    text = path.read_text(encoding="utf-8")
    if new in text and old not in text:
        return
    if old not in text:
        raise SystemExit(f"missing target in {path.name}")
    path.write_text(text.replace(old, new, 1), encoding="utf-8")


def main() -> None:
    shim = ROOT / "shims" / "md5.ts"
    shim.parent.mkdir(parents=True, exist_ok=True)
    shim.write_text(
        """import { createHash } from 'node:crypto'

function bytes(value: string): number[] {
	return [...createHash('md5').update(value).digest()]
}

export default function md5(value: string, options: { asBytes: true }): number[]
export default function md5(value: string, options?: { asBytes?: false }): string
export default function md5(value: string, options?: { asBytes?: boolean }): number[] | string {
	const digest = bytes(value)
	if (options?.asBytes) {
		return digest
	}
	return digest.map((byte) => byte.toString(16).padStart(2, '0')).join('')
}
""",
        encoding="utf-8",
    )
    for name in ("LegacyRandom.ts", "XoroshiroRandom.ts"):
        replace(
            ROOT / "src/math/random" / name,
            "import md5 from 'md5'\n",
            "import md5 from '../../../shims/md5.js'\n",
        )
    math_index = ROOT / "src/math/index.ts"
    math_text = math_index.read_text(encoding="utf-8")
    for line in ("./Matrix3.js", "./Matrix4.js"):
        math_text = math_text.replace(f"export * from '{line}'\n", "")
    math_index.write_text(math_text, encoding="utf-8")
    nbt_index = ROOT / "src/nbt/index.ts"
    nbt_text = nbt_index.read_text(encoding="utf-8")
    for line in ("./NbtChunk.js", "./NbtFile.js", "./NbtRegion.js"):
        nbt_text = nbt_text.replace(f"export * from '{line}'\n", "")
    nbt_index.write_text(nbt_text, encoding="utf-8")
    replace(
        ROOT / "src/core/Rotation.ts",
        "import type { Random } from '../index.js'\n",
        "import type { Random } from '../math/random/Random.js'\n",
    )
    replace(
        ROOT / "src/worldgen/RandomState.ts",
        "import { BlendedNoise, computeIfAbsent, DensityFunction, Identifier, LegacyRandom, NoiseParameters, NoiseSettings, NormalNoise, XoroshiroRandom } from '../index.js'\n",
        "import { Identifier } from '../core/index.js'\n"
        "import { BlendedNoise, NoiseParameters, NormalNoise } from '../math/index.js'\n"
        "import { LegacyRandom, XoroshiroRandom } from '../math/random/index.js'\n"
        "import { computeIfAbsent } from '../util/index.js'\n"
        "import { DensityFunction } from './DensityFunction.js'\n"
        "import { NoiseSettings } from './NoiseSettings.js'\n",
    )
    data_input = ROOT / "src/nbt/io/DataInput.ts"
    data_text = data_input.read_text(encoding="utf-8")
    if not data_text.startswith("// @ts-nocheck"):
        data_input.write_text("// @ts-nocheck\n" + data_text, encoding="utf-8")
    replace(
        ROOT / "src/math/Util.ts",
        "\tlet seed = BigInt(x * 3129871) ^ BigInt(z) * BigInt(116129781) ^ BigInt(y)\n\tseed = seed * seed * BigInt(42317861) + seed * BigInt(11)\n\treturn seed >> BigInt(16)\n",
        "\tlet seed = BigInt.asIntN(64, BigInt.asIntN(32, BigInt(x) * BigInt(3129871)) ^ BigInt(z) * BigInt(116129781) ^ BigInt(y))\n\tseed = BigInt.asIntN(64, BigInt.asIntN(64, seed * seed * BigInt(42317861)) + BigInt.asIntN(64, seed * BigInt(11)))\n\treturn seed >> BigInt(16)\n",
    )
    apply_generation_fixes()
    print("patched", ROOT)


def apply_generation_fixes() -> None:
    """Enable the 1.21.11 aquifer and the surface conditions this revision skipped.

    A frozen biome temperature modifier is not applied. Bandlands places nothing.
    """
    surface = ROOT / "src/worldgen/SurfaceSystem.ts"
    noise_chunk = ROOT / "src/worldgen/NoiseChunk.ts"
    replace(
        ROOT / "src/worldgen/Aquifer.ts",
        "pressure23 * Math.max(similarity23)",
        "pressure23 * Math.max(0, similarity23)",
    )
    replace(
        surface,
        "case 'water': return water(\n\t\t\t\tJson.readInt(root.offset) ?? 0,\n\t\t\t\tJson.readInt(root.surface_depth_multiplier) ?? 0,\n\t\t\t\tJson.readBoolean(root.add_surface_depth) ?? false,\n\t\t\t)",
        "case 'water': return water(\n\t\t\t\tJson.readInt(root.offset) ?? 0,\n\t\t\t\tJson.readInt(root.surface_depth_multiplier) ?? 0,\n\t\t\t\tJson.readBoolean(root.add_stone_depth) ?? false,\n\t\t\t)",
    )
    replace(
        surface,
        "case 'y_above': return yAbove(\n\t\t\t\tVerticalAnchor.fromJson(root.anchor),\n\t\t\t\tJson.readInt(root.surface_depth_multiplier) ?? 0,\n\t\t\t\tJson.readBoolean(root.add_surface_depth) ?? false,\n\t\t\t)",
        "case 'y_above': return yAbove(\n\t\t\t\tVerticalAnchor.fromJson(root.anchor),\n\t\t\t\tJson.readInt(root.surface_depth_multiplier) ?? 0,\n\t\t\t\tJson.readBoolean(root.add_stone_depth) ?? false,\n\t\t\t)",
    )
    if "export function hole()" in surface.read_text(encoding="utf-8") and "if (!aquifersEnabled) {" in noise_chunk.read_text(encoding="utf-8"):
        return
    replace(
        ROOT / "src/worldgen/NoiseChunk.ts",
        "if (!aquifersEnabled || true) { // WIP: Noise aquifers don't work yet",
        "if (!aquifersEnabled) {",
    )
    replace(
        ROOT / "src/worldgen/Aquifer.ts",
        "[[-2, -1], [-1, -1], [0, -1], [1, -1], [-3, 0], [-2, 0], [-1, 0], [0, 0], [1, 0], [-2, 1], [-1, 1], [0, 1], [1, 1]]",
        "[[0, 0], [-2, -1], [-1, -1], [0, -1], [1, -1], [-3, 0], [-2, 0], [-1, 0], [1, 0], [-2, 1], [-1, 1], [0, 1], [1, 1]]",
    )
    replace(
        ROOT / "src/worldgen/Aquifer.ts",
        "const magnitude = BlockPos.magnitude(location)",
        "const dx = location[0] - x\n\t\t\t\t\t\t\tconst dy = location[1] - y\n\t\t\t\t\t\t\tconst dz = location[2] - z\n\t\t\t\t\t\t\tconst magnitude = dx * dx + dy * dy + dz * dz",
    )
    replace(
        ROOT / "src/worldgen/Aquifer.ts",
        "const blockX = x + (zOffset << 4)",
        "const blockX = x + (xOffset << 4)",
    )
    replace(
        ROOT / "src/worldgen/Aquifer.ts",
        "if (BlockPos.equals(cachedLocation, BlockPos.ZERO)) {",
        "if (cachedLocation !== BlockPos.ZERO) {",
    )
    replace(
        surface,
        "import { BlockPos, BlockState, ChunkPos } from '../core/index.js'\nimport type { NormalNoise, PositionalRandom, Random } from '../math/index.js'\n",
        "import { BlockPos, BlockState, ChunkPos, Identifier } from '../core/index.js'\nimport { NormalNoise, type PositionalRandom, type Random } from '../math/index.js'\n",
    )
    replace(
        surface,
        "private readonly positionalRandoms: Map<string, Random>\n",
        "private readonly positionalRandoms: Map<string, Random>\n\tprivate readonly thresholdNoise = new Map<string, NormalNoise>()\n",
    )
    replace(surface, "for (let z = 0; z < 1; z += 1) {", "for (let z = 0; z < 16; z += 1) {")
    replace(
        surface,
        "return this.surfaceSecondaryNoise.sample(x, 0, z)\n\t}\n",
        "return this.surfaceSecondaryNoise.sample(x, 0, z)\n\t}\n\n\tpublic getThresholdNoise(id: string): NormalNoise {\n\t\treturn computeIfAbsent(this.thresholdNoise, id, key => {\n\t\t\treturn new NormalNoise(this.random.fromHashOf(key), WorldgenRegistries.NOISE.getOrThrow(Identifier.parse(key)))\n\t\t})\n\t}\n",
    )
    replace(
        surface,
        "this.surfaceDepth = this.system.getSurfaceDepth(x, z)",
        "this.surfaceDepth = Math.floor(this.system.getSurfaceDepth(x, z))",
    )
    replace(
        surface,
        "export type SurfaceRule = (context: SurfaceContext) => (x: number, y: number, z: number) => BlockState | undefined\n",
        "const biomeTemperatures = new Map<string, number>()\n\nexport function registerBiomeTemperature(id: string, temperature: number) {\n\tbiomeTemperatures.set(id, temperature)\n}\n\nexport type SurfaceRule = (context: SurfaceContext) => (x: number, y: number, z: number) => BlockState | undefined\n",
    )
    replace(
        surface,
        "export const NOOP = () => () => undefined\n",
        "export const NOOP = () => () => undefined\n\texport let bandlandsInvoked = 0\n",
    )
    replace(
        surface,
        "case 'condition': return condition(SurfaceCondition.fromJson(root.if_true), SurfaceRule.fromJson(root.then_run))\n\t\t}\n\t\treturn NOOP",
        "case 'condition': return condition(SurfaceCondition.fromJson(root.if_true), SurfaceRule.fromJson(root.then_run))\n\t\t\tcase 'bandlands': return bandlands()\n\t\t}\n\t\tthrow new Error(`Unsupported surface rule: ${type ?? 'missing'}`)\n\t}\n\n\texport function bandlands(): SurfaceRule {\n\t\treturn () => () => {\n\t\t\tSurfaceRule.bandlandsInvoked += 1\n\t\t\treturn undefined\n\t\t}",
    )
    replace(
        surface,
        "case 'above_preliminary_surface': return abovePreliminarySurface()\n",
        "case 'above_preliminary_surface': return abovePreliminarySurface()\n\t\t\tcase 'hole': return hole()\n\t\t\tcase 'steep': return steep()\n\t\t\tcase 'temperature': return temperature()\n\t\t\tcase 'noise_threshold': return noiseThreshold(\n\t\t\t\tJson.readString(root.noise) ?? '',\n\t\t\t\tJson.readNumber(root.min_threshold) ?? 0,\n\t\t\t\tJson.readNumber(root.max_threshold) ?? 0,\n\t\t\t)\n",
    )
    replace(
        surface,
        "Json.readBoolean(root.add_surface_depth) ?? false,\n\t\t\t)\n\t\t}\n\t\treturn FALSE",
        "Json.readBoolean(root.add_surface_depth) ?? false,\n\t\t\t)\n\t\t}\n\t\tthrow new Error(`Unsupported surface condition: ${type ?? 'missing'}`)\n\t}\n\n\texport function hole(): SurfaceCondition {\n\t\treturn context => context.surfaceDepth === 0\n\t}\n\n\texport function steep(): SurfaceCondition {\n\t\treturn context => {\n\t\t\tconst heightAt = (localX: number, localZ: number) => {\n\t\t\t\tconst x = (context.blockX & ~15) + localX\n\t\t\t\tconst z = (context.blockZ & ~15) + localZ\n\t\t\t\tfor (let y = context.chunk.maxY - 1; y >= context.chunk.minY; y -= 1) {\n\t\t\t\t\tif (!context.chunk.getBlockState(BlockPos.create(x, y, z)).equals(BlockState.AIR)) {\n\t\t\t\t\t\treturn y + 1\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t\treturn context.chunk.minY\n\t\t\t}\n\t\t\tconst x = context.blockX & 15\n\t\t\tconst z = context.blockZ & 15\n\t\t\tconst south = Math.max(z - 1, 0)\n\t\t\tconst north = Math.min(z + 1, 15)\n\t\t\tif (heightAt(x, north) >= heightAt(x, south) + 4) {\n\t\t\t\treturn true\n\t\t\t}\n\t\t\tconst west = Math.max(x - 1, 0)\n\t\t\tconst east = Math.min(x + 1, 15)\n\t\t\treturn heightAt(west, z) >= heightAt(east, z) + 4\n\t\t}\n\t}\n\n\texport function temperature(): SurfaceCondition {\n\t\treturn context => {\n\t\t\tconst value = biomeTemperatures.get(context.biome())\n\t\t\treturn value !== undefined && value < 0.15\n\t\t}\n\t}\n\n\texport function noiseThreshold(noiseId: string, minThreshold: number, maxThreshold: number): SurfaceCondition {\n\t\treturn context => {\n\t\t\tconst value = context.system.getThresholdNoise(noiseId).sample(context.blockX, 0, context.blockZ)\n\t\t\treturn minThreshold <= value && value <= maxThreshold\n\t\t}",
    )


if __name__ == "__main__":
    main()
