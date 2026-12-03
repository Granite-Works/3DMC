import { describe, expect, it } from "vitest";
import { readPlacementOverride, writePlacementOverride } from "./placementOverride";

function memoryStorage(): Storage {
  const values = new Map<string, string>();
  return {
    get length() {
      return values.size;
    },
    clear: () => values.clear(),
    getItem: (key) => values.get(key) ?? null,
    key: (index) => [...values.keys()][index] ?? null,
    removeItem: (key) => values.delete(key),
    setItem: (key, value) => values.set(key, value),
  };
}

describe("placement override storage", () => {
  it("keeps an Overworld elevation and drops a malformed one", () => {
    const storage = memoryStorage();
    expect(readPlacementOverride(storage)).toBeNull();
    writePlacementOverride(storage, 70);
    expect(readPlacementOverride(storage)).toBe(70);
    writePlacementOverride(storage, null);
    expect(readPlacementOverride(storage)).toBeNull();
    storage.setItem("3dmc.placement-override.v1", JSON.stringify({ placementY: 400 }));
    expect(readPlacementOverride(storage)).toBeNull();
    storage.setItem("3dmc.placement-override.v1", JSON.stringify({ placementY: 1.5 }));
    expect(readPlacementOverride(storage)).toBeNull();
    storage.setItem("3dmc.placement-override.v1", "not json");
    expect(readPlacementOverride(storage)).toBeNull();
  });
});
