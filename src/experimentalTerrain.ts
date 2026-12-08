/** Experimental Java 26.3 columns from the existing Deepslate probe. Unvalidated. */

export const EXPERIMENTAL_TERRAIN_LABEL =
  "Experimental Java 26.3 terrain is sampled in this browser for the visible map and is unvalidated. Distances and elevations use Minecraft blocks. Cubiomes biomes and density ground remain where this sample is missing.";

/** Blocks across the lower edge of the viewport, from the regional view to the close view. */
export const MACRO_VIEW_BLOCKS = 58_000;
export const CLOSE_VIEW_BLOCKS = 16;
export const ZOOM_STEP_COUNT = 24;
export const SAMPLE_CELL_LIMIT = 384;
export const SAMPLE_AXIS_LIMIT = 32;
/** At this span and wider, the camera stays top-down. Closer spans tilt toward isometric. */
export const RELIEF_SPAN = 256;

export const EXPERIMENTAL_ZOOM_LADDER = Array.from({ length: ZOOM_STEP_COUNT }, (_, index) => index + 1);

export function clampZoom(zoom: number): number {
  if (!Number.isInteger(zoom) || zoom < 1) return 1;
  return zoom > ZOOM_STEP_COUNT ? ZOOM_STEP_COUNT : zoom;
}

export function viewportSpan(zoom: number): number {
  const index = clampZoom(zoom) - 1;
  if (index === 0) return MACRO_VIEW_BLOCKS;
  if (index === ZOOM_STEP_COUNT - 1) return CLOSE_VIEW_BLOCKS;
  const t = index / (ZOOM_STEP_COUNT - 1);
  const span = Math.exp(Math.log(MACRO_VIEW_BLOCKS) + (Math.log(CLOSE_VIEW_BLOCKS) - Math.log(MACRO_VIEW_BLOCKS)) * t);
  return Math.round(span);
}

export function stepForCoverage(widthBlocks: number, heightBlocks: number, cellLimit = SAMPLE_CELL_LIMIT): number {
  const width = Math.max(widthBlocks, 1);
  const height = Math.max(heightBlocks, 1);
  let step = 1;
  while (step <= 8192) {
    const columns = Math.ceil(width / step);
    const rows = Math.ceil(height / step);
    if (columns <= SAMPLE_AXIS_LIMIT && rows <= SAMPLE_AXIS_LIMIT && columns * rows <= cellLimit) return step;
    if (step === 8192) return step;
    step *= 2;
  }
  return 8192;
}

export function experimentalSampleStep(zoom: number, aspect = 1.6): number {
  const span = viewportSpan(zoom);
  const safeAspect = Math.min(4, Math.max(0.25, aspect || 1));
  return stepForCoverage(span, span / safeAspect);
}

/** Radians above the horizontal. Pi/2 looks straight down. */
export function cameraPitch(span: number): number {
  const topDown = Math.PI / 2;
  const isometric = (35 * Math.PI) / 180;
  if (span >= RELIEF_SPAN) return topDown;
  if (span <= CLOSE_VIEW_BLOCKS) return isometric;
  const t = (RELIEF_SPAN - span) / (RELIEF_SPAN - CLOSE_VIEW_BLOCKS);
  const smooth = t * t * (3 - 2 * t);
  return topDown + (isometric - topDown) * smooth;
}

export function showsRelief(zoom: number): boolean {
  return viewportSpan(zoom) < RELIEF_SPAN;
}

export function zoomStatusLabel(zoom: number): string {
  const span = viewportSpan(zoom);
  const body = span.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${body} blocks across`;
}

export function orbitAim(yaw: number, pitch: number, deltaX: number, deltaY: number): { yaw: number; pitch: number } {
  return {
    yaw: yaw - deltaX * 0.005,
    pitch: Math.min(Math.PI / 2, Math.max((35 * Math.PI) / 180, pitch - deltaY * 0.003)),
  };
}

export function experimentalScopeKey(scope: { version: string; dimension: string; seed: string }): string {
  return `${scope.version}\n${scope.dimension}\n${scope.seed}`;
}

export function terrainCacheKey(
  scope: { version: string; dimension: string; seed: string },
  column: { x: string; z: string; biome: string },
): string {
  return `${experimentalScopeKey(scope)}\n${column.x}\n${column.z}\n${column.biome}`;
}

/** One sampler slice. The visible map is not generated in a single call. */
export const EXPERIMENTAL_BATCH_SIZE = 8;

export type ExperimentalRequestColumn = {
  x: string;
  z: string;
  biome: string;
};

export type ExperimentalColumn = {
  x: string;
  z: string;
  groundY: string;
  waterY: string | null;
  surface: string;
};

const hiddenSurface = /ore|debris|chest|treasure/i;

export function experimentalBiome(registryId: string): string {
  if (registryId === "unknown") return "none";
  return `minecraft:${registryId.replaceAll("-", "_")}`;
}

export function visibleExperimentalColumns(
  cells: { x: string; z: string; registryId: string }[],
  viewX: number,
  viewZ: number,
): ExperimentalRequestColumn[] {
  return [...cells]
    .sort((left, right) => {
      const leftDistance = Math.abs(Number(left.x) - viewX) + Math.abs(Number(left.z) - viewZ);
      const rightDistance = Math.abs(Number(right.x) - viewX) + Math.abs(Number(right.z) - viewZ);
      if (leftDistance !== rightDistance) return leftDistance - rightDistance;
      const xDifference = Number(left.x) - Number(right.x);
      if (xDifference !== 0) return xDifference;
      return Number(left.z) - Number(right.z);
    })
    .map((cell) => ({ x: cell.x, z: cell.z, biome: experimentalBiome(cell.registryId) }));
}

export type ExperimentalRunUpdate = {
  ready: ExperimentalColumn[];
  completed: number;
  total: number;
  sampled: number;
  reused: number;
  samplerColumnsPerSecond: number;
  maxBatchMs: number;
  lastYieldMs: number;
};

export function experimentalProgressLabel(update: ExperimentalRunUpdate): string {
  const rate = update.sampled > 0
    ? ` Sampler ${update.samplerColumnsPerSecond} columns per second. Longest batch ${Math.round(update.maxBatchMs)} ms.${update.lastYieldMs > 0 ? ` Last yield ${Math.round(update.lastYieldMs)} ms.` : ""}`
    : "";
  return `Experimental visible columns ${update.completed} of ${update.total}.${rate} Unvalidated.`;
}

export function yieldToFrame(): Promise<void> {
  return new Promise((resolve) => {
    if (typeof requestAnimationFrame === "function") requestAnimationFrame(() => resolve());
    else setTimeout(resolve, 0);
  });
}

export async function generateVisibleColumns(input: {
  columns: ExperimentalRequestColumn[];
  signal: AbortSignal;
  batchSize?: number;
  cached: (column: ExperimentalRequestColumn) => ExperimentalColumn | undefined;
  sample: (batch: ExperimentalRequestColumn[]) => ExperimentalColumn[];
  yieldFrame?: () => Promise<void>;
  onBatch: (update: ExperimentalRunUpdate) => void;
}): Promise<ExperimentalRunUpdate & { cancelled: boolean }> {
  const batchSize = input.batchSize ?? EXPERIMENTAL_BATCH_SIZE;
  const yieldFrame = input.yieldFrame ?? yieldToFrame;
  const pending = input.columns.filter((column) => !input.cached(column));
  const reused = input.columns.length - pending.length;
  let sampled = 0;
  let sampleMs = 0;
  let maxBatchMs = 0;
  let lastYieldMs = 0;
  const readyColumns = () => input.columns.flatMap((column) => {
    const hit = input.cached(column);
    return hit ? [hit] : [];
  });
  const publish = () => {
    const ready = readyColumns();
    const update: ExperimentalRunUpdate = {
      ready,
      completed: ready.length,
      total: input.columns.length,
      sampled,
      reused,
      samplerColumnsPerSecond: sampleMs > 0 ? Math.round((sampled / sampleMs) * 1000) : 0,
      maxBatchMs,
      lastYieldMs,
    };
    input.onBatch(update);
    return update;
  };
  let latest = publish();
  for (let index = 0; index < pending.length; index += batchSize) {
    if (input.signal.aborted) return { ...latest, cancelled: true };
    const batch = pending.slice(index, index + batchSize);
    const started = performance.now();
    input.sample(batch);
    const batchMs = performance.now() - started;
    sampleMs += batchMs;
    maxBatchMs = Math.max(maxBatchMs, batchMs);
    sampled += batch.length;
    latest = publish();
    if (input.signal.aborted) return { ...latest, cancelled: true };
    if (index + batchSize < pending.length) {
      const yieldStarted = performance.now();
      await yieldFrame();
      lastYieldMs = performance.now() - yieldStarted;
    }
  }
  return { ...latest, cancelled: input.signal.aborted };
}

export function publicSurface(surface: string): string {
  return hiddenSurface.test(surface) ? "unsupported" : surface;
}

export function parseExperimentalTerrain(text: string): ExperimentalColumn[] {
  const columns: ExperimentalColumn[] = [];
  for (const line of text.split(/\r?\n/)) {
    if (!line.startsWith("x=")) continue;
    const parts = Object.fromEntries(line.split(" ").filter((item) => item.includes("=")).map((item) => {
      const index = item.indexOf("=");
      return [item.slice(0, index), item.slice(index + 1)];
    }));
    if (parts.accuracy !== "unmeasured" || parts.ground_y === undefined || parts.x === undefined || parts.z === undefined) {
      throw new Error("The experimental column was not returned.");
    }
    if (parts.ground_y === "none") continue;
    columns.push({
      x: parts.x,
      z: parts.z,
      groundY: parts.ground_y,
      waterY: parts.water_y && parts.water_y !== "none" ? parts.water_y : null,
      surface: publicSurface(parts.surface ?? "unsupported"),
    });
  }
  if (columns.length === 0) throw new Error("The experimental column was not returned.");
  return columns;
}

export function overlayExperimental<T extends { x: string; z: string; groundY: string | null }>(
  cells: T[],
  columns: ExperimentalColumn[] | null,
): Array<T & { displayGroundY: string | null; waterY: string | null; surface: string | null; experimental: boolean }> {
  const byColumn = new Map((columns ?? []).map((column) => [`${column.x}:${column.z}`, column]));
  return cells.map((cell) => {
    const column = byColumn.get(`${cell.x}:${cell.z}`);
    if (!column) {
      return { ...cell, displayGroundY: cell.groundY, waterY: null, surface: null, experimental: false };
    }
    return {
      ...cell,
      displayGroundY: column.groundY,
      waterY: column.waterY,
      surface: column.surface,
      experimental: true,
    };
  });
}
