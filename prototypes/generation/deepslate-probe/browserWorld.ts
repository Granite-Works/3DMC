/**
 * Browser entry for the existing Java 26.3 column sampler.
 * The records are supplied by the caller. This file does not read the disk.
 */

import { Identifier } from '../vendor/deepslate/src/core/index.js'
import { HolderSet } from '../vendor/deepslate/src/core/HolderSet.js'
import { NoiseGeneratorSettings } from '../vendor/deepslate/src/worldgen/NoiseGeneratorSettings.js'
import { RandomState } from '../vendor/deepslate/src/worldgen/RandomState.js'
import { WorldgenRegistries } from '../vendor/deepslate/src/worldgen/WorldgenRegistries.js'
import { evaluateColumn, type ColumnClimate } from './evaluateColumn.js'

export type WorldgenRecords = Record<string, unknown>

type PreparedWorld = {
	settings: NoiseGeneratorSettings
	climate: (biome: string) => ColumnClimate | null
}

let prepared: PreparedWorld | null = null
let preparedRecords: WorldgenRecords | null = null
const states = new Map<string, RandomState>()

function registerFolder<T>(registry: { register: (id: Identifier, value: () => T) => unknown; parse: (value: unknown) => T }, prefix: string, records: WorldgenRecords) {
	for (const [path, value] of Object.entries(records)) {
		if (!path.startsWith(prefix) || !path.endsWith('.json')) continue
		const id = Identifier.parse(`minecraft:${path.slice(prefix.length).replace(/\.json$/, '')}`)
		registry.register(id, () => {
			try {
				return registry.parse(value)
			} catch (error) {
				const message = error instanceof Error ? error.message : String(error)
				throw new Error(`${id.toString()} ${message}`)
			}
		})
	}
}

export function prepareWorldgen(records: WorldgenRecords): PreparedWorld {
	if (prepared && preparedRecords === records) return prepared
	if (prepared) throw new Error("The worldgen tables are already loaded.")
	registerFolder(WorldgenRegistries.NOISE, 'worldgen/noise/', records)
	registerFolder(WorldgenRegistries.DENSITY_FUNCTION, 'worldgen/density_function/', records)
	registerFolder(WorldgenRegistries.MATERIAL_CONDITION, 'worldgen/material_condition/', records)
	registerFolder(WorldgenRegistries.MATERIAL_RULE, 'worldgen/material_rule/', records)
	const biomeRegistry = WorldgenRegistries.BIOME
	for (const path of Object.keys(records)) {
		if (!path.startsWith('worldgen/biome/') || !path.endsWith('.json')) continue
		biomeRegistry.register(Identifier.parse(`minecraft:${path.slice('worldgen/biome/'.length).replace(/\.json$/, '')}`), {})
	}
	for (const [path, value] of Object.entries(records)) {
		if (!path.startsWith('tags/worldgen/biome/') || !path.endsWith('.json')) continue
		const id = Identifier.parse(`minecraft:${path.slice('tags/worldgen/biome/'.length).replace(/\.json$/, '')}`)
		biomeRegistry.getTagRegistry().register(id, HolderSet.fromJson(biomeRegistry, value, id))
	}
	const settings = NoiseGeneratorSettings.fromJson(records['worldgen/noise_settings/overworld.json'])
	preparedRecords = records
	prepared = {
		settings,
		climate(biome: string) {
			const body = records[`worldgen/biome/${biome.replace(/^minecraft:/, '')}.json`] as { temperature?: unknown; has_precipitation?: unknown } | undefined
			if (!body || typeof body.temperature !== 'number') return null
			return { temperature: body.temperature, precipitation: body.has_precipitation !== false }
		},
	}
	return prepared
}

export function sampleRecordedColumns(
	seed: string,
	columns: { x: string; z: string; biome: string }[],
	records: WorldgenRecords,
): string {
	const world = prepareWorldgen(records)
	let state = states.get(seed)
	if (!state) {
		state = new RandomState(world.settings, BigInt(seed))
		states.set(seed, state)
	}
	return columns.map((column) => evaluateColumn({
		x: Number(column.x),
		z: Number(column.z),
		biome: column.biome === 'none' ? undefined : column.biome,
		settings: world.settings,
		randomState: state,
		climate: world.climate,
		stage: false,
	})).join('\n')
}
