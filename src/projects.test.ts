import { describe, expect, it } from "vitest";
import { deleteProject, projectError, readProjects, saveProject } from "./projects";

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

describe("local projects", () => {
  it("rejects a seed that is not a decimal string", () => {
    expect(projectError({ name: "Camp", seed: "12.5" })).toBe("A project seed is a decimal string.");
  });

  it("keeps simulated metadata and drops a numeric seed", () => {
    const storage = memoryStorage();
    storage.setItem("3dmc.projects.v1", JSON.stringify([
      { id: "bad", name: "Bad", seed: 12, dimension: "Overworld", origin: "simulated" },
    ]));
    const saved = saveProject(storage, {
      id: "p1",
      name: "Camp",
      seed: "847291630",
      dimension: "Nether",
    });
    expect(saved).toEqual([{
      id: "p1",
      name: "Camp",
      seed: "847291630",
      dimension: "Nether",
      origin: "simulated",
    }]);
    expect(readProjects(storage)).toEqual(saved);
    expect(deleteProject(storage, "p1")).toEqual([]);
  });
});
