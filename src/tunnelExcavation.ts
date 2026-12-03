/** A proposed tunnel excavation. It is not a measured excavation. */
const storageKey = "3dmc.tunnel-excavation.v1";

function wholeExcavation(value: unknown): number | null {
  return typeof value === "number" && Number.isInteger(value) && value >= 0 ? value : null;
}

/** A missing or malformed record leaves excavation unknown. */
export function readTunnelExcavation(storage: Storage): number | null {
  try {
    const raw = storage.getItem(storageKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { excavation?: unknown };
    return wholeExcavation(parsed.excavation);
  } catch {
    return null;
  }
}

export function writeTunnelExcavation(storage: Storage, excavation: number | null): void {
  storage.setItem(storageKey, JSON.stringify({ excavation: wholeExcavation(excavation) }));
}
