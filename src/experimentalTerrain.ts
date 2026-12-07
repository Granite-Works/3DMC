/** Experimental Java 26.3 columns from the existing Deepslate probe. Unvalidated. */

export const EXPERIMENTAL_TERRAIN_LABEL =
  "Experimental Java 26.3 terrain is sampled in this browser and is unvalidated. Cubiomes biomes and density ground remain where this sample is missing.";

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

export function nearestExperimentalColumns(
  cells: { x: string; z: string; registryId: string }[],
  viewX: number,
  viewZ: number,
  limit = 16,
): ExperimentalRequestColumn[] {
  return [...cells]
    .sort((left, right) => {
      const leftDistance = Math.abs(Number(left.x) - viewX) + Math.abs(Number(left.z) - viewZ);
      const rightDistance = Math.abs(Number(right.x) - viewX) + Math.abs(Number(right.z) - viewZ);
      return leftDistance - rightDistance;
    })
    .slice(0, limit)
    .map((cell) => ({ x: cell.x, z: cell.z, biome: experimentalBiome(cell.registryId) }));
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
