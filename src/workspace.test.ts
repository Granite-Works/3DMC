import { describe, expect, it } from "vitest";
import { emptyWorkspace, readWorkspace, writeWorkspace } from "./workspace";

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

describe("local workspace", () => {
  it("keeps the seed as text and ignores a stored number", () => {
    const storage = memoryStorage();
    expect(readWorkspace(storage)).toEqual(emptyWorkspace());
    storage.setItem("3dmc.workspace.v1", JSON.stringify({ seed: 847291630, themeId: "worldcraft-v2" }));
    expect(readWorkspace(storage)).toEqual(emptyWorkspace());
    writeWorkspace(storage, {
      ...emptyWorkspace(),
      seed: "7483274039274618531",
      themeId: "worldcraft-v2",
      dimension: "Nether",
      viewX: -16,
      viewZ: 32,
      zoom: 4,
    });
    const stored = readWorkspace(storage);
    expect(stored.seed).toBe("7483274039274618531");
    expect(typeof stored.seed).toBe("string");
    expect(stored.themeId).toBe("worldcraft-v2");
    expect(stored.dimension).toBe("Nether");
    expect(stored).toMatchObject({ viewX: -16, viewZ: 32, zoom: 4 });
  });
});
