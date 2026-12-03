import { storedNameError } from "./projects";

/** A guest marker on the simulated view. It has no generated world coordinate. */
export type SimulatedMarker = {
  id: string;
  name: string;
  x: number;
  z: number;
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
      return [{ id: marker.id, name: marker.name, x, z, origin: "simulated" as const }];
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

export function viewMarkerSentence(markers: readonly Pick<SimulatedMarker, "name" | "x" | "z">[], x: number, z: number): string {
  const names = markers.filter((marker) => marker.x === x && marker.z === z).map((marker) => marker.name);
  return names.length === 0 ? "View is not at a saved marker." : `View is at ${names.join(", ")}. Simulated.`;
}
