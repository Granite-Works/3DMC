/** Runs the existing Deepslate column sampler in this page. Unvalidated. */

import { sampleRecordedColumns, type WorldgenRecords } from "../prototypes/generation/deepslate-probe/browserWorld.ts";
import {
  generateVisibleColumns,
  parseExperimentalTerrain,
  type ExperimentalColumn,
  type ExperimentalRequestColumn,
  type ExperimentalRunUpdate,
} from "./experimentalTerrain";

let recordsRequest: Promise<WorldgenRecords> | null = null;
let cacheSeed: string | null = null;
const sampleCache = new Map<string, ExperimentalColumn>();

export function experimentalCacheSeed(): string | null {
  return cacheSeed;
}

export function clearExperimentalCache(): void {
  cacheSeed = null;
  sampleCache.clear();
}

function cacheKey(seed: string, column: ExperimentalRequestColumn): string {
  return `${seed}\n${column.x}\n${column.z}\n${column.biome}`;
}

function useCache(seed: string) {
  if (cacheSeed !== seed) {
    sampleCache.clear();
    cacheSeed = seed;
  }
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
  seed: string,
  columns: ExperimentalRequestColumn[],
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
  useCache(seed);
  return generateVisibleColumns({
    columns,
    signal,
    cached: (column) => sampleCache.get(cacheKey(seed, column)),
    sample: (batch) => {
      const parsed = parseExperimentalTerrain(sampleRecordedColumns(seed, batch, records));
      for (const column of parsed) {
        const request = batch.find((item) => item.x === column.x && item.z === column.z);
        if (request) sampleCache.set(cacheKey(seed, request), column);
      }
      return parsed;
    },
    onBatch,
  });
}
