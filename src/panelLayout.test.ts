import { describe, expect, it } from "vitest";
import { readPanelLayout, writePanelLayout } from "./panelLayout";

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

describe("panel layout storage", () => {
  it("keeps a collapsed sidebar and search and drops a malformed record", () => {
    const storage = memoryStorage();
    expect(readPanelLayout(storage)).toEqual({ toolsClosed: false, searchClosed: false });
    writePanelLayout(storage, { toolsClosed: true, searchClosed: true });
    expect(readPanelLayout(storage)).toEqual({ toolsClosed: true, searchClosed: true });
    storage.setItem("3dmc.panels.v1", JSON.stringify({ toolsClosed: "yes", searchClosed: 1 }));
    expect(readPanelLayout(storage)).toEqual({ toolsClosed: false, searchClosed: false });
    storage.setItem("3dmc.panels.v1", "not json");
    expect(readPanelLayout(storage).toolsClosed).toBe(false);
  });
});
