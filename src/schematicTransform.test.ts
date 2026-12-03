import { describe, expect, it } from "vitest";
import { defaultSchematicTransform, readSchematicTransform, readSchematicTransformRecord, writeSchematicTransform } from "./schematicTransform";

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

describe("hand-written transform storage", () => {
  it("restores a valid transform and drops a malformed one", () => {
    const storage = memoryStorage();
    const saved = { turns: 1, placement: { x: 16, y: 5, z: -1 }, countUnknownAir: true, mirrored: true };
    writeSchematicTransform(storage, saved);
    expect(readSchematicTransform(storage)).toEqual(saved);
    storage.setItem("3dmc.schematic-transform.v1", "{\"turns\":1,\"placement\":{\"x\":16,\"y\":5,\"z\":-1},\"countUnknownAir\":true}");
    expect(readSchematicTransform(storage).mirrored).toBe(false);
    storage.setItem("3dmc.schematic-transform.v1", "{\"turns\":4}");
    expect(readSchematicTransformRecord(storage)).toEqual({ transform: defaultSchematicTransform(), discarded: true });
    storage.setItem("3dmc.schematic-transform.v1", "not json");
    expect(readSchematicTransform(storage)).toEqual(defaultSchematicTransform());
    expect(readSchematicTransformRecord(storage).discarded).toBe(true);
    storage.removeItem("3dmc.schematic-transform.v1");
    expect(readSchematicTransformRecord(storage).discarded).toBe(false);
  });
});
