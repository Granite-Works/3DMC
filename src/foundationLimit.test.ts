import { describe, expect, it } from "vitest";
import { readFoundationLimit, writeFoundationLimit } from "./foundationLimit";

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

describe("foundation limit storage", () => {
  it("keeps a whole limit and drops a malformed one", () => {
    const storage = memoryStorage();
    expect(readFoundationLimit(storage)).toBeNull();
    writeFoundationLimit(storage, 60);
    expect(readFoundationLimit(storage)).toBe(60);
    writeFoundationLimit(storage, null);
    expect(readFoundationLimit(storage)).toBeNull();
    storage.setItem("3dmc.foundation-limit.v1", JSON.stringify({ limit: -1 }));
    expect(readFoundationLimit(storage)).toBeNull();
    storage.setItem("3dmc.foundation-limit.v1", JSON.stringify({ limit: 1.5 }));
    expect(readFoundationLimit(storage)).toBeNull();
    storage.setItem("3dmc.foundation-limit.v1", "not json");
    expect(readFoundationLimit(storage)).toBeNull();
  });
});
