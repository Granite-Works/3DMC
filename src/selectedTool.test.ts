import { describe, expect, it } from "vitest";
import { readSelectedTool, writeSelectedTool } from "./selectedTool";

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

describe("selected tool storage", () => {
  it("keeps a known tool and drops an unknown one", () => {
    const storage = memoryStorage();
    expect(readSelectedTool(storage)).toBe("explore");
    writeSelectedTool(storage, "foundation");
    expect(readSelectedTool(storage)).toBe("foundation");
    storage.setItem("3dmc.tool.v1", JSON.stringify({ tool: "elsewhere" }));
    expect(readSelectedTool(storage)).toBe("explore");
    storage.setItem("3dmc.tool.v1", "not json");
    expect(readSelectedTool(storage)).toBe("explore");
  });
});
