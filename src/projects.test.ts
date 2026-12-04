import { describe, expect, it } from "vitest";
import { deleteProject, linkedProjectDimensionNote, linkedProjectSeedNote, linkedProjectEditionNote, linkedProjectVersionNote, projectDimensionDifference, projectDimensionNote, missingProjectEditionNote, projectMissingWorkspaceEditionNote, missingProjectPlacementNote, missingProjectVersionNote, projectMissingWorkspaceVersionNote, projectMissingWorkspacePlacementNote, projectPlacementDifference, projectMarkerLinkDifference, projectMarkerNote, projectMissingMarkerNote, projectMeasureLinkDifference, projectMeasureNote, projectMissingMeasureNote, projectRouteLinkDifference, projectRouteNote, projectMissingRouteNote, projectEditionDifference, projectEditionNote, projectError, projectMetadata, projectSeedDifference, projectVersionDifference, projectVersionNote, readProjects, renameProject, replaceProjectPlacement, saveProject, storedNameError } from "./projects";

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
    expect(projectError({ name: "Camp", seed: "9223372036854775808" })).toBe("A project seed is a decimal string.");
    expect(storedNameError("a".repeat(80))).toBeNull();
    expect(projectError({ name: "a".repeat(81), seed: "1" })).toBe("A name can be at most 80 characters.");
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
    storage.setItem("3dmc.projects.v1", JSON.stringify([
      { id: "long", name: "a".repeat(81), seed: "1", dimension: "Overworld", origin: "simulated" },
    ]));
    expect(readProjects(storage)).toEqual([]);
    storage.setItem("3dmc.projects.v1", JSON.stringify([
      { id: "pad", name: "Pad", seed: "01", dimension: "Overworld", origin: "simulated" },
    ]));
    expect(readProjects(storage)[0]?.seed).toBe("1");
    storage.setItem("3dmc.projects.v1", JSON.stringify([
      { id: "wide", name: "Wide", seed: "9223372036854775808", dimension: "Overworld", origin: "simulated" },
    ]));
    expect(readProjects(storage)).toEqual([]);
    expect(deleteProject(storage, "p1")).toEqual([]);
  });

  it("stores an integer placement override and drops a fractional one", () => {
    const storage = memoryStorage();
    const saved = saveProject(storage, {
      id: "p1",
      name: "Camp",
      seed: "847291630",
      dimension: "Overworld",
      placementY: 70,
    });
    expect(saved[0]?.placementY).toBe(70);
    expect(readProjects(storage)[0]?.placementY).toBe(70);
    storage.setItem("3dmc.projects.v1", JSON.stringify([
      { id: "p2", name: "Old", seed: "1", dimension: "Overworld", origin: "simulated", placementY: 1.5 },
    ]));
    expect(readProjects(storage)[0]?.placementY).toBeUndefined();
    storage.setItem("3dmc.projects.v1", JSON.stringify([
      { id: "p2", name: "Old", seed: "1", dimension: "Nether", origin: "simulated", placementY: 200 },
    ]));
    expect(readProjects(storage)[0]?.placementY).toBeUndefined();
    expect(readProjects(storage)[0]?.id).toBe("p2");
    expect(() => saveProject(storage, {
      id: "p3",
      name: "Bad",
      seed: "1",
      dimension: "Overworld",
      placementY: 1.5,
    })).toThrow(/integer/);
    const copied = JSON.parse(projectMetadata(saved[0])) as Record<string, unknown>;
    expect(copied).toEqual({
      name: "Camp",
      seed: "847291630",
      dimension: "Overworld",
      origin: "simulated",
      placementY: 70,
    });
    expect(copied.terrain).toBeUndefined();
    expect(projectDimensionDifference([{ dimension: "Overworld" }, { dimension: "Nether" }])).toBe(
      "The saved projects were not all saved for the same dimension. The projects were not changed.",
    );
    expect(projectDimensionDifference([{ dimension: "Overworld" }])).toBeNull();
    expect(projectVersionDifference([{ versionLabel: "1.21.11" }, { versionLabel: "26.3" }])).toBe(
      "The saved projects were not all saved for the same version. The projects were not changed.",
    );
    expect(projectVersionDifference([{ versionLabel: "1.21.11" }])).toBeNull();
    expect(linkedProjectEditionNote({ linkedProjectId: "p", edition: "Bedrock" }, [{ id: "p", edition: "Java" }], "ends")).toBe(
      "Linked project edition differs. The saved ends were not changed.",
    );
    expect(linkedProjectEditionNote({ linkedProjectId: "p", edition: "Bedrock" }, [{ id: "p", edition: "Java" }], "distance")).toBe(
      "Linked project edition differs. The saved distance was not recalculated.",
    );
    expect(linkedProjectEditionNote({ linkedProjectId: "p", edition: "Bedrock" }, [{ id: "p", edition: "Java" }], "marker")).toBe(
      "Linked project edition differs. The marker was not moved.",
    );
    expect(linkedProjectEditionNote({ linkedProjectId: "p", edition: "Java" }, [{ id: "p", edition: "Java" }], "ends")).toBeNull();
    expect(linkedProjectVersionNote({ linkedProjectId: "p", versionLabel: "26.3" }, [{ id: "p", versionLabel: "1.21.11" }], "ends")).toBe(
      "Linked project version differs. The saved ends were not changed.",
    );
    expect(linkedProjectVersionNote({ linkedProjectId: "p", versionLabel: "26.3" }, [{ id: "p", versionLabel: "1.21.11" }], "distance")).toBe(
      "Linked project version differs. The saved distance was not recalculated.",
    );
    expect(linkedProjectVersionNote({ linkedProjectId: "p", versionLabel: "26.3" }, [{ id: "p", versionLabel: "1.21.11" }], "marker")).toBe(
      "Linked project version differs. The marker was not moved.",
    );
    expect(linkedProjectVersionNote({ linkedProjectId: "p", versionLabel: "1.21.11" }, [{ id: "p", versionLabel: "1.21.11" }], "ends")).toBeNull();
    expect(projectEditionDifference([{ edition: "Java" }, { edition: "Bedrock" }])).toBe(
      "The saved projects were not all saved for the same edition. The projects were not changed.",
    );
    expect(projectEditionDifference([{ edition: "Java" }])).toBeNull();
    expect(missingProjectVersionNote({}, [{ versionLabel: "1.21.11" }])).toBe("No version is saved. The project was not changed.");
    expect(missingProjectVersionNote({}, [{}])).toBeNull();
    expect(projectMissingWorkspaceVersionNote([{}], "1.21.11")).toBe(
      "A saved project has no version. The projects were not changed.",
    );
    expect(projectMissingWorkspaceVersionNote([{ versionLabel: "1.21.11" }], "1.21.11")).toBeNull();
    expect(projectMissingWorkspaceVersionNote([], "1.21.11")).toBeNull();
    expect(projectMissingWorkspaceVersionNote([{}], null)).toBeNull();
    expect(missingProjectPlacementNote({}, [{ placementY: 70 }])).toBe("No placement is saved. The project was not changed.");
    expect(missingProjectPlacementNote({ placementY: 0 }, [{ placementY: 70 }])).toBeNull();
    expect(missingProjectPlacementNote({}, [{}])).toBeNull();
    expect(projectMissingWorkspacePlacementNote([{}], 70)).toBe(
      "A saved project has no placement. The projects were not changed.",
    );
    expect(projectMissingWorkspacePlacementNote([{ placementY: 0 }], 70)).toBeNull();
    expect(projectMissingWorkspacePlacementNote([{}], null)).toBeNull();
    expect(projectMissingWorkspacePlacementNote([], 70)).toBeNull();
    expect(projectPlacementDifference([{ placementY: 70 }, { placementY: 80 }])).toBe(
      "The saved projects were not all saved with the same placement. The projects were not changed.",
    );
    expect(projectPlacementDifference([{ placementY: 70 }, { placementY: 70 }])).toBeNull();
    expect(projectPlacementDifference([{ placementY: 70 }, {}])).toBeNull();
    expect(projectMarkerLinkDifference(
      [{ id: "p1" }, { id: "p2" }],
      [{ linkedProjectId: "p1" }],
    )).toBe("The saved projects are not all linked from a marker. The projects were not changed.");
    expect(projectMarkerLinkDifference(
      [{ id: "p1" }, { id: "p2" }],
      [{ linkedProjectId: "p1" }, { linkedProjectId: "p2" }],
    )).toBeNull();
    expect(projectMarkerLinkDifference([{ id: "p1" }], [{ linkedProjectId: "p1" }])).toBeNull();
    expect(projectMeasureLinkDifference([{ id: "p1" }, { id: "p2" }], { linkedProjectId: "p1" })).toBe(
      "The saved projects are not all linked from the measurement. The projects were not changed.",
    );
    expect(projectMeasureLinkDifference([{ id: "p1" }, { id: "p2" }], { linkedProjectId: "q" })).toBeNull();
    expect(projectMeasureLinkDifference([{ id: "p1" }], { linkedProjectId: "p1" })).toBeNull();
    expect(projectMeasureNote({ id: "p1" }, { linkedProjectId: "p1" })).toBe(
      "This project is the measurement project. The project was not changed.",
    );
    expect(projectMeasureNote({ id: "p1" }, { linkedProjectId: "q" })).toBeNull();
    expect(projectMeasureNote({ id: "p1" }, null)).toBeNull();
    expect(projectMissingMeasureNote({ id: "p1" }, { linkedProjectId: "q" })).toBe(
      "This project is not the measurement project. The project was not changed.",
    );
    expect(projectMissingMeasureNote({ id: "p1" }, { linkedProjectId: "p1" })).toBeNull();
    expect(projectMissingMeasureNote({ id: "p1" }, null)).toBeNull();
    expect(projectRouteNote({ id: "p1" }, [{ linkedProjectId: "p1" }])).toBe(
      "This project is linked from a route. The project was not changed.",
    );
    expect(projectRouteNote({ id: "p1" }, [{ linkedProjectId: "q" }])).toBeNull();
    expect(projectRouteNote({ id: "p1" }, [])).toBeNull();
    expect(projectMissingRouteNote({ id: "p1" }, [{ linkedProjectId: "q" }])).toBe(
      "This project is not linked from a saved route. The project was not changed.",
    );
    expect(projectMissingRouteNote({ id: "p1" }, [{ linkedProjectId: "p1" }])).toBeNull();
    expect(projectMissingRouteNote({ id: "p1" }, [])).toBeNull();
    expect(projectMarkerNote({ id: "p1" }, [{ linkedProjectId: "p1" }])).toBe(
      "This project is linked from a marker. The project was not changed.",
    );
    expect(projectMarkerNote({ id: "p1" }, [{ linkedProjectId: "q" }])).toBeNull();
    expect(projectMarkerNote({ id: "p1" }, [])).toBeNull();
    expect(projectMissingMarkerNote({ id: "p1" }, [{ linkedProjectId: "q" }])).toBe(
      "This project is not linked from a saved marker. The project was not changed.",
    );
    expect(projectMissingMarkerNote({ id: "p1" }, [{ linkedProjectId: "p1" }])).toBeNull();
    expect(projectMissingMarkerNote({ id: "p1" }, [])).toBeNull();
    expect(projectRouteLinkDifference([{ id: "p1" }, { id: "p2" }], [{ linkedProjectId: "p1" }])).toBe(
      "The saved projects are not all linked from a route. The projects were not changed.",
    );
    expect(projectRouteLinkDifference([{ id: "p1" }, { id: "p2" }], [{ linkedProjectId: "p1" }, { linkedProjectId: "p2" }])).toBeNull();
    expect(projectRouteLinkDifference([{ id: "p1" }], [{ linkedProjectId: "p1" }])).toBeNull();
    expect(missingProjectEditionNote({}, [{ edition: "Java" }])).toBe("No edition is saved. The project was not changed.");
    expect(missingProjectEditionNote({}, [{}])).toBeNull();
    expect(projectMissingWorkspaceEditionNote([{}], "Java")).toBe(
      "A saved project has no edition. The projects were not changed.",
    );
    expect(projectMissingWorkspaceEditionNote([{ edition: "Java" }], "Java")).toBeNull();
    expect(projectMissingWorkspaceEditionNote([], "Java")).toBeNull();
    expect(projectMissingWorkspaceEditionNote([{}], null)).toBeNull();
    expect(projectSeedDifference([{ seed: "1" }, { seed: "2" }])).toBe(
      "The saved projects were not all saved for the same seed. The projects were not changed.",
    );
    expect(projectSeedDifference([{ seed: "1" }])).toBeNull();
    expect(projectDimensionNote("Overworld", "Overworld")).toBeNull();
    expect(projectDimensionNote("Overworld", "Nether")).toBe(
      "Saved dimension differs from the current dimension. The project was not changed.",
    );
    expect(projectEditionNote(undefined, "Bedrock")).toBeNull();
    expect(projectEditionNote("Java", "Bedrock")).toBe(
      "Saved edition differs from the current edition. The project was not changed.",
    );
    expect(projectVersionNote(undefined, "26.3")).toBeNull();
    expect(projectVersionNote("1.21.11", "26.3")).toBe(
      "Saved version differs from the current version. The project was not changed.",
    );
    storage.setItem("3dmc.projects.v1", JSON.stringify([{
      id: "p4", name: "Camp", seed: "1", dimension: "Overworld", origin: "simulated", edition: "Pocket", versionLabel: "1.20",
    }]));
    expect(readProjects(storage)[0]?.edition).toBeUndefined();
    expect(readProjects(storage)[0]?.versionLabel).toBeUndefined();
  });

  it("renames a project and keeps its seed and placement", () => {
    const storage = memoryStorage();
    saveProject(storage, {
      id: "p1",
      name: "Camp",
      seed: "847291630",
      dimension: "Overworld",
      placementY: 70,
    });
    expect(renameProject(storage, "missing", "Lookout")[0]?.name).toBe("Camp");
    const renamed = renameProject(storage, "p1", "Lookout");
    expect(renamed).toEqual([{
      id: "p1",
      name: "Lookout",
      seed: "847291630",
      dimension: "Overworld",
      origin: "simulated",
      placementY: 70,
    }]);
    expect(() => renameProject(storage, "p1", " ")).toThrow(/project name/);
    expect(readProjects(storage)[0]?.name).toBe("Lookout");
  });

  it("replaces a project placement and leaves the name", () => {
    const storage = memoryStorage();
    saveProject(storage, {
      id: "p1",
      name: "Lookout",
      seed: "847291630",
      dimension: "Overworld",
      placementY: 70,
    });
    expect(replaceProjectPlacement(storage, "missing", 80)[0]?.placementY).toBe(70);
    expect(replaceProjectPlacement(storage, "p1", 80)).toEqual([{
      id: "p1",
      name: "Lookout",
      seed: "847291630",
      dimension: "Overworld",
      origin: "simulated",
      placementY: 80,
    }]);
    expect(replaceProjectPlacement(storage, "p1", null)[0]?.placementY).toBeUndefined();
    expect(readProjects(storage)[0]?.name).toBe("Lookout");
    saveProject(storage, { id: "p2", name: "Nether", seed: "1", dimension: "Nether" });
    const lookout = { id: "p1", dimension: "Overworld" as const };
    expect(linkedProjectDimensionNote({ linkedProjectId: "p1", dimension: "Nether" }, [lookout], "ends")).toBe(
      "Linked project dimension differs. The saved ends were not changed.",
    );
    expect(linkedProjectDimensionNote({ linkedProjectId: "p1", dimension: "Nether" }, [lookout], "distance")).toBe(
      "Linked project dimension differs. The saved distance was not recalculated.",
    );
    expect(linkedProjectDimensionNote({ linkedProjectId: "p1", dimension: "Nether" }, [lookout], "marker")).toBe(
      "Linked project dimension differs. The marker was not moved.",
    );
    expect(linkedProjectDimensionNote({ linkedProjectId: "p1", dimension: "Overworld" }, [lookout], "ends")).toBeNull();
    expect(linkedProjectDimensionNote({ dimension: "Nether" }, [lookout], "ends")).toBeNull();
    const seeded = { id: "p1", seed: "847291630" };
    expect(linkedProjectSeedNote({ linkedProjectId: "p1", seed: "1" }, [seeded], "ends")).toBe(
      "Linked project seed differs. The saved ends were not changed.",
    );
    expect(linkedProjectSeedNote({ linkedProjectId: "p1", seed: "1" }, [seeded], "distance")).toBe(
      "Linked project seed differs. The saved distance was not recalculated.",
    );
    expect(linkedProjectSeedNote({ linkedProjectId: "p1", seed: "1" }, [seeded], "marker")).toBe(
      "Linked project seed differs. The marker was not moved.",
    );
    expect(linkedProjectSeedNote({ linkedProjectId: "p1", seed: "847291630" }, [seeded], "ends")).toBeNull();
    expect(linkedProjectSeedNote({ seed: "1" }, [seeded], "ends")).toBeNull();
    expect(() => replaceProjectPlacement(storage, "p2", 200)).toThrow(/vertical world/);
    expect(readProjects(storage)[1]?.placementY).toBeUndefined();
  });
});
