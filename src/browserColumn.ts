/** Runs the existing Deepslate column sampler in this page. Unvalidated. */

import { sampleRecordedColumns, type WorldgenRecords } from "../prototypes/generation/deepslate-probe/browserWorld.ts";
import { parseExperimentalTerrain, type ExperimentalColumn, type ExperimentalRequestColumn } from "./experimentalTerrain";

let recordsRequest: Promise<WorldgenRecords> | null = null;

export async function sampleBrowserColumns(
  seed: string,
  columns: ExperimentalRequestColumn[],
  signal: AbortSignal,
): Promise<ExperimentalColumn[]> {
  recordsRequest ??= fetch("/api/experimental-terrain-data", { signal }).then(async (response) => {
    if (!response.ok) throw new Error("The local worldgen data is unavailable.");
    return response.json() as Promise<WorldgenRecords>;
  });
  try {
    const records = await recordsRequest;
    return parseExperimentalTerrain(sampleRecordedColumns(seed, columns, records));
  } catch (error) {
    recordsRequest = null;
    throw error;
  }
}
