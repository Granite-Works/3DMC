/** Which synthetic earthwork readout is showing. It is not a world site. */
const storageKey = "3dmc.earthwork-view.v1";

/** A missing or malformed record shows the original fixture. */
export function readEarthworkView(storage: Storage): boolean {
  try {
    const raw = storage.getItem(storageKey);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as { showingAfter?: unknown };
    return parsed.showingAfter === true;
  } catch {
    return false;
  }
}

export function writeEarthworkView(storage: Storage, showingAfter: boolean): void {
  storage.setItem(storageKey, JSON.stringify({ showingAfter: showingAfter === true }));
}
