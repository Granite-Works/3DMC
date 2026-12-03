import { describe, expect, it } from "vitest";
import { readTunnelExcavation, writeTunnelExcavation } from "./tunnelExcavation";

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

describe("tunnel excavation storage", () => {
  it("keeps a whole proposed excavation and drops a malformed one", () => {
    const storage = memoryStorage();
    expect(readTunnelExcavation(storage)).toBeNull();
    writeTunnelExcavation(storage, 3);
    expect(readTunnelExcavation(storage)).toBe(3);
    writeTunnelExcavation(storage, null);
    expect(readTunnelExcavation(storage)).toBeNull();
    storage.setItem("3dmc.tunnel-excavation.v1", JSON.stringify({ excavation: -1 }));
    expect(readTunnelExcavation(storage)).toBeNull();
    storage.setItem("3dmc.tunnel-excavation.v1", JSON.stringify({ excavation: 1.5 }));
    expect(readTunnelExcavation(storage)).toBeNull();
    storage.setItem("3dmc.tunnel-excavation.v1", "not json");
    expect(readTunnelExcavation(storage)).toBeNull();
  });
});
