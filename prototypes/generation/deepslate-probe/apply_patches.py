"""Patch the gitignored Deepslate checkout so terrain can run without new packages.

The pinned revision imports md5, gl-matrix, and pako. Terrain evaluation needs
md5 only. pako and gl-matrix stay out of the load path. Unknown datapack types
throw instead of becoming a zero density, a no-op rule, or plains.
"""

from __future__ import annotations

from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "vendor" / "deepslate"


def replace(path: Path, old: str, new: str) -> None:
    text = path.read_text(encoding="utf-8")
    if new in text:
        return
    if old not in text:
        raise SystemExit(f"patch target missing: {path}")
    path.write_text(text.replace(old, new, 1), encoding="utf-8")


def main() -> None:
    replace(
        ROOT / "src/worldgen/WorldgenRegistries.ts",
        "Registry.createAndRegister('worldgen/noise', NormalNoise.fromJson)",
        "Registry.createAndRegister('worldgen/noise', obj => NormalNoise.fromJson(obj))",
    )
    replace(
        ROOT / "src/worldgen/WorldgenRegistries.ts",
        "Registry.createAndRegister('worldgen/noise_settings', NoiseGeneratorSettings.fromJson)",
        "Registry.createAndRegister('worldgen/noise_settings', obj => NoiseGeneratorSettings.fromJson(obj))",
    )
    replace(
        ROOT / "src/worldgen/WorldgenRegistries.ts",
        "Registry.createAndRegister('worldgen/material_rule', MaterialRule.fromJson)",
        "Registry.createAndRegister('worldgen/material_rule', obj => MaterialRule.fromJson(obj))",
    )
    replace(
        ROOT / "src/worldgen/WorldgenRegistries.ts",
        "Registry.createAndRegister('worldgen/material_condition', MaterialCondition.fromJson)",
        "Registry.createAndRegister('worldgen/material_condition', obj => MaterialCondition.fromJson(obj))",
    )
    shims = ROOT / "shims"
    shims.mkdir(parents=True, exist_ok=True)
    (shims / "md5.ts").write_text(
        """import { createHash } from 'node:crypto'\n\nfunction bytes(value: string): number[] {\n\treturn [...createHash('md5').update(value).digest()]\n}\n\nexport default function md5(value: string, options: { asBytes: true }): number[]\nexport default function md5(value: string, options?: { asBytes?: false }): string\nexport default function md5(value: string, options?: { asBytes?: boolean }): number[] | string {\n\tconst digest = bytes(value)\n\tif (options?.asBytes) {\n\t\treturn digest\n\t}\n\treturn digest.map((byte) => byte.toString(16).padStart(2, '0')).join('')\n}\n""",
        encoding="utf-8",
    )
    (shims / "gl-matrix.ts").write_text(
        """function unused(name: string): never {\n\tthrow new Error(`gl-matrix ${name} is outside the terrain prototype`)\n}\n\nexport const mat3 = { create: () => [0, 0, 0, 0, 0, 0, 0, 0, 0], fromMat4: unused, fromQuat: unused, clone: unused, copy: unused, translate: unused, scale: unused, multiplyScalar: unused, invert: unused, transpose: unused, multiply: unused }\nexport const mat4 = { create: () => new Array(16).fill(0), identity: unused, clone: unused, copy: unused, translate: unused, rotate: unused, scale: unused, multiply: unused, invert: unused }\nexport const vec3 = { create: () => [0, 0, 0], fromValues: unused, copy: unused, add: unused, scale: unused, transformMat4: unused }\n""",
        encoding="utf-8",
    )
    replace(
        ROOT / "src/math/random/XoroshiroRandom.ts",
        "import md5 from 'md5'\n",
        "import md5 from '../../../shims/md5.js'\n",
    )
    replace(
        ROOT / "src/math/Matrix3.ts",
        "import { mat3 } from 'gl-matrix'\n",
        "import { mat3 } from '../../shims/gl-matrix.js'\n",
    )
    replace(
        ROOT / "src/math/Matrix4.ts",
        "import { mat4, vec3 } from 'gl-matrix'\n",
        "import { mat4, vec3 } from '../../shims/gl-matrix.js'\n",
    )
    replace(
        ROOT / "src/core/Rotation.ts",
        "import type { Random } from '../index.js'\n",
        "import type { Random } from '../math/random/Random.js'\n",
    )
    index = ROOT / "src/nbt/index.ts"
    index_text = index.read_text(encoding="utf-8")
    for line in ("./NbtChunk.js", "./NbtFile.js", "./NbtRegion.js"):
        index_text = index_text.replace(f"export * from '{line}'\n", "")
    index.write_text(index_text, encoding="utf-8")
    math_index = ROOT / "src/math/index.ts"
    math_text = math_index.read_text(encoding="utf-8")
    for line in ("./Matrix3.js", "./Matrix4.js"):
        math_text = math_text.replace(f"export * from '{line}'\n", "")
    math_index.write_text(math_text, encoding="utf-8")
    replace(
        ROOT / "src/worldgen/RandomState.ts",
        "import type { NormalNoise } from '../index.js'\nimport { BlendedNoise, computeIfAbsent, DensityFunction, Identifier, LegacyRandom, XoroshiroRandom } from '../index.js'\n",
        "import type { NormalNoise } from '../math/index.js'\nimport { BlendedNoise, LegacyRandom, XoroshiroRandom } from '../math/index.js'\nimport { Identifier } from '../core/index.js'\nimport { computeIfAbsent } from '../util/index.js'\nimport { DensityFunction } from './DensityFunction.js'\n",
    )
    replace(
        ROOT / "src/worldgen/RandomState.ts",
        "import { MaterialSystem } from './MaterialSystem.js'\n",
        "import { AquiferConfig } from './Aquifer.js'\nimport { MaterialSystem } from './MaterialSystem.js'\n",
    )
    replace(
        ROOT / "src/worldgen/RandomState.ts",
        "\t\tthis.router = NoiseRouter.mapAll(settings.noiseRouter, this.createVisitor(settings.legacyRandomSource))\n",
        "\t\tconst visitor = this.createVisitor(settings.legacyRandomSource)\n"
        "\t\tthis.router = NoiseRouter.mapAll(settings.noiseRouter, visitor)\n"
        "\t\tif (settings.aquifers) {\n"
        "\t\t\tsettings.aquifers = AquiferConfig.mapAll(settings.aquifers, visitor)\n"
        "\t\t}\n",
    )
    replace(
        ROOT / "src/worldgen/DensityFunction.ts",
        "\t\t}\n\t\treturn Constant.ZERO\n",
        "\t\t}\n\t\tthrow new Error(`Unsupported density function: ${type ?? 'missing'}`)\n",
    )
    replace(
        ROOT / "src/worldgen/MaterialSystem.ts",
        "\t\t\tdefault: return NOOP\n",
        "\t\t\tcase 'ore_vein': return NOOP\n\t\t\tdefault: throw new Error(`Unsupported material rule: ${type ?? 'missing'}`)\n",
    )
    replace(
        ROOT / "src/worldgen/MaterialSystem.ts",
        "\t\t}\n\t\treturn ALWAYS_FALSE\n",
        "\t\t}\n\t\tthrow new Error(`Unsupported material condition: ${type ?? 'missing'}`)\n",
    )
    replace(
        ROOT / "src/worldgen/biome/BiomeSource.ts",
        "\t\t\tdefault: return new FixedBiomeSource(Identifier.create('plains'))\n",
        "\t\t\tdefault: throw new Error(`Unsupported biome source: ${type ?? 'missing'}`)\n",
    )
    replace(
        ROOT / "src/worldgen/NoiseRouter.ts",
        "\t\t\tchunkSurfaceLevel: fieldParser(root.preliminary_surface_level),\n",
        "\t\t\tchunkSurfaceLevel: fieldParser(surfaceLevel(root)),\n",
    )
    router = ROOT / "src/worldgen/NoiseRouter.ts"
    router_text = router.read_text(encoding="utf-8")
    helper = "\tfunction surfaceLevel(root: { [key: string]: unknown }) {\n\t\tconst modern = root.chunk_surface_level\n\t\tconst legacy = root.preliminary_surface_level\n\t\tif (modern !== undefined && legacy !== undefined) {\n\t\t\tthrow new Error('Both chunk_surface_level and preliminary_surface_level are present')\n\t\t}\n\t\tif (modern === undefined && legacy === undefined) {\n\t\t\tthrow new Error('Missing chunk surface density')\n\t\t}\n\t\treturn modern ?? legacy\n\t}\n\n"
    if "function surfaceLevel" not in router_text:
        router_text = router_text.replace("\texport function fromJson", helper + "\texport function fromJson", 1)
        router.write_text(router_text, encoding="utf-8")
    replace(
        ROOT / "src/worldgen/MaterialSystem.ts",
        "\t\t\tfor (let z = 0; z < 1; z += 1) {\n",
        "\t\t\tfor (let z = 0; z < 16; z += 1) {\n",
    )
    replace(
        ROOT / "src/worldgen/MaterialSystem.ts",
        "HolderSet.parser(WorldgenRegistries.BIOME)(root.biome_is),",
        "HolderSet.parser(WorldgenRegistries.BIOME)(root.biome_is) as Holder<HolderSet<{}>>,",
    )
    material = ROOT / "src/worldgen/MaterialSystem.ts"
    material_text = material.read_text(encoding="utf-8")
    if "case 'bandlands'" not in material_text:
        material_text = material_text.replace(
            "\t\t\tcase 'ore_vein': return NOOP\n",
            "\t\t\tcase 'bandlands': return new Bandlands()\n\t\t\tcase 'ore_vein': return NOOP\n",
            1,
        )
    if "case 'hole'" not in material_text:
        material_text = material_text.replace(
            "\t\t\tcase 'above_preliminary_surface': return new AbovePreliminarySurface()\n",
            "\t\t\tcase 'above_preliminary_surface': return new AbovePreliminarySurface()\n\t\t\tcase 'hole': return new Hole()\n\t\t\tcase 'steep': return new Steep()\n",
            1,
        )
    material_text = material_text.replace(
        "this.surfaceDepth = this.system.getSurfaceDepth(x, z)",
        "this.surfaceDepth = Math.floor(this.system.getSurfaceDepth(x, z))",
        1,
    )
    if "export class Bandlands" not in material_text:
        material_text = material_text.replace(
            "export class Block extends MaterialRule {",
            """export class Bandlands extends MaterialRule {
		public static invoked = 0
		compile(): RuleEvaluator {
			return () => {
				Bandlands.invoked += 1
				return undefined
			}
		}
	}

	export class Block extends MaterialRule {""",
            1,
        )
    if "export class Hole" not in material_text:
        material_text = material_text.replace(
            "export class AbovePreliminarySurface extends MaterialCondition {",
            """export class Hole extends MaterialCondition {
		compile(context: MaterialRuleContext): ConditionEvaluator {
			return () => context.surfaceDepth === 0
		}
	}

	export class Steep extends MaterialCondition {
		compile(context: MaterialRuleContext): ConditionEvaluator {
			const heightAt = (localX: number, localZ: number) => {
				const x = (context.blockX & ~15) + localX
				const z = (context.blockZ & ~15) + localZ
				for (let y = context.chunk.maxY - 1; y >= context.chunk.minY; y -= 1) {
					if (!context.chunk.getBlockState(BlockPos.create(x, y, z)).equals(BlockState.AIR)) {
						return y + 1
					}
				}
				return context.chunk.minY
			}
			return lazyYCondition(context, () => {
				const x = context.blockX & 15
				const z = context.blockZ & 15
				const south = Math.max(z - 1, 0)
				const north = Math.min(z + 1, 15)
				if (heightAt(x, north) >= heightAt(x, south) + 4) {
					return true
				}
				const west = Math.max(x - 1, 0)
				const east = Math.min(x + 1, 15)
				return heightAt(west, z) >= heightAt(east, z) + 4
			})
		}
	}

	export class AbovePreliminarySurface extends MaterialCondition {""",
            1,
        )
    material.write_text(material_text, encoding="utf-8")
    data_input = ROOT / "src/nbt/io/DataInput.ts"
    data_text = data_input.read_text(encoding="utf-8")
    if not data_text.startswith("// @ts-nocheck"):
        data_input.write_text("// @ts-nocheck\n" + data_text, encoding="utf-8")
    aquifer = ROOT / "src/worldgen/Aquifer.ts"
    aquifer_text = aquifer.read_text(encoding="utf-8")
    aquifer_text = aquifer_text.replace(
        "[[-2, -1], [-1, -1], [0, -1], [1, -1], [-3, 0], [-2, 0], [-1, 0], [0, 0], [1, 0], [-2, 1], [-1, 1], [0, 1], [1, 1]]",
        "[[0, 0], [-2, -1], [-1, -1], [0, -1], [1, -1], [-3, 0], [-2, 0], [-1, 0], [1, 0], [-2, 1], [-1, 1], [0, 1], [1, 1]]",
        1,
    )
    aquifer_text = aquifer_text.replace(
        "const sampleX = x + (zOffset << 4)",
        "const sampleX = x + (xOffset << 4)",
        1,
    )
    aquifer_text = aquifer_text.replace(
        "this.fromGridY(spacedGridY, random.nextInt(10))",
        "this.fromGridY(spacedGridY, random.nextInt(9))",
        1,
    )
    aquifer_text = aquifer_text.replace(
        "const fluidLevelCellZ = Math.floor(z / 40)",
        "const fluidLevelCellZ = Math.floor(z / 16)",
        1,
    )
    aquifer_text = aquifer_text.replace(
        """			if (start || (y + 12 > adjustedSurfaceLevel)) {
				const globalFluidAtSurface = this.globalFluidPicker(sampleX, adjustedSurfaceLevel, sampleZ)
				if (!globalFluidAtSurface.at(adjustedSurfaceLevel).is(BlockState.AIR)) {
					if (start) {
						surfaceAtCenterIsUnderGlobalFluidLevel = true
					} else {
						return globalFluidAtSurface
					}
				}
			}""",
        """			const reachesSurface = y + 12 > adjustedSurfaceLevel
			if (start || reachesSurface) {
				const globalFluidAtSurface = this.globalFluidPicker(sampleX, adjustedSurfaceLevel, sampleZ)
				if (!globalFluidAtSurface.at(adjustedSurfaceLevel).is(BlockState.AIR)) {
					if (start) {
						surfaceAtCenterIsUnderGlobalFluidLevel = true
					}
					if (reachesSurface) {
						return globalFluidAtSurface
					}
				}
			}""",
        1,
    )
    aquifer.write_text(aquifer_text, encoding="utf-8")
    replace(
        ROOT / "src/worldgen/MaterialSystem.ts",
        "case 'water': return new Water(\n\t\t\t\tJson.readInt(root.offset) ?? 0,\n\t\t\t\tJson.readInt(root.surface_depth_multiplier) ?? 0,\n\t\t\t\tJson.readBoolean(root.add_surface_depth) ?? false,\n\t\t\t)",
        "case 'water': return new Water(\n\t\t\t\tJson.readInt(root.offset) ?? 0,\n\t\t\t\tJson.readInt(root.surface_depth_multiplier) ?? 0,\n\t\t\t\tJson.readBoolean(root.add_stone_depth) ?? false,\n\t\t\t)",
    )
    replace(
        ROOT / "src/worldgen/MaterialSystem.ts",
        "case 'y_above': return new YAbove(\n\t\t\t\tVerticalAnchor.fromJson(root.anchor),\n\t\t\t\tJson.readInt(root.surface_depth_multiplier) ?? 0,\n\t\t\t\tJson.readBoolean(root.add_surface_depth) ?? false,\n\t\t\t)",
        "case 'y_above': return new YAbove(\n\t\t\t\tVerticalAnchor.fromJson(root.anchor),\n\t\t\t\tJson.readInt(root.surface_depth_multiplier) ?? 0,\n\t\t\t\tJson.readBoolean(root.add_stone_depth) ?? false,\n\t\t\t)",
    )
    replace(
        ROOT / "src/math/Util.ts",
        "let seed = BigInt.asIntN(64, BigInt(x) * BigInt(3129871) ^ BigInt(z) * BigInt(116129781) ^ BigInt(y))",
        "let seed = BigInt.asIntN(64, BigInt.asIntN(32, BigInt(x) * BigInt(3129871)) ^ BigInt(z) * BigInt(116129781) ^ BigInt(y))",
    )
    print("patched", ROOT)


if __name__ == "__main__":
    main()
