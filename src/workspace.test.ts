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
    expect(stored.edition).toBe("Java");
    expect(stored.versionLabel).toBe("1.21.11");
    writeWorkspace(storage, { ...stored, edition: "Bedrock", versionLabel: "26.3" });
    expect(readWorkspace(storage)).toMatchObject({ edition: "Bedrock", versionLabel: "26.3" });
    storage.setItem("3dmc.workspace.v1", JSON.stringify({ seed: "1", edition: "Pocket", versionLabel: "1.20" }));
    expect(readWorkspace(storage)).toMatchObject({ edition: "Java", versionLabel: "1.21.11", seed: "1" });
    storage.setItem("3dmc.workspace.v1", JSON.stringify({ seed: "1", viewX: 40_000_000, viewZ: -40_000_000 }));
    expect(readWorkspace(storage)).toMatchObject({ viewX: 30_000_000, viewZ: -30_000_000 });
    storage.setItem("3dmc.workspace.v1", JSON.stringify({ seed: "12.5", viewX: 12, viewZ: -4, zoom: 2, edition: "Java", versionLabel: "1.21.11" }));
    expect(readWorkspace(storage)).toMatchObject({ seed: "847291630", viewX: 12, viewZ: -4, zoom: 2, edition: "Java", versionLabel: "1.21.11" });
  });
});
