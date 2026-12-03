import { describe, expect, it } from "vitest";
import { readPlanningFixture, writePlanningFixture } from "./planningFixture";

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

describe("planning fixture storage", () => {
  it("keeps the search mode, clearance label, and covered cells", () => {
    const storage = memoryStorage();
    const start = readPlanningFixture(storage);
    expect(start.searchMode).toBe("fixed");
    expect(start.evidence).toBe("unknown");
    expect(start.cells[1][1]).toBe(false);
    const covered = start.cells.map((row) => row.map(() => true));
    writePlanningFixture(storage, { searchMode: "viewport", evidence: "match", cells: covered });
    const saved = readPlanningFixture(storage);
    expect(saved.searchMode).toBe("viewport");
    expect(saved.evidence).toBe("match");
    expect(saved.cells.every((row) => row.every(Boolean))).toBe(true);
    storage.setItem("3dmc.planning-fixture.v1", JSON.stringify({ searchMode: "elsewhere", evidence: "miss", cells: [true] }));
    const dropped = readPlanningFixture(storage);
    expect(dropped.searchMode).toBe("fixed");
    expect(dropped.evidence).toBe("unknown");
    expect(dropped.cells[1][1]).toBe(false);
    storage.setItem("3dmc.planning-fixture.v1", "not json");
    expect(readPlanningFixture(storage).searchMode).toBe("fixed");
  });
});
