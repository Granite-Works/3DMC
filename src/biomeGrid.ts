/** Local biome sample. Contract 0.2. Not a terrain payload and not a validated world. */

import { sampleCubiomesText } from "./cubiomesWasm";
import { experimentalSampleStep } from "./experimentalTerrain";
import { withinHorizontalWorld } from "./worldBounds";

export const GRID_COLUMNS = 24;
export const GRID_ROWS = 16;

export type LibraryVersion = "1.21.11" | "26.3";

export type BiomeCell = {
  x: string;
  z: string;
  registryId: string;
  color: string;
  origin: "predicted";
  accuracy: "approximate";
};

export type BiomeGrid = {
  origin: "predicted";
  accuracy: "approximate";
  elevation: "unsupported";
  water: "unsupported";
  vegetation: "unsupported";
  reason: string;
  versionLabel: LibraryVersion;
  seed: string;
  dimensionId: "overworld" | "nether" | "end";
  step: number;
  cells: BiomeCell[];
};

const signedSeedLimit = 9223372036854775807n;

export function signedSeed(text: string): string | null {
  if (!/^-?\d+$/.test(text)) return null;
  const value = BigInt(text);
  if (value < -signedSeedLimit - 1n || value > signedSeedLimit) return null;
  return value.toString();
}

export function libraryVersion(label: string): LibraryVersion | null {
  if (label === "1.21.11" || label === "26.3") return label;
  return null;
}

export function dimensionId(label: string): BiomeGrid["dimensionId"] | null {
  if (label === "Overworld") return "overworld";
  if (label === "Nether") return "nether";
  if (label === "End") return "end";
  return null;
}

export function sampleStep(zoom: number): number {
  return experimentalSampleStep(zoom);
}

const sampleSteps = new Set([1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048, 4096, 8192]);

export function alignedOrigin(center: number, count: number, step: number): number {
  const raw = center - Math.floor(count / 2) * step;
  return Math.floor(raw / step) * step;
}

export function biomeGridQuery(input: {
  version: LibraryVersion;
  seed: string;
  dimension: BiomeGrid["dimensionId"];
  x: number;
  z: number;
  zoom: number;
}): string {
  const step = sampleStep(input.zoom);
  const params = new URLSearchParams({
    version: input.version,
    seed: input.seed,
    dimension: input.dimension,
    x: String(alignedOrigin(input.x, GRID_COLUMNS, step)),
    z: String(alignedOrigin(input.z, GRID_ROWS, step)),
    columns: String(GRID_COLUMNS),
    rows: String(GRID_ROWS),
    step: String(step),
  });
  return `/api/biome-grid?${params.toString()}`;
}

export function boundedBiomeGridQuery(input: {
  version: LibraryVersion;
  seed: string;
  dimension: BiomeGrid["dimensionId"];
  originX: number;
  originZ: number;
  columns: number;
  rows: number;
  step: number;
}): string {
  const params = new URLSearchParams({
    version: input.version,
    seed: input.seed,
    dimension: input.dimension,
    x: String(input.originX),
    z: String(input.originZ),
    columns: String(input.columns),
    rows: String(input.rows),
    step: String(input.step),
  });
  return `/api/biome-grid?${params.toString()}`;
}

export function biomeGridArguments(params: URLSearchParams): { args: string[] } | { error: string } {
  const version = params.get("version");
  const seed = signedSeed(params.get("seed") ?? "");
  const dimension = params.get("dimension");
  const x = Number(params.get("x"));
  const z = Number(params.get("z"));
  const columns = Number(params.get("columns"));
  const rows = Number(params.get("rows"));
  const step = Number(params.get("step"));
  const versions = new Set(["1.21.11", "26.3"]);
  const dimensions = new Set(["overworld", "nether", "end"]);
  if (!version || !versions.has(version) || !seed || !dimension || !dimensions.has(dimension)) {
    return { error: "The requested profile is unsupported." };
  }
  if (!withinHorizontalWorld(x, z)) {
    return { error: "The requested coordinates are unsupported." };
  }
  if (!Number.isInteger(columns) || !Number.isInteger(rows) || columns < 1 || columns > 32 || rows < 1 || rows > 32 || !sampleSteps.has(step)) {
    return { error: "The requested sample size is unsupported." };
  }
  const args = [version, seed, dimension, String(x), String(z), String(columns), String(rows), String(step)];
  if (params.get("ground") === "1") {
    if (dimension !== "overworld" || columns * rows > 384) {
      return { error: "The ground sample is unsupported for this request." };
    }
    args.push("ground");
  }
  return { args };
}

export function parseBiomeGrid(text: string, request: {
  version: LibraryVersion;
  seed: string;
  dimension: BiomeGrid["dimensionId"];
  step: number;
}): BiomeGrid {
  const lines = text.split(/\r?\n/).map((line) => line.trim()).filter((line) => line.length > 0);
  const status = lines[0] ?? "";
  if (!status.includes("origin=predicted") || !status.includes("accuracy=approximate")) {
    throw new Error("The biome adapter did not return a predicted sample.");
  }
  if (!status.includes("elevation=unsupported") || !status.includes("water=unsupported") || !status.includes("vegetation=unsupported")) {
    throw new Error("The biome adapter mixed unsupported terrain into the sample.");
  }
  const cells: BiomeCell[] = [];
  for (const line of lines.slice(1)) {
    const match = /^x=(-?\d+) z=(-?\d+) biome=([a-z0-9_]+) color=([0-9a-f]{6})$/.exec(line);
    if (!match) continue;
    cells.push({
      x: match[1] ?? "0",
      z: match[2] ?? "0",
      registryId: (match[3] ?? "unknown").replaceAll("_", "-"),
      color: match[4] ?? "000000",
      origin: "predicted",
      accuracy: "approximate",
    });
  }
  if (cells.length === 0) throw new Error("The biome adapter returned no cells.");
  return {
    origin: "predicted",
    accuracy: "approximate",
    elevation: "unsupported",
    water: "unsupported",
    vegetation: "unsupported",
    reason: "Stored-cell biome at Y=64. Elevation, water, and vegetation are unsupported.",
    versionLabel: request.version,
    seed: request.seed,
    dimensionId: request.dimension,
    step: request.step,
    cells,
  };
}

export type GroundGrid = {
  origin: "predicted";
  accuracy: "approximate";
  water: "unsupported";
  vegetation: "unsupported";
  samples: { x: string; z: string; y: string }[];
};

export function groundGridQuery(query: string): string {
  const [path, search = ""] = query.split("?");
  const params = new URLSearchParams(search);
  params.set("ground", "1");
  return `${path}?${params.toString()}`;
}

export function parseGroundGrid(text: string): GroundGrid {
  const lines = text.split(/\r?\n/).map((line) => line.trim()).filter((line) => line.length > 0);
  const status = lines[0] ?? "";
  if (!status.includes("component=ground") || !status.includes("accuracy=approximate")) {
    throw new Error("The ground sample was not returned.");
  }
  if (!status.includes("water=unsupported") || !status.includes("vegetation=unsupported")) {
    throw new Error("The ground sample claimed water or vegetation.");
  }
  const samples = lines.slice(1).flatMap((line) => {
    const match = /^x=(-?\d+) z=(-?\d+) ground_y=(-?\d+)$/.exec(line);
    if (!match) return [];
    return [{ x: match[1] ?? "0", z: match[2] ?? "0", y: match[3] ?? "0" }];
  });
  if (samples.length === 0) throw new Error("The ground sample returned no columns.");
  return {
    origin: "predicted",
    accuracy: "approximate",
    water: "unsupported",
    vegetation: "unsupported",
    samples,
  };
}

export async function loadBiomeGrid(query: string, request: {
  version: LibraryVersion;
  seed: string;
  dimension: BiomeGrid["dimensionId"];
  step: number;
}, signal: AbortSignal): Promise<BiomeGrid> {
  const wasmText = await sampleCubiomesText(query);
  if (wasmText) {
    try {
      return parseBiomeGrid(wasmText, request);
    } catch {
      /* The browser build was unreadable, so the local adapter answers. */
    }
  }
  const response = await fetch(query, { signal });
  const text = await response.text();
  if (!response.ok) {
    let message = "The local biome adapter is not running.";
    try {
      const body = JSON.parse(text) as { message?: string };
      if (typeof body.message === "string" && body.message.length > 0) message = body.message;
    } catch {
      message = "The local biome adapter is not running.";
    }
    throw new Error(message);
  }
  return parseBiomeGrid(text, request);
}

export async function loadGroundGrid(query: string, signal: AbortSignal): Promise<GroundGrid> {
  const groundQuery = groundGridQuery(query);
  const wasmText = await sampleCubiomesText(groundQuery);
  if (wasmText) {
    try {
      return parseGroundGrid(wasmText);
    } catch {
      /* The browser build was unreadable, so the local adapter answers. */
    }
  }
  const response = await fetch(groundQuery, { signal });
  const text = await response.text();
  if (!response.ok) throw new Error("The ground sample is unavailable.");
  return parseGroundGrid(text);
}
