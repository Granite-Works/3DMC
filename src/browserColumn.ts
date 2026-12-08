/** Sends visible columns to the terrain worker. Unvalidated. */

import {
  experimentalScopeKey,
  terrainCacheKey,
  type ExperimentalColumn,
  type ExperimentalRequestColumn,
  type ExperimentalRunUpdate,
} from "./experimentalTerrain";
export type TerrainScope = { version: string; dimension: string; seed: string };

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

let worker: Worker | null = null;
let nextJob = 0;

export function resetTerrainWorkerForTests(): void {
  worker?.terminate();
  worker = null;
}

function terrainWorker(): Worker {
  worker ??= new Worker(new URL("./terrainWorker.ts", import.meta.url), { type: "module" });
  return worker;
}

function emptyRun(total: number, cancelled: boolean): ExperimentalRunUpdate & { cancelled: boolean } {
  return {
    ready: [],
    completed: 0,
    total,
    sampled: 0,
    reused: 0,
    samplerColumnsPerSecond: 0,
    maxBatchMs: 0,
    lastYieldMs: 0,
    cancelled,
  };
}

export async function sampleVisibleTerrain(
  scope: TerrainScope,
  columns: ExperimentalRequestColumn[],
  step: number,
  signal: AbortSignal,
  onBatch: (update: ExperimentalRunUpdate) => void,
): Promise<ExperimentalRunUpdate & { cancelled: boolean }> {
  useCache(scope);
  if (signal.aborted) return emptyRun(columns.length, true);
  const pending = columns.filter((column) => !sampleCache.has(terrainCacheKey(scope, column)));
  const reused = columns.length - pending.length;
  const readyColumns = () => columns.flatMap((column) => {
    const hit = sampleCache.get(terrainCacheKey(scope, column))?.column;
    return hit ? [hit] : [];
  });
  let sampled = 0;
  let sampleMs = 0;
  let maxBatchMs = 0;
  let lastYieldMs = 0;
  let lastYield = performance.now();
  const publish = () => {
    const ready = readyColumns();
    const update: ExperimentalRunUpdate = {
      ready,
      completed: ready.length,
      total: columns.length,
      sampled,
      reused,
      samplerColumnsPerSecond: sampleMs > 0 ? Math.round((sampled / sampleMs) * 1000) : 0,
      maxBatchMs,
      lastYieldMs,
    };
    onBatch(update);
    return update;
  };
  let latest = publish();
  if (pending.length === 0) return { ...latest, cancelled: false };
  const job = nextJob + 1;
  nextJob = job;
  const port = terrainWorker();
  return new Promise((resolve, reject) => {
    const finish = (cancelled: boolean) => {
      port.removeEventListener("message", onMessage);
      signal.removeEventListener("abort", onAbort);
      resolve({ ...latest, cancelled });
    };
    const onAbort = () => {
      port.postMessage({ type: "cancel", id: job });
      finish(true);
    };
    const onMessage = (event: MessageEvent) => {
      const data = event.data as {
        type?: string;
        id?: number;
        column?: ExperimentalColumn;
        batchMs?: number;
        message?: string;
      };
      if (!data || data.id !== job) return;
      if (data.type === "column" && data.column) {
        const now = performance.now();
        lastYieldMs = now - lastYield;
        lastYield = now;
        sampleMs += data.batchMs ?? 0;
        maxBatchMs = Math.max(maxBatchMs, data.batchMs ?? 0);
        sampled += 1;
        const request = pending.find((item) => item.x === data.column?.x && item.z === data.column?.z);
        if (request) {
          const key = terrainCacheKey(scope, request);
          const existing = sampleCache.get(key);
          sampleCache.set(key, { column: data.column, footprint: Math.max(existing?.footprint ?? step, step) });
        }
        latest = publish();
        return;
      }
      if (data.type === "done") finish(false);
      else if (data.type === "cancelled") finish(true);
      else if (data.type === "error") {
        port.removeEventListener("message", onMessage);
        signal.removeEventListener("abort", onAbort);
        reject(new Error(data.message ?? "The experimental column was not returned."));
      }
    };
    signal.addEventListener("abort", onAbort);
    port.addEventListener("message", onMessage);
    if (signal.aborted) {
      onAbort();
      return;
    }
    port.postMessage({ type: "run", id: job, seed: scope.seed, version: scope.version, columns: pending });
  });
}
