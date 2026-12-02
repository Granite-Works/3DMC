/** Combines generation components without treating one sample as the whole column. */

export type ComponentAccuracy = "exact" | "approximate" | "unsupported";

export type TerrainComponent<T> = {
  id: "biome" | "ground" | "water" | "vegetation";
  origin: "predicted";
  accuracy: ComponentAccuracy;
  reason: string;
  values: T[] | null;
};

export type GroundSample = {
  x: string;
  z: string;
  y: string;
};

export function unsupportedComponent(
  id: "water" | "vegetation",
  reason: string,
): TerrainComponent<never> {
  return { id, origin: "predicted", accuracy: "unsupported", reason, values: null };
}

export function groundComponent(samples: GroundSample[] | null): TerrainComponent<GroundSample> {
  if (samples === null) {
    return {
      id: "ground",
      origin: "predicted",
      accuracy: "unsupported",
      reason: "No density sample is available for this dimension.",
      values: null,
    };
  }
  return {
    id: "ground",
    origin: "predicted",
    accuracy: "approximate",
    reason: "Density air Y compared with non-water, non-vegetation ground. Not a water surface or a canopy.",
    values: samples,
  };
}

export function attachGround<T extends { x: string; z: string }>(
  cells: T[],
  ground: TerrainComponent<GroundSample>,
): Array<T & { groundY: string | null }> {
  if (ground.accuracy !== "approximate" || ground.values === null) {
    return cells.map((cell) => ({ ...cell, groundY: null }));
  }
  const byColumn = new Map(ground.values.map((sample) => [`${sample.x}:${sample.z}`, sample.y]));
  return cells.map((cell) => ({ ...cell, groundY: byColumn.get(`${cell.x}:${cell.z}`) ?? null }));
}
