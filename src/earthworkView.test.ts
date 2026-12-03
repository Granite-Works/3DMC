import { describe, expect, it } from "vitest";
import { readEarthworkView, writeEarthworkView } from "./earthworkView";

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

describe("earthwork view storage", () => {
  it("keeps the virtual readout and drops a malformed record", () => {
    const storage = memoryStorage();
    expect(readEarthworkView(storage)).toBe(false);
    writeEarthworkView(storage, true);
    expect(readEarthworkView(storage)).toBe(true);
    writeEarthworkView(storage, false);
    expect(readEarthworkView(storage)).toBe(false);
    storage.setItem("3dmc.earthwork-view.v1", JSON.stringify({ showingAfter: "yes" }));
    expect(readEarthworkView(storage)).toBe(false);
    storage.setItem("3dmc.earthwork-view.v1", "not json");
    expect(readEarthworkView(storage)).toBe(false);
  });
});
