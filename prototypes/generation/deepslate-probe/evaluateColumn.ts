/**
 * The column evaluation used by the Node probe and the browser bundle.
 * The biome is an input. This file does not choose one.
 */

import { BlockPos, BlockState, Chunk, ChunkPos, Identifier } from '../vendor/deepslate/src/core/index.js'
import { DensityVolume } from '../vendor/deepslate/src/worldgen/DensityVolume.js'
import { FluidStatus } from '../vendor/deepslate/src/worldgen/Aquifer.js'
import { MaterialRule, MaterialRuleContext } from '../vendor/deepslate/src/worldgen/MaterialSystem.js'
import { NoiseChunk } from '../vendor/deepslate/src/worldgen/NoiseChunk.js'
import type { NoiseGeneratorSettings } from '../vendor/deepslate/src/worldgen/NoiseGeneratorSettings.js'
import type { RandomState } from '../vendor/deepslate/src/worldgen/RandomState.js'

const SNOW = new BlockState(Identifier.create('snow'))
const ICE = new BlockState(Identifier.create('ice'))

export type ColumnClimate = { temperature: number; precipitation: boolean }

function applyFreezeTopLayer(
	chunk: Chunk,
	x: number,
	z: number,
	biome: string,
	climate: ColumnClimate | null,
) {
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

export function evaluateColumn(input: {
	x: number
	z: number
	biome: string | undefined
	settings: NoiseGeneratorSettings
	randomState: RandomState
	climate: (biome: string) => ColumnClimate | null
	stage: boolean
}): string {
	const { x, z, biome, settings, randomState, stage } = input
	const { minY, height } = settings.noise
	const worldgenContext = { minY, height, seaLevel: settings.seaLevel }
	const fluidAt = (_x: number, y: number, _z: number) => {
		if (y < Math.min(-54, settings.seaLevel)) return new FluidStatus(-54, BlockState.LAVA)
		return new FluidStatus(settings.seaLevel, settings.defaultFluid)
	}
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
		if (!state.equals(BlockState.AIR)) chunk.setBlockState(BlockPos.create(x, y, z), state)
		if (state.is('water') && water === null) water = y
		if (!state.equals(BlockState.AIR) && !state.isFluid() && ground === null) ground = y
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
				if (waterHeight === Number.MIN_SAFE_INTEGER) waterHeight = y + 1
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
			if (placed) chunk.setBlockState(BlockPos.create(x, y, z), placed)
		}
		applyFreezeTopLayer(chunk, x, z, biome, input.climate(biome))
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
				if (index >= 0 && index < height) samples.push(`${y}:${density[volume.indexUnchecked(0, index, 0)].toFixed(5)}`)
			}
		}
		const densityText = densityGround === null ? 'none' : String(densityGround)
		const surfaceDepthRaw = randomState.surfaceSystem.getSurfaceDepth(x, z)
		const secondaryNoise = randomState.surfaceSystem.getSurfaceSecondary(x, z)
		const secondary = (secondaryNoise + 1) * 3
		stageText = ` density_ground_y=${densityText} surface_level=${surfaceLevel.toFixed(3)} surface_depth=${Math.floor(surfaceDepthRaw)} surface_depth_raw=${surfaceDepthRaw.toFixed(5)} surface_secondary=${Math.floor(secondary)} surface_secondary_raw=${secondary.toFixed(5)} densities=${samples.join(',')}`
	}
	return `x=${x} z=${z} ground_y=${groundText} water_y=${waterText} surface=${surface} biome_origin=${biome ? 'provided' : 'missing'} ore_placement=unsupported bandlands=${bandlands === 0 ? 'not_invoked' : 'unsupported'} accuracy=unmeasured${stageText}`
}
