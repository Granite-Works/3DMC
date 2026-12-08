import { sampleRecordedColumns, type WorldgenRecords } from "../prototypes/generation/deepslate-probe/browserWorld.ts";
import { parseExperimentalTerrain, type ExperimentalRequestColumn } from "./experimentalTerrain";
import { runColumnSamples } from "./terrainSession";
import { loadWorldgenRecords } from "./worldgenPaths";

type WorkerScope = {
  onmessage: ((event: MessageEvent) => void) | null;
  postMessage(message: unknown): void;
};

const recordsByVersion = new Map<string, Promise<WorldgenRecords>>();
let active: AbortController | null = null;

function loadRecords(version: string): Promise<WorldgenRecords> {
  const existing = recordsByVersion.get(version);
  if (existing) return existing;
  const pending = loadWorldgenRecords(version).catch((error: unknown) => {
    recordsByVersion.delete(version);
    throw error;
  });
  recordsByVersion.set(version, pending);
  return pending;
}

export function bindTerrainWorker(scope: WorkerScope) {
  scope.onmessage = (event: MessageEvent) => {
    const data = event.data as {
      type?: string;
      id?: number;
      seed?: string;
      version?: string;
      columns?: ExperimentalRequestColumn[];
    };
    if (data.type === "cancel") {
      active?.abort();
      return;
    }
    if (data.type !== "run" || data.id === undefined || !data.seed || !data.columns) return;
    active?.abort();
    const controller = new AbortController();
    active = controller;
    const id = data.id;
    const seed = data.seed;
    const columns = data.columns;
    const version = data.version === "1.21.11" ? "1.21.11" : "26.3";
    void loadRecords(version)
      .then((records) => runColumnSamples({
        columns,
        signal: controller.signal,
        sample: (column) => {
          const text = sampleRecordedColumns(seed, [column], records);
          return parseExperimentalTerrain(text)[0];
        },
        onColumn: (column, batchMs) => {
          scope.postMessage({ type: "column", id, column, batchMs });
        },
      }))
      .then((status) => {
        if (active !== controller) return;
        scope.postMessage({ type: status, id });
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) {
          scope.postMessage({ type: "cancelled", id });
          return;
        }
        scope.postMessage({
          type: "error",
          id,
          message: error instanceof Error ? error.message : "The experimental column was not returned.",
        });
      });
  };
}

if (typeof document === "undefined") {
  bindTerrainWorker(self as unknown as WorkerScope);
}
