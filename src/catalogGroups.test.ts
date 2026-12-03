import { describe, expect, it } from "vitest";
import { readHiddenGroups, writeHiddenGroups } from "./catalogGroups";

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
    key() {
      return null;
    },
    removeItem(key: string) {
      values.delete(key);
    },
    setItem(key: string, value: string) {
      values.set(key, value);
    },
  };
}

describe("catalog group visibility", () => {
  it("stores only known groups", () => {
    const storage = memoryStorage();
    writeHiddenGroups(storage, ["Structures and features", "Biomes"]);
    storage.setItem("3dmc.catalog-groups.v1", JSON.stringify(["Structures and features", "buried-treasure"]));
    expect(readHiddenGroups(storage)).toEqual(["Structures and features"]);
    expect(readHiddenGroups(memoryStorage())).toEqual([]);
  });
});
