/** Runs the existing Deepslate column sampler in this page. Unvalidated. */

import { sampleRecordedColumns, type WorldgenRecords } from "../prototypes/generation/deepslate-probe/browserWorld.ts";
import {
  generateVisibleColumns,
  parseExperimentalTerrain,
  experimentalScopeKey,
  terrainCacheKey,
  type ExperimentalColumn,
  type ExperimentalRequestColumn,
  type ExperimentalRunUpdate,
} from "./experimentalTerrain";

export type TerrainScope = { version: string; dimension: string; seed: string };

let recordsRequest: Promise<WorldgenRecords> | null = null;
let cacheScope: string | null = null;
const sampleCache = new Map<string, { column: ExperimentalColumn; footprint: number }>();

export function experimentalCacheScope(): string | null {
  return cacheScope;
}

export function clearExperimentalCache(): void {
  cacheScope = null;
  sampleCache.clear();
}

function useCache(scope: TerrainScope) {
  const next = experimentalScopeKey(scope);
  if (cacheScope !== next) {
    sampleCache.clear();
    cacheScope = next;
  }
}

export function cachedTerrain(scope: TerrainScope): { column: ExperimentalColumn; footprint: number }[] {
  useCache(scope);
  return [...sampleCache.values()];
}

async function loadRecords(): Promise<WorldgenRecords> {
  recordsRequest ??= fetch("/api/experimental-terrain-data").then(async (response) => {
    if (!response.ok) throw new Error("The local worldgen data is unavailable.");
    return response.json() as Promise<WorldgenRecords>;
  });
  try {
    return await recordsRequest;
  } catch (error) {
    recordsRequest = null;
    throw error;
  }
}

export async function sampleVisibleTerrain(
  scope: TerrainScope,
  columns: ExperimentalRequestColumn[],
  step: number,
  signal: AbortSignal,
  onBatch: (update: ExperimentalRunUpdate) => void,
): Promise<ExperimentalRunUpdate & { cancelled: boolean }> {
  const records = await loadRecords();
  if (signal.aborted) {
    const empty: ExperimentalRunUpdate & { cancelled: boolean } = {
      ready: [],
      completed: 0,
      total: columns.length,
      sampled: 0,
      reused: 0,
      samplerColumnsPerSecond: 0,
      maxBatchMs: 0,
      lastYieldMs: 0,
      cancelled: true,
    };
    return empty;
  }
  useCache(scope);
  return generateVisibleColumns({
    columns,
    signal,
    cached: (column) => sampleCache.get(terrainCacheKey(scope, column))?.column,
    sample: (batch) => {
      const parsed = parseExperimentalTerrain(sampleRecordedColumns(scope.seed, batch, records));
      for (const column of parsed) {
        const request = batch.find((item) => item.x === column.x && item.z === column.z);
        if (!request) continue;
        const key = terrainCacheKey(scope, request);
        const existing = sampleCache.get(key);
        sampleCache.set(key, { column, footprint: Math.max(existing?.footprint ?? step, step) });
      }
      return parsed;
    },
    onBatch,
  });
}
