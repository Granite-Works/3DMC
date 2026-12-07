/**
 * Evaluate one Java 26.3 column with the pinned Deepslate revision.
 *
 * The biome, when present, is an input. This file does not invent one.
 * Ore-vein material rules are left empty and the result says so.
 */

import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { BlockPos, BlockState, Chunk, ChunkPos, Identifier } from '../vendor/deepslate/src/core/index.js'
import { HolderSet } from '../vendor/deepslate/src/core/HolderSet.js'
import { DensityFunction } from '../vendor/deepslate/src/worldgen/DensityFunction.js'
import { DensityVolume } from '../vendor/deepslate/src/worldgen/DensityVolume.js'
import { FluidStatus } from '../vendor/deepslate/src/worldgen/Aquifer.js'
import { MaterialRule, MaterialRuleContext } from '../vendor/deepslate/src/worldgen/MaterialSystem.js'
import { NoiseChunk } from '../vendor/deepslate/src/worldgen/NoiseChunk.js'
import { NoiseGeneratorSettings } from '../vendor/deepslate/src/worldgen/NoiseGeneratorSettings.js'
import { RandomState } from '../vendor/deepslate/src/worldgen/RandomState.js'
import { WorldgenRegistries } from '../vendor/deepslate/src/worldgen/WorldgenRegistries.js'

const cache = process.argv[2]
const seedText = process.argv[3]
const stage = process.argv[5] === 'stage'
if (process.argv[4] !== '26.3') {
	throw new Error('This loader reads Java 26.3 resources. Java 1.21.11 noise files use firstOctave and amplitudes, which this revision does not parse.')
}
if (!cache || !seedText) {
	throw new Error('Usage: column <cache> <seed> 26.3')
}

function readJson(path: string): unknown {
	return JSON.parse(readFileSync(path, 'utf8'))
}

function filesUnder(root: string): string[] {
	if (!statSync(root, { throwIfNoEntry: false })?.isDirectory()) {
		return []
	}
	const found: string[] = []
	for (const name of readdirSync(root)) {
		const path = join(root, name)
		if (statSync(path).isDirectory()) {
			found.push(...filesUnder(path))
		} else if (name.endsWith('.json')) {
			found.push(path)
		}
	}
	return found
}

function registerParsed(registry: any, folder: string) {
	for (const path of filesUnder(folder)) {
		const id = Identifier.parse('minecraft:' + path.slice(folder.length + 1).replaceAll('\\', '/').replace(/\.json$/, ''))
		registry.register(id, () => {
			try {
				return registry.parse(readJson(path))
			} catch (error) {
				const message = error instanceof Error ? error.message : String(error)
				throw new Error(`${id.toString()} ${message}`)
			}
		})
	}
}

const dataRoot = join(cache, 'data', 'minecraft')
registerParsed(WorldgenRegistries.NOISE, join(dataRoot, 'worldgen', 'noise'))
registerParsed(WorldgenRegistries.DENSITY_FUNCTION, join(dataRoot, 'worldgen', 'density_function'))
registerParsed(WorldgenRegistries.MATERIAL_CONDITION, join(dataRoot, 'worldgen', 'material_condition'))
registerParsed(WorldgenRegistries.MATERIAL_RULE, join(dataRoot, 'worldgen', 'material_rule'))
for (const path of filesUnder(join(dataRoot, 'worldgen', 'biome'))) {
	const id = Identifier.parse('minecraft:' + path.slice(join(dataRoot, 'worldgen', 'biome').length + 1).replaceAll('\\', '/').replace(/\.json$/, ''))
	WorldgenRegistries.BIOME.register(id, {})
}
const biomeRegistry = WorldgenRegistries.BIOME
for (const path of filesUnder(join(dataRoot, 'tags', 'worldgen', 'biome'))) {
	const id = Identifier.parse('minecraft:' + path.slice(join(dataRoot, 'tags', 'worldgen', 'biome').length + 1).replaceAll('\\', '/').replace(/\.json$/, ''))
	biomeRegistry.getTagRegistry().register(id, HolderSet.fromJson(biomeRegistry, readJson(path), id))
}

const settings = NoiseGeneratorSettings.fromJson(readJson(join(dataRoot, 'worldgen', 'noise_settings', 'overworld.json')))
const randomState = new RandomState(settings, BigInt(seedText))

function collectShapes(fn: unknown, out: string[], seen: Set<unknown>) {
	if (!fn || typeof fn !== 'object' || seen.has(fn)) {
		return
	}
	seen.add(fn)
	if (fn instanceof DensityFunction.Interpolated) {
		out.push(`interpolated xz=${fn.cellSizeXz} y=${fn.cellSizeY}`)
	}
	if (fn instanceof DensityFunction.FindTopSurface) {
		out.push(`find_top cell=${fn.cellHeight} lower=${fn.lowerBound}`)
	}
	for (const value of Object.values(fn)) {
		if (value instanceof Map) {
			continue
		}
		if (Array.isArray(value)) {
			for (const item of value) {
				collectShapes(item, out, seen)
			}
		} else {
			collectShapes(value, out, seen)
		}
	}
}

if (stage) {
	const finalShapes: string[] = []
	const surfaceShapes: string[] = []
	collectShapes(randomState.router.finalDensity, finalShapes, new Set())
	collectShapes(randomState.router.chunkSurfaceLevel, surfaceShapes, new Set())
	console.error(`final_density_shapes=${finalShapes.join('|') || 'none'}`)
	console.error(`surface_level_shapes=${surfaceShapes.join('|') || 'none'}`)
}
const worldgenContext = {
	minY: settings.noise.minY,
	height: settings.noise.height,
	seaLevel: settings.seaLevel,
}

const SNOW = new BlockState(Identifier.create('snow'))
const ICE = new BlockState(Identifier.create('ice'))

function biomeClimate(biome: string): { temperature: number; precipitation: boolean } | null {
	const path = join(dataRoot, 'worldgen', 'biome', `${biome.replace(/^minecraft:/, '')}.json`)
	try {
		const body = readJson(path) as { temperature?: unknown; has_precipitation?: unknown }
		if (typeof body.temperature !== 'number') return null
		return { temperature: body.temperature, precipitation: body.has_precipitation !== false }
	} catch {
		return null
	}
}

/** Official freeze_top_layer is a placed feature. The material rule does not run it. */
function applyFreezeTopLayer(chunk: Chunk, x: number, z: number, biome: string) {
	const climate = biomeClimate(biome)
	if (!climate || climate.temperature >= 0.15) return
	let topSolid: number | null = null
	let topFluid: number | null = null
	for (let y = chunk.maxY - 1; y >= chunk.minY; y -= 1) {
		const state = chunk.getBlockState(BlockPos.create(x, y, z))
		if (state.equals(BlockState.AIR)) continue
		if (state.isFluid()) {
			if (topFluid === null) topFluid = y
			continue
		}
		topSolid = y
		break
	}
	if (topFluid !== null && (topSolid === null || topFluid > topSolid)) {
		chunk.setBlockState(BlockPos.create(x, topFluid, z), ICE)
		return
	}
	if (climate.precipitation && topSolid !== null && topSolid + 1 < chunk.maxY) {
		const above = chunk.getBlockState(BlockPos.create(x, topSolid + 1, z))
		const solid = chunk.getBlockState(BlockPos.create(x, topSolid, z))
		if (above.equals(BlockState.AIR) && !solid.is('ice')) {
			chunk.setBlockState(BlockPos.create(x, topSolid + 1, z), SNOW)
		}
	}
}

function fluidAt(x: number, y: number, z: number) {
	if (y < Math.min(-54, settings.seaLevel)) {
		return new FluidStatus(-54, BlockState.LAVA)
	}
	return new FluidStatus(settings.seaLevel, settings.defaultFluid)
}

function evaluate(x: number, z: number, biome: string | undefined) {
	const { minY, height } = settings.noise
	const chunk = new Chunk(minY, height, ChunkPos.fromBlockPos(BlockPos.create(x, minY, z)))
	const volume = new DensityVolume(1, height, 1, x, minY, z)
	const noiseChunk = new NoiseChunk(randomState, settings, fluidAt, volume)
	const density = randomState.router.finalDensity.computeVolume(volume)
	let densityGround: number | null = null
	if (stage) {
		for (let index = height - 1; index >= 0; index -= 1) {
			if (density[volume.indexUnchecked(0, index, 0)] > 0) {
				densityGround = volume.blockY(index)
				break
			}
		}
	}
	let water: number | null = null
	let ground: number | null = null
	for (let index = height - 1; index >= 0; index -= 1) {
		const y = volume.blockY(index)
		const state = noiseChunk.aquifer.computeSubstance(x, y, z, density[volume.indexUnchecked(0, index, 0)]) ?? settings.defaultBlock
		if (!state.equals(BlockState.AIR)) {
			chunk.setBlockState(BlockPos.create(x, y, z), state)
		}
		if (state.is('water') && water === null) {
			water = y
		}
		if (!state.equals(BlockState.AIR) && !state.isFluid() && ground === null) {
			ground = y
		}
	}
	let surface = 'unsupported'
	const bandlandsBefore = MaterialRule.Bandlands.invoked
	if (biome) {
		const context = new MaterialRuleContext(randomState.surfaceSystem, randomState, chunk, noiseChunk, worldgenContext, () => Identifier.parse(biome))
		const rule = settings.materialRule.compile(context)
		context.updateXZ(x, z)
		let stoneAboveDepth = 0
		let waterHeight = Number.MIN_SAFE_INTEGER
		let nextCeilingStoneY = Number.MAX_SAFE_INTEGER
		for (let y = chunk.maxY - 1; y >= chunk.minY; y -= 1) {
			const old = chunk.getBlockState(BlockPos.create(x, y, z))
			if (old.equals(BlockState.AIR)) {
				stoneAboveDepth = 0
				waterHeight = Number.MIN_SAFE_INTEGER
				continue
			}
			if (old.isFluid()) {
				if (waterHeight === Number.MIN_SAFE_INTEGER) {
					waterHeight = y + 1
				}
				continue
			}
			if (nextCeilingStoneY >= y) {
				nextCeilingStoneY = Number.MIN_SAFE_INTEGER
				for (let lookahead = y - 1; lookahead >= chunk.minY; lookahead -= 1) {
					const below = chunk.getBlockState(BlockPos.create(x, lookahead, z))
					if (below.equals(BlockState.AIR) || below.isFluid()) {
						nextCeilingStoneY = lookahead + 1
						break
					}
				}
			}
			stoneAboveDepth += 1
			context.updateY(stoneAboveDepth, y - nextCeilingStoneY + 1, waterHeight, y)
			const placed = rule(x, y, z)
			if (placed) {
				chunk.setBlockState(BlockPos.create(x, y, z), placed)
			}
		}
		applyFreezeTopLayer(chunk, x, z, biome)
		for (let y = chunk.maxY - 1; y >= chunk.minY; y -= 1) {
			const state = chunk.getBlockState(BlockPos.create(x, y, z))
			if (!state.equals(BlockState.AIR) && !state.isFluid()) {
				surface = state.toString()
				ground = y
				break
			}
		}
	}
	const surfaceWater = water !== null && (ground === null || water > ground) ? water : null
	const waterText = surfaceWater === null ? 'none' : String(surfaceWater)
	const groundText = ground === null ? 'none' : String(ground)
	const bandlands = MaterialRule.Bandlands.invoked - bandlandsBefore
	let stageText = ''
	if (stage) {
		const surfaceLevel = randomState.router.chunkSurfaceLevel.compute({ x, y: 0, z })
		const samples: string[] = []
		if (densityGround !== null) {
			for (let y = densityGround + 1; y >= densityGround - 6; y -= 1) {
				const index = y - minY
				if (index >= 0 && index < height) {
					const value = density[volume.indexUnchecked(0, index, 0)]
					samples.push(`${y}:${value.toFixed(5)}`)
				}
			}
		}
		const densityText = densityGround === null ? 'none' : String(densityGround)
		const surfaceDepthRaw = randomState.surfaceSystem.getSurfaceDepth(x, z)
		const surfaceDepth = Math.floor(surfaceDepthRaw)
		const secondaryNoise = randomState.surfaceSystem.getSurfaceSecondary(x, z)
		const secondary = (secondaryNoise + 1) * 3
		stageText = ` density_ground_y=${densityText} surface_level=${surfaceLevel.toFixed(3)} surface_depth=${surfaceDepth} surface_depth_raw=${surfaceDepthRaw.toFixed(5)} surface_secondary=${Math.floor(secondary)} surface_secondary_raw=${secondary.toFixed(5)} densities=${samples.join(',')}`
	}
	console.log(`x=${x} z=${z} ground_y=${groundText} water_y=${waterText} surface=${surface} biome_origin=${biome ? 'provided' : 'missing'} ore_placement=unsupported bandlands=${bandlands === 0 ? 'not_invoked' : 'unsupported'} accuracy=unmeasured${stageText}`)
}

const startedAt = Date.now()
const lines = readFileSync(0, 'utf8').split(/\r?\n/).filter((line) => line.trim().length > 0)
for (const line of lines) {
	const parts = line.trim().split(/\s+/)
	if (parts.length !== 3) {
		throw new Error('Expected x z biome')
	}
	const [xText, zText, biome] = parts
	evaluate(Number(xText), Number(zText), biome === 'none' ? undefined : biome)
}
const memory = process.memoryUsage()
console.error(`elapsed_ms=${Date.now() - startedAt} heap_used=${memory.heapUsed} rss=${memory.rss} columns=${lines.length}`)
