import type { ExperimentalRequestColumn } from "./experimentalTerrain";

export type SampledColumn = {
  x: string;
  z: string;
  groundY: string;
  waterY: string | null;
  surface: string;
};

/** Samples one column at a time and stops when the signal aborts. */
export async function runColumnSamples(input: {
  columns: ExperimentalRequestColumn[];
  signal: AbortSignal;
  sample: (column: ExperimentalRequestColumn) => SampledColumn | undefined;
  onColumn: (column: SampledColumn, batchMs: number) => void;
}): Promise<"done" | "cancelled"> {
  for (const column of input.columns) {
    if (input.signal.aborted) return "cancelled";
    const started = performance.now();
    const sampled = input.sample(column);
    const batchMs = performance.now() - started;
    if (input.signal.aborted) return "cancelled";
    if (sampled) input.onColumn(sampled, batchMs);
    await new Promise((resolve) => {
      setTimeout(resolve, 0);
    });
  }
  return input.signal.aborted ? "cancelled" : "done";
}
