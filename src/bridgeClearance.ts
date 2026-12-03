/** A proposed bridge clearance. It is not a measured clearance. */
const storageKey = "3dmc.bridge-clearance.v1";

function wholeClearance(value: unknown): number | null {
  return typeof value === "number" && Number.isInteger(value) && value >= 0 ? value : null;
}

/** A missing or malformed record leaves clearance unknown. */
export function readBridgeClearance(storage: Storage): number | null {
  try {
    const raw = storage.getItem(storageKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { clearance?: unknown };
    return wholeClearance(parsed.clearance);
  } catch {
    return null;
  }
}

export function writeBridgeClearance(storage: Storage, clearance: number | null): void {
  storage.setItem(storageKey, JSON.stringify({ clearance: wholeClearance(clearance) }));
}
