import type { Dimension } from "./catalog";
import { storedNameError } from "./projects";

/** A guest marker on the simulated view. It has no generated world coordinate. */
export type SimulatedMarker = {
  id: string;
  name: string;
  x: number;
  z: number;
  dimension?: Dimension;
  origin: "simulated";
};

const storageKey = "3dmc.markers.v1";

export function readMarkers(storage: Storage): SimulatedMarker[] {
  try {
    const raw = storage.getItem(storageKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.flatMap((item) => {
      if (!item || typeof item !== "object") return [];
      const marker = item as Partial<SimulatedMarker>;
      if (typeof marker.id !== "string" || typeof marker.name !== "string" || storedNameError(marker.name)) return [];
      if (marker.origin !== "simulated") return [];
      const x = marker.x;
      const z = marker.z;
      if (typeof x !== "number" || typeof z !== "number" || !Number.isInteger(x) || !Number.isInteger(z)) return [];
      const dimension = marker.dimension === "Overworld" || marker.dimension === "Nether" || marker.dimension === "End"
        ? marker.dimension
        : undefined;
      return [{ id: marker.id, name: marker.name, x, z, ...(dimension ? { dimension } : {}), origin: "simulated" as const }];
    });
  } catch {
    return [];
  }
}

export function writeMarkers(storage: Storage, markers: readonly SimulatedMarker[]): void {
  storage.setItem(storageKey, JSON.stringify(markers));
}

/** Replaces the name of one marker. The stored coordinates stay. An unknown id is unchanged. */
export function replaceMarker(markers: readonly SimulatedMarker[], next: SimulatedMarker): SimulatedMarker[] {
  if (!markers.some((marker) => marker.id === next.id)) return [...markers];
  return markers.map((marker) => (marker.id === next.id ? { ...marker, name: next.name } : marker));
}

/** A saved marker keeps its coordinates when the dimension changes. A missing dimension is not a difference. */
export function markerDimensionNote(saved: Dimension | undefined, current: Dimension): string | null {
  if (!saved || saved === current) return null;
  return "This marker was saved for a different dimension. The coordinates were not moved.";
}

/** Name, coordinates, and dimension. Terrain is not included. */
export function markerMetadata(marker: SimulatedMarker): string {
  const record: { name: string; x: number; z: number; origin: "simulated"; dimension?: Dimension } = {
    name: marker.name,
    x: marker.x,
    z: marker.z,
    origin: "simulated",
  };
  if (marker.dimension) record.dimension = marker.dimension;
  return JSON.stringify(record);
}

export function viewMarkerSentence(markers: readonly Pick<SimulatedMarker, "name" | "x" | "z">[], x: number, z: number): string {
  const names = markers.filter((marker) => marker.x === x && marker.z === z).map((marker) => marker.name);
  return names.length === 0 ? "View is not at a saved marker." : `View is at ${names.join(", ")}. Simulated.`;
}
