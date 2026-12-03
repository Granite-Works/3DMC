import { describe, expect, it } from "vitest";
import { defaultLayers, readLayers, writeLayers } from "./layers";

function memoryStorage(): Storage {
  const values = new Map<string, string>();
  return {
    get length() {
      return values.size;
    },
    clear() {
      values.clear();
    },
    getItem(key: string) {
      return values.get(key) ?? null;
    },
    key(index: number) {
      return [...values.keys()][index] ?? null;
    },
    removeItem(key: string) {
      values.delete(key);
    },
    setItem(key: string, value: string) {
      values.set(key, value);
    },
  };
}

describe("interface layers", () => {
  it("keeps visibility and the allowed opacity steps", () => {
    const storage = memoryStorage();
    expect(readLayers(storage)).toEqual(defaultLayers());
    writeLayers(storage, { coordinates: false, markers: false, opacity: 50 });
    expect(readLayers(storage)).toEqual({ coordinates: false, markers: false, opacity: 50 });
    storage.setItem("3dmc.layers.v1", JSON.stringify({ coordinates: true, markers: true, opacity: 40 }));
    expect(readLayers(storage).opacity).toBe(100);
  });
});
