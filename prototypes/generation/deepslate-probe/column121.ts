/**
 * Evaluate one Java 1.21.11 column with the pre-26.3 Deepslate revision.
 *
 * The biome, when present, is an input. Ore veins are not placed.
 * A frozen biome temperature modifier is not applied.
 */

import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { BlockPos, BlockState, Chunk, ChunkPos, Identifier } from '../vendor/deepslate-121/src/core/index.js'
import { FluidStatus } from '../vendor/deepslate-121/src/worldgen/Aquifer.js'
import { DensityFunction } from '../vendor/deepslate-121/src/worldgen/DensityFunction.js'
import { NoiseChunk } from '../vendor/deepslate-121/src/worldgen/NoiseChunk.js'
import { NoiseGeneratorSettings } from '../vendor/deepslate-121/src/worldgen/NoiseGeneratorSettings.js'
import { NoiseSettings } from '../vendor/deepslate-121/src/worldgen/NoiseSettings.js'
import { RandomState } from '../vendor/deepslate-121/src/worldgen/RandomState.js'
import { registerBiomeTemperature, SurfaceRule } from '../vendor/deepslate-121/src/worldgen/SurfaceSystem.js'
import { WorldgenRegistries } from '../vendor/deepslate-121/src/worldgen/WorldgenRegistries.js'

const cache = process.argv[2]
const seedText = process.argv[3]
if (process.argv[4] !== '1.21.11') {
	throw new Error('This loader reads Java 1.21.11 resources.')
}
if (!cache || !seedText) {
	throw new Error('Usage: column121 <cache> <seed> 1.21.11')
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
for (const path of filesUnder(join(dataRoot, 'worldgen', 'biome'))) {
	const id = 'minecraft:' + path.slice(join(dataRoot, 'worldgen', 'biome').length + 1).replaceAll('\\', '/').replace(/\.json$/, '')
	const body = readJson(path) as { temperature?: number }
	if (typeof body.temperature === 'number') {
		registerBiomeTemperature(id, body.temperature)
	}
	WorldgenRegistries.BIOME.register(Identifier.parse(id), {})
}

const settings = NoiseGeneratorSettings.fromJson(readJson(join(dataRoot, 'worldgen', 'noise_settings', 'overworld.json')))
const randomState = new RandomState(settings, BigInt(seedText))
const lavaStatus = new FluidStatus(-54, BlockState.LAVA)
const seaStatus = new FluidStatus(settings.seaLevel, settings.defaultFluid)

function fluidAt(x: number, y: number, z: number) {
	if (y < Math.min(-54, settings.seaLevel)) {
		return lavaStatus
	}
	return seaStatus
}

let reportedSurface = false

function evaluate(x: number, z: number, biome: string | undefined) {
	const { minY, height } = settings.noise
	const chunk = new Chunk(minY, height, ChunkPos.fromBlockPos(BlockPos.create(x, minY, z)))
	const noiseChunk = new NoiseChunk(
		1,
		NoiseSettings.cellCountY(settings.noise),
		NoiseSettings.minCellY(settings.noise),
		randomState,
		x,
		z,
		settings.noise,
		settings.aquifersEnabled,
		fluidAt,
	)
	let water: number | null = null
	let ground: number | null = null
	for (let y = minY + height - 1; y >= minY; y -= 1) {
		const state = noiseChunk.getFinalState(x, y, z) ?? settings.defaultBlock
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
	let rawGround: number | null = null
	for (let y = minY + height - 1; y >= minY; y -= 1) {
		if (randomState.router.finalDensity.compute(DensityFunction.context(x, y, z)) > 0) {
			rawGround = y
			break
		}
	}
	const densityGround = rawGround
	const preliminary = noiseChunk.getPreliminarySurfaceLevel(x, z)
	const surfaceContext = DensityFunction.context(x, 0, z)
	const preliminaryDirect = Math.floor(randomState.router.preliminarySurfaceLevel.compute(surfaceContext))
	const surfaceFunction = randomState.router.preliminarySurfaceLevel
	let upper = preliminaryDirect
	if (surfaceFunction instanceof DensityFunction.FindTopSurface) {
		upper = Math.floor(surfaceFunction.upperBound.compute(surfaceContext))
		if (!reportedSurface) {
			reportedSurface = true
			console.error(`find_top cell_height=${surfaceFunction.cellHeight} lower_bound=${surfaceFunction.lowerBound}`)
		}
	}
	let surface = 'unsupported'
	const bandlandsBefore = SurfaceRule.bandlandsInvoked
	if (biome) {
		randomState.surfaceSystem.buildSurface(chunk, noiseChunk, settings.noise, () => biome)
		for (let y = minY + height - 1; y >= minY; y -= 1) {
			const state = chunk.getBlockState(BlockPos.create(x, y, z))
			if (!state.equals(BlockState.AIR) && !state.isFluid()) {
				surface = state.getName().toString()
				ground = y
				break
			}
		}
	}
	const surfaceWater = water !== null && (ground === null || water > ground) ? water : null
	const bandlands = SurfaceRule.bandlandsInvoked - bandlandsBefore
	console.log(`x=${x} z=${z} ground_y=${ground === null ? 'none' : ground} density_ground_y=${densityGround === null ? 'none' : densityGround} preliminary_y=${preliminary} preliminary_direct_y=${preliminaryDirect} preliminary_upper_y=${upper} water_y=${surfaceWater === null ? 'none' : surfaceWater} surface=${surface} biome_origin=${biome ? 'provided' : 'missing'} ore_placement=unsupported bandlands=${bandlands === 0 ? 'not_invoked' : 'unsupported'} accuracy=unmeasured`)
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
