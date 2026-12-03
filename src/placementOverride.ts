import { withinVerticalWorld } from "./worldBounds";

/** A saved synthetic elevation. It is not a world site. */
const storageKey = "3dmc.placement-override.v1";

function placementY(value: unknown): number | null {
  return typeof value === "number" && Number.isInteger(value) && withinVerticalWorld(value, "Overworld") ? value : null;
}

/** A missing or malformed record leaves the fixture recommendation. */
export function readPlacementOverride(storage: Storage): number | null {
  try {
    const raw = storage.getItem(storageKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { placementY?: unknown };
    return placementY(parsed.placementY);
  } catch {
    return null;
  }
}

export function writePlacementOverride(storage: Storage, value: number | null): void {
  storage.setItem(storageKey, JSON.stringify({ placementY: placementY(value) }));
}
