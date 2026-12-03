import { describe, expect, it } from "vitest";
import { readBridgeClearance, writeBridgeClearance } from "./bridgeClearance";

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

describe("bridge clearance storage", () => {
  it("keeps a whole proposed clearance and drops a malformed one", () => {
    const storage = memoryStorage();
    expect(readBridgeClearance(storage)).toBeNull();
    writeBridgeClearance(storage, 4);
    expect(readBridgeClearance(storage)).toBe(4);
    writeBridgeClearance(storage, null);
    expect(readBridgeClearance(storage)).toBeNull();
    storage.setItem("3dmc.bridge-clearance.v1", JSON.stringify({ clearance: -1 }));
    expect(readBridgeClearance(storage)).toBeNull();
    storage.setItem("3dmc.bridge-clearance.v1", JSON.stringify({ clearance: 1.5 }));
    expect(readBridgeClearance(storage)).toBeNull();
    storage.setItem("3dmc.bridge-clearance.v1", "not json");
    expect(readBridgeClearance(storage)).toBeNull();
  });
});
