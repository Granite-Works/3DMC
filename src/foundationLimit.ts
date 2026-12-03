/** A saved cut-plus-fill limit. It is not a world site. */
const storageKey = "3dmc.foundation-limit.v1";

function wholeLimit(value: unknown): number | null {
  return typeof value === "number" && Number.isInteger(value) && value >= 0 ? value : null;
}

/** A missing or malformed record leaves the recommendation visible. */
export function readFoundationLimit(storage: Storage): number | null {
  try {
    const raw = storage.getItem(storageKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { limit?: unknown };
    return wholeLimit(parsed.limit);
  } catch {
    return null;
  }
}

export function writeFoundationLimit(storage: Storage, limit: number | null): void {
  storage.setItem(storageKey, JSON.stringify({ limit: wholeLimit(limit) }));
}
