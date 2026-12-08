import { describe, expect, it } from "vitest";
import { clearMarkers, markerCoordinateDifference, markerRouteEndDifference, markerWaypointDifference, markerSitePointDifference, markerDimensionDifference, markerDimensionNote, markerEditionDifference, markerEditionNote, markerMetadata, markerVersionNote, markerProjectNote, markerRouteProjectNote, markerMissingRouteProjectNote, markerMeasureProjectNote, markerMissingMeasureProjectNote, markerMeasureProjectDifference, markerRouteProjectDifference, markerProjectPlacementDifference, markerSeedDifference, markerSeedNote, markerVersionDifference, missingMarkerDimensionNote, markerMissingWorkspaceDimensionNote, missingMarkerEditionNote, markerMissingWorkspaceEditionNote, missingMarkerPlacementNote, markerMissingWorkspacePlacementNote, markerOffListedSiteNote, markerOnListedSiteNote, listedSiteMissingMarkerNote, listedSiteLinkedMarkerNote, missingMarkerProjectNote, markerMissingLocalProjectNote, missingMarkerSeedNote, markerMissingWorkspaceSeedNote, missingMarkerVersionNote, markerMissingWorkspaceVersionNote, readMarkers, replaceMarker, viewMarkerSentence, writeMarkers, type SimulatedMarker } from "./markers";
import { bridgeSpanSentence, chunkIndex, chunkLabel, chunkSpan, clearMeasure, elevationDistinction, horizontalDistance, measureDimensionNote, measureMissingDimensionNote, measureDistanceSentence, measureWaypointCountSentence, measureElevationSentence, measuredEndGroundSentence, measuredWaypointGroundSentence, planColumnGroundSentence, measureMetadata, measureProjectNote, measurePlacementElevationMatchNote, measureProjectMarkerNote, measureMissingRouteProjectNote, measureMissingMarkerProjectNote, measureMissingProjectNote, measureMissingWorkspacePlacementNote, measureEndOffListedSiteNote, measureEndOnListedSiteNote, listedSiteMissingMeasureEndNote, listedSiteLinkedMeasureEndNote, listedSiteMissingMeasureWaypointNote, listedSiteLinkedMeasureWaypointNote, measureWaypointOffListedSiteNote, measureWaypointOnListedSiteNote, measureMissingWaypointNote, measurePresentWaypointNote, measurePlacementElevationNote, measureProposedHeightNote, measureEditionNote, measureMissingEditionNote, measureSamePoint, measureSameEndsLeaveNote, measureWaypointEndNote, measureSeedNote, measureMissingSeedNote, measureVersionNote, measureMissingVersionNote, measuredLength, planLength, railFixtureSentence, railStepKind, readMeasure, tunnelLengthSentence, writeMeasure } from "./measure";
import { rankSites, readSiteMoves, separateSites, writeSiteMoves } from "./sites";

function widen<T>(value: T): T {
  return value;
}

describe("simulated measure and markers", () => {
  it("measures a horizontal 3-4-5 plan", () => {
    expect(horizontalDistance(0, 0, 3, 4)).toBe(5);
    expect(measureDistanceSentence(5, false)).toBe("Distance 5");
    expect(measureDistanceSentence(7, true)).toBe("Distance 7. Includes one waypoint.");
    expect(measureWaypointCountSentence(5, 0)).toBe("Distance 5");
    expect(measureWaypointCountSentence(7, 1)).toBe("Distance 7. Includes one waypoint.");
    expect(measureWaypointCountSentence(48, 2)).toBe("Distance 48. Includes 2 waypoints.");
    expect(elevationDistinction).toBe("Proposed elevation is unknown. Ground elevation is unknown.");
    expect(measuredEndGroundSentence(null, { x: 3, z: 4 }, [{ x: "0", z: "0", y: "64" }], true)).toBeNull();
    expect(measuredEndGroundSentence({ x: 0, z: 0 }, { x: 3, z: 4 }, [{ x: "8", z: "8", y: "64" }], true)).toBeNull();
    expect(measuredEndGroundSentence({ x: 0, z: 0 }, { x: 3, z: 4 }, [{ x: "0", z: "0", y: "64" }], true)).toBe(
      "Start ground Y 64. Approximate. End ground Y is unknown. Not a validated surface. The distance was not recalculated.",
    );
    expect(measuredEndGroundSentence({ x: 0, z: 0 }, { x: 3, z: 4 }, [{ x: "0", z: "0", y: "64" }, { x: "3", z: "4", y: "70" }], false)).toBe(
      "Start ground Y is approximate. End ground Y is approximate. Not a validated surface. The distance was not recalculated.",
    );
    expect(measuredEndGroundSentence({ x: 0, z: 0 }, { x: 3, z: 0 }, [{ x: "0", z: "0", y: "64" }], true, "The length was not recalculated.")).toBe(
      "Start ground Y 64. Approximate. End ground Y is unknown. Not a validated surface. The length was not recalculated.",
    );
    expect(measuredWaypointGroundSentence([], [{ x: "0", z: "0", y: "64" }], true)).toBeNull();
    expect(measuredWaypointGroundSentence([{ x: 3, z: 4 }], [{ x: "0", z: "0", y: "64" }], true)).toBeNull();
    expect(measuredWaypointGroundSentence([{ x: 0, z: 0 }], [{ x: "0", z: "0", y: "64" }], true)).toBe(
      "Waypoint ground Y 64. Approximate. Not a validated surface. The distance was not recalculated.",
    );
    expect(measuredWaypointGroundSentence([{ x: 0, z: 0 }, { x: 8, z: 8 }], [{ x: "0", z: "0", y: "64" }], false)).toBe(
      "Waypoint 1 ground Y is approximate. Not a validated surface. The distance was not recalculated.",
    );
    expect(measuredWaypointGroundSentence([{ x: 0, z: 0 }], [{ x: "0", z: "0", y: "64" }], true, "The length was not recalculated.")).toBe(
      "Waypoint ground Y 64. Approximate. Not a validated surface. The length was not recalculated.",
    );
    expect(planColumnGroundSentence([], [{ x: "0", z: "0", y: "64" }], true, "Saved measurement ground", "The distance was not recalculated.")).toBeNull();
    expect(planColumnGroundSentence([{ label: "Measurement end", x: 3, z: 4 }], [{ x: "0", z: "0", y: "64" }], true, "Saved measurement ground", "The distance was not recalculated.")).toBeNull();
    expect(planColumnGroundSentence(
      [{ label: "Measurement start", x: 0, z: 0 }, { label: "Measurement end", x: 3, z: 4 }],
      [{ x: "0", z: "0", y: "64" }],
      true,
      "Saved measurement ground",
      "The distance was not recalculated.",
    )).toBe("Saved measurement ground: Measurement start ground Y 64. Approximate. Not a validated surface. The distance was not recalculated.");
    expect(planColumnGroundSentence(
      [{ label: "Path start", x: 0, z: 0 }],
      [{ x: "0", z: "0", y: "64" }],
      false,
      "Saved route ground",
      "The length was not recalculated.",
    )).toBe("Saved route ground: Path start ground Y is approximate. Not a validated surface. The length was not recalculated.");
    expect(bridgeSpanSentence()).toBe(
      "Hand-written bridge from 0, 0 to 16, 0. Span 16. Clearance is unknown. Not a built route.",
    );
    expect(bridgeSpanSentence(undefined, 4)).toBe(
      "Hand-written bridge from 0, 0 to 16, 0. Span 16. Proposed clearance 4. Not a measured clearance. Not a built route.",
    );
    expect(tunnelLengthSentence()).toBe(
      "Hand-written tunnel from 0, 0 to 8, 0. Length 8. Excavation is unknown. Not a built route.",
    );
    expect(tunnelLengthSentence(undefined, 3)).toBe(
      "Hand-written tunnel from 0, 0 to 8, 0. Length 8. Proposed excavation 3. Not a measured excavation. Not a built route.",
    );
    expect(railStepKind([{ x: 0, z: 0 }, { x: 1, z: 0 }])).toBe("straight");
    expect(railStepKind([{ x: 0, z: 0 }, { x: 1, z: 0 }, { x: 1, z: 1 }])).toBe("turn");
    expect(railStepKind([{ x: 0, z: 0 }, { x: 1, z: 1 }])).toBe("invalid");
    expect(railFixtureSentence()).toBe(
      "Hand-written rails. 0, 0 to 1, 0 is straight. 0, 0 then 1, 0 then 1, 1 is one turn. 0, 0 to 1, 1 is not a rail connection. Not a placed rail.",
    );
    expect(horizontalDistance(3, 4, 0, 0)).toBe(5);
  });

  it("uses the floor chunk of a 16-block block coordinate", () => {
    expect(chunkIndex(0)).toBe(0);
    expect(chunkIndex(15)).toBe(0);
    expect(chunkIndex(16)).toBe(1);
    expect(chunkIndex(-1)).toBe(-1);
    expect(chunkIndex(-16)).toBe(-1);
    expect(chunkIndex(-17)).toBe(-2);
    expect(chunkLabel(12, -4)).toBe("Chunk 0, -1. Not a generated chunk.");
    expect(chunkSpan(0, 0, 3, 0)).toBe("From chunk 0, 0 to chunk 0, 0. Not a generated chunk.");
    expect(chunkSpan(0, 0, 20, 0, 0, 4)).toBe("From chunk 0, 0 to chunk 1, 0. Through chunk 0, 0. Not a generated chunk.");
  });

  it("adds a waypoint to the horizontal length", () => {
    expect(planLength([{ x: 0, z: 0 }, { x: 3, z: 4 }])).toBe(5);
    expect(planLength([{ x: 0, z: 0 }, { x: 0, z: 4 }, { x: 3, z: 4 }])).toBe(7);
  });

  it("keeps only simulated integer markers", () => {
    const storage = new Map<string, string>();
    const memory = {
      get length() {
        return storage.size;
      },
      clear() {
        storage.clear();
      },
      getItem(key: string) {
        return storage.get(key) ?? null;
      },
      key() {
        return null;
      },
      removeItem(key: string) {
        storage.delete(key);
      },
      setItem(key: string, value: string) {
        storage.set(key, value);
      },
    } satisfies Storage;
    const marker: SimulatedMarker = { id: "a", name: "Camp", x: 12, z: -4, origin: "simulated" };
    writeMarkers(memory, [marker]);
    expect(readMarkers(memory)).toEqual([marker]);
    writeMarkers(memory, [{ ...marker, dimension: "Overworld" }]);
    expect(readMarkers(memory)[0]?.dimension).toBe("Overworld");
    memory.setItem("3dmc.markers.v1", JSON.stringify([{ ...marker, dimension: "other" }]));
    expect(readMarkers(memory)[0]?.dimension).toBeUndefined();
    writeMarkers(memory, [{ ...marker, seed: "847291630" }]);
    expect(readMarkers(memory)[0]?.seed).toBe("847291630");
    memory.setItem("3dmc.markers.v1", JSON.stringify([{ ...marker, seed: "12.5" }]));
    expect(readMarkers(memory)[0]?.seed).toBeUndefined();
    memory.setItem("3dmc.markers.v1", JSON.stringify([marker, { ...marker, id: "far", name: "Far", x: 30_000_001 }]));
    expect(readMarkers(memory)).toEqual([marker]);
    writeMarkers(memory, [marker]);
    clearMarkers(memory);
    expect(readMarkers(memory)).toEqual([]);
    expect(markerVersionNote(undefined, "26.3")).toBeNull();
    expect(markerVersionNote("1.21.11", "26.3")).toBe(
      "This marker was saved for a different version. The coordinates were not moved.",
    );
    expect(markerEditionNote(undefined, "Bedrock")).toBeNull();
    expect(markerEditionNote("Java", "Bedrock")).toBe(
      "This marker was saved for a different edition. The coordinates were not moved.",
    );
    expect(markerSeedNote(undefined, "1")).toBeNull();
    expect(markerSeedNote("847291630", "1")).toBe(
      "This marker was saved for a different seed. The coordinates were not moved.",
    );
    memory.setItem("3dmc.markers.v1", JSON.stringify([{ id: "b", name: "Ore", x: 1.5, z: 2, origin: "actual" }]));
    expect(readMarkers(memory)).toEqual([]);
  });

  it("renames a marker and keeps its coordinates", () => {
    const marker: SimulatedMarker = { id: "a", name: "Camp", x: 12, z: -4, origin: "simulated" };
    const renamed = replaceMarker([marker], { ...marker, name: "Lookout", x: 0, z: 0 });
    expect(renamed).toEqual([{ ...marker, name: "Lookout" }]);
    expect(markerDimensionNote(undefined, "Nether")).toBeNull();
    expect(markerDimensionNote("Overworld", "Nether")).toBe(
      "This marker was saved for a different dimension. The coordinates were not moved.",
    );
    expect(missingMarkerProjectNote(marker, [marker, { ...marker, id: "b", linkedProjectId: "p1" }])).toBe(
      "No linked project is saved. The marker was not moved.",
    );
    expect(missingMarkerProjectNote(marker, [marker, { ...marker, id: "b" }])).toBeNull();
    expect(markerMissingLocalProjectNote([marker], [{ id: "p" }])).toBe(
      "A saved marker has no linked project. The markers were not moved.",
    );
    expect(markerMissingLocalProjectNote([{ ...marker, linkedProjectId: "p" }], [{ id: "p" }])).toBeNull();
    expect(markerMissingLocalProjectNote([], [{ id: "p" }])).toBeNull();
    expect(markerMissingLocalProjectNote([marker], [])).toBeNull();
    expect(missingMarkerPlacementNote(
      { ...marker, linkedProjectId: "p1", linkedProjectPlacementY: null },
      [
        { ...marker, linkedProjectId: "p1", linkedProjectPlacementY: null },
        widen({ ...marker, id: "b", linkedProjectId: "p1", linkedProjectPlacementY: 70 }),
      ],
    )).toBe("No project placement is saved. The marker was not moved.");
    expect(missingMarkerPlacementNote(marker, [marker, widen({ ...marker, id: "b", linkedProjectId: "p1", linkedProjectPlacementY: 70 })])).toBeNull();
    expect(markerMissingWorkspacePlacementNote([{ linkedProjectId: "p", linkedProjectPlacementY: null }], 70)).toBe(
      "A saved marker has no project placement. The markers were not moved.",
    );
    expect(markerMissingWorkspacePlacementNote([{ linkedProjectId: "p", linkedProjectPlacementY: 0 }], 70)).toBeNull();
    expect(markerMissingWorkspacePlacementNote([{ linkedProjectPlacementY: null }], 70)).toBeNull();
    expect(markerMissingWorkspacePlacementNote([{ linkedProjectId: "p", linkedProjectPlacementY: null }], null)).toBeNull();
    expect(markerOffListedSiteNote([{ x: 12, z: -4 }], [{ x: 0, z: 0 }])).toBe(
      "A saved marker is not at a listed site. The markers were not moved.",
    );
    expect(markerOffListedSiteNote([{ x: 0, z: 0 }], [{ x: 0, z: 0 }])).toBeNull();
    expect(markerOffListedSiteNote([{ x: 12, z: -4 }], [])).toBeNull();
    expect(markerOffListedSiteNote([], [{ x: 0, z: 0 }])).toBeNull();
    expect(markerOnListedSiteNote([{ x: 0, z: 0 }], [{ x: 0, z: 0 }])).toBe(
      "A saved marker is at a listed site. The markers were not moved.",
    );
    expect(markerOnListedSiteNote([{ x: 12, z: -4 }], [{ x: 0, z: 0 }])).toBeNull();
    expect(markerOnListedSiteNote([{ x: 0, z: 0 }], [])).toBeNull();
    expect(markerOnListedSiteNote([], [{ x: 0, z: 0 }])).toBeNull();
    expect(listedSiteMissingMarkerNote([{ x: 12, z: -4 }], [{ x: 0, z: 0 }])).toBe(
      "A listed site has no saved marker. The markers were not moved.",
    );
    expect(listedSiteMissingMarkerNote([{ x: 0, z: 0 }], [{ x: 0, z: 0 }])).toBeNull();
    expect(listedSiteMissingMarkerNote([], [{ x: 0, z: 0 }])).toBeNull();
    expect(listedSiteMissingMarkerNote([{ x: 12, z: -4 }], [])).toBeNull();
    expect(listedSiteLinkedMarkerNote([{ x: 0, z: 0 }], [{ x: 0, z: 0 }])).toBe(
      "A listed site has a saved marker. The markers were not moved.",
    );
    expect(listedSiteLinkedMarkerNote([{ x: 12, z: -4 }], [{ x: 0, z: 0 }])).toBeNull();
    expect(listedSiteLinkedMarkerNote([], [{ x: 0, z: 0 }])).toBeNull();
    expect(listedSiteLinkedMarkerNote([{ x: 0, z: 0 }], [])).toBeNull();
    expect(missingMarkerEditionNote(marker, [marker, { ...marker, id: "b", edition: "Java" }])).toBe(
      "No edition is saved. The marker was not moved.",
    );
    expect(missingMarkerEditionNote(marker, [marker, { ...marker, id: "b" }])).toBeNull();
    expect(markerMissingWorkspaceEditionNote([marker], "Java")).toBe(
      "A saved marker has no edition. The markers were not moved.",
    );
    expect(markerMissingWorkspaceEditionNote([{ ...marker, edition: "Java" }], "Java")).toBeNull();
    expect(markerMissingWorkspaceEditionNote([], "Java")).toBeNull();
    expect(markerMissingWorkspaceEditionNote([marker], null)).toBeNull();
    expect(missingMarkerVersionNote(marker, [marker, { ...marker, id: "b", versionLabel: "1.21.11" }])).toBe(
      "No version is saved. The marker was not moved.",
    );
    expect(missingMarkerVersionNote(marker, [marker, { ...marker, id: "b" }])).toBeNull();
    expect(markerMissingWorkspaceVersionNote([marker], "1.21.11")).toBe(
      "A saved marker has no version. The markers were not moved.",
    );
    expect(markerMissingWorkspaceVersionNote([{ ...marker, versionLabel: "1.21.11" }], "1.21.11")).toBeNull();
    expect(markerMissingWorkspaceVersionNote([], "1.21.11")).toBeNull();
    expect(markerMissingWorkspaceVersionNote([marker], null)).toBeNull();
    expect(missingMarkerSeedNote(marker, [marker, { ...marker, id: "b", seed: "1" }])).toBe(
      "No seed is saved. The marker was not moved.",
    );
    expect(missingMarkerSeedNote(marker, [marker, { ...marker, id: "b" }])).toBeNull();
    expect(markerMissingWorkspaceSeedNote([marker], "1")).toBe(
      "A saved marker has no seed. The markers were not moved.",
    );
    expect(markerMissingWorkspaceSeedNote([{ ...marker, seed: "1" }], "1")).toBeNull();
    expect(markerMissingWorkspaceSeedNote([], "1")).toBeNull();
    expect(markerMissingWorkspaceSeedNote([marker], null)).toBeNull();
    expect(missingMarkerDimensionNote(marker, [marker, { ...marker, id: "b", dimension: "Overworld" }])).toBe(
      "No dimension is saved. The marker was not moved.",
    );
    expect(missingMarkerDimensionNote(marker, [marker, { ...marker, id: "b" }])).toBeNull();
    expect(markerMissingWorkspaceDimensionNote([marker], "Overworld")).toBe(
      "A saved marker has no dimension. The markers were not moved.",
    );
    expect(markerMissingWorkspaceDimensionNote([{ ...marker, dimension: "Overworld" }], "Overworld")).toBeNull();
    expect(markerMissingWorkspaceDimensionNote([], "Overworld")).toBeNull();
    expect(markerMissingWorkspaceDimensionNote([marker], null)).toBeNull();
    expect(markerDimensionDifference([
      { ...marker, dimension: "Overworld" },
      widen({ ...marker, id: "b", dimension: "Nether" }),
    ])).toBe("The saved markers were not all saved for the same dimension. The markers were not moved.");
    expect(markerDimensionDifference([marker])).toBeNull();
    expect(markerSeedDifference([
      { ...marker, seed: "1" },
      { ...marker, id: "b", seed: "2" },
    ])).toBe("The saved markers were not all saved for the same seed. The markers were not moved.");
    expect(markerSeedDifference([marker])).toBeNull();
    expect(markerEditionDifference([
      { ...marker, edition: "Java" },
      widen({ ...marker, id: "b", edition: "Bedrock" }),
    ])).toBe("The saved markers were not all saved for the same edition. The markers were not moved.");
    expect(markerEditionDifference([marker])).toBeNull();
    expect(markerVersionDifference([
      { ...marker, versionLabel: "1.21.11" },
      widen({ ...marker, id: "b", versionLabel: "26.3" }),
    ])).toBe("The saved markers were not all saved for the same version. The markers were not moved.");
    expect(markerVersionDifference([marker])).toBeNull();
    expect(markerProjectPlacementDifference([
      { ...marker, linkedProjectId: "p1", linkedProjectPlacementY: 70 },
      widen({ ...marker, id: "b", linkedProjectId: "p1", linkedProjectPlacementY: null }),
    ])).toBe("The saved markers were not all saved with the same project placement. The markers were not moved.");
    expect(markerProjectPlacementDifference([
      { ...marker, linkedProjectId: "p1", linkedProjectPlacementY: 70 },
      widen({ ...marker, id: "b", linkedProjectId: "p1", linkedProjectPlacementY: 70 }),
    ])).toBeNull();
    expect(markerProjectPlacementDifference([marker])).toBeNull();
    expect(markerCoordinateDifference([marker, { ...marker, id: "b", x: 1 }])).toBe(
      "The saved markers are not all at the same coordinates. The markers were not moved.",
    );
    expect(markerCoordinateDifference([marker, { ...marker, id: "b" }])).toBeNull();
    expect(markerCoordinateDifference([marker])).toBeNull();
    expect(markerRouteEndDifference(
      [marker, { ...marker, id: "b", x: 0, z: 0 }],
      [{ fromX: 0, fromZ: 0, toX: 3, toZ: 0 }],
    )).toBe("The saved markers are not all at a route end. The markers were not moved.");
    expect(markerRouteEndDifference(
      [{ ...marker, x: 0, z: 0 }, { ...marker, id: "b", x: 3, z: 0 }],
      [{ fromX: 0, fromZ: 0, toX: 3, toZ: 0 }],
    )).toBeNull();
    expect(markerRouteEndDifference([marker], [{ fromX: 0, fromZ: 0, toX: 3, toZ: 0 }])).toBeNull();
    expect(markerWaypointDifference(
      [marker, { ...marker, id: "b", x: 1, z: 0 }],
      [widen({ fromX: 0, fromZ: 0, toX: 3, toZ: 0, waypointX: 1, waypointZ: 0 })],
    )).toBe("The saved markers are not all at a waypoint. The markers were not moved.");
    expect(markerWaypointDifference(
      [{ ...marker, x: 0, z: 0 }, { ...marker, id: "b", x: 3, z: 0 }],
      [widen({ fromX: 0, fromZ: 0, toX: 3, toZ: 0, waypointX: 1, waypointZ: 0 })],
    )).toBeNull();
    expect(markerWaypointDifference([marker], [{ waypointX: 1, waypointZ: 0 }])).toBeNull();
    expect(markerSitePointDifference(
      [marker, { ...marker, id: "b", x: 1, z: 2 }],
      [widen({ linkedSiteId: "ground-66", linkedSiteX: 1, linkedSiteZ: 2 })],
    )).toBe("The saved markers are not all at a site point. The markers were not moved.");
    expect(markerSitePointDifference(
      [marker, { ...marker, id: "b", x: 1, z: 0 }],
      [{ linkedSiteId: "ground-66" } as never],
    )).toBeNull();
    expect(markerSitePointDifference([marker], [{ linkedSiteX: 1, linkedSiteZ: 2 }])).toBeNull();
    const stored: SimulatedMarker = { ...marker, dimension: "Overworld" };
    expect(replaceMarker([stored], { ...stored, name: "Lookout", x: 9, z: 9 })[0]).toEqual({ ...stored, name: "Lookout" });
    const copied = JSON.parse(markerMetadata(stored)) as Record<string, unknown>;
    expect(copied).toEqual({ name: "Camp", x: 12, z: -4, origin: "simulated", dimension: "Overworld" });
    expect(copied.terrain).toBeUndefined();
    expect(replaceMarker([marker], { ...marker, id: "missing", name: "Lookout" })).toEqual([marker]);
  });

  it("flags a marker when its linked project placement changes", () => {
    const marker: SimulatedMarker = {
      id: "a", name: "Camp", x: 12, z: -4, origin: "simulated", linkedProjectId: "p1", linkedProjectPlacementY: 70,
    };
    const values = new Map<string, string>();
    const storage = {
      get length() {
        return values.size;
      },
      clear: () => values.clear(),
      getItem: (key: string) => values.get(key) ?? null,
      key: (index: number) => [...values.keys()][index] ?? null,
      removeItem: (key: string) => values.delete(key),
      setItem: (key: string, value: string) => values.set(key, value),
    };
    writeMarkers(storage, [marker]);
    expect(readMarkers(storage)[0]).toMatchObject({ x: 12, z: -4, linkedProjectId: "p1", linkedProjectPlacementY: 70 });
    const lookout = { id: "p1", name: "Lookout", placementY: 70 };
    expect(markerProjectNote(marker, [lookout])).toBe("Linked to Lookout. placement Y 70. The marker was not moved.");
    expect(markerProjectNote(marker, [{ ...lookout, placementY: 80 }])).toBe("Linked project placement changed. The marker was not moved.");
    expect(markerProjectNote(marker, [])).toBe("Linked project is not in the current list. The marker was not moved.");
    expect(markerRouteProjectNote(marker, [{ linkedProjectId: "p1" }])).toBe(
      "The linked project is also linked from a route. The marker was not moved.",
    );
    expect(markerRouteProjectNote(marker, [{ linkedProjectId: "q" }])).toBeNull();
    expect(markerRouteProjectNote({ ...marker, linkedProjectId: undefined }, [{ linkedProjectId: "p1" }])).toBeNull();
    expect(markerMissingRouteProjectNote(marker, [{ linkedProjectId: "q" }])).toBe(
      "The linked project is not linked from a saved route. The marker was not moved.",
    );
    expect(markerMissingRouteProjectNote(marker, [{ linkedProjectId: "p1" }])).toBeNull();
    expect(markerMissingRouteProjectNote(marker, [])).toBeNull();
    expect(markerMeasureProjectNote(marker, { linkedProjectId: "p1" })).toBe(
      "The linked project is also linked from the measurement. The marker was not moved.",
    );
    expect(markerMeasureProjectNote(marker, { linkedProjectId: "q" })).toBeNull();
    expect(markerMeasureProjectNote(marker, null)).toBeNull();
    expect(markerMissingMeasureProjectNote(marker, { linkedProjectId: "q" })).toBe(
      "The linked project is not the measurement project. The marker was not moved.",
    );
    expect(markerMissingMeasureProjectNote(marker, { linkedProjectId: "p1" })).toBeNull();
    expect(markerMissingMeasureProjectNote(marker, null)).toBeNull();
    expect(markerMeasureProjectDifference(
      [marker, { ...marker, id: "b", linkedProjectId: "q" }],
      { linkedProjectId: "p1" },
    )).toBe("The saved linked projects are not all the measurement project. The markers were not moved.");
    expect(markerMeasureProjectDifference(
      [marker, { ...marker, id: "b", linkedProjectId: "p1" }],
      { linkedProjectId: "p1" },
    )).toBeNull();
    expect(markerMeasureProjectDifference([marker], { linkedProjectId: "p1" })).toBeNull();
    expect(markerRouteProjectDifference(
      [marker, { ...marker, id: "b", linkedProjectId: "q" }],
      [{ linkedProjectId: "p1" }],
    )).toBe("The saved linked projects are not all linked from a route. The markers were not moved.");
    expect(markerRouteProjectDifference(
      [marker, { ...marker, id: "b", linkedProjectId: "p1" }],
      [{ linkedProjectId: "p1" }],
    )).toBeNull();
    expect(markerRouteProjectDifference([marker], [{ linkedProjectId: "p1" }])).toBeNull();
    expect(replaceMarker([marker], { ...marker, name: "Camp", linkedProjectId: undefined })[0]?.linkedProjectId).toBeUndefined();
    expect(replaceMarker([marker], { ...marker, name: "Camp", linkedProjectId: undefined })[0]).toMatchObject({ x: 12, z: -4 });
    storage.setItem("3dmc.markers.v1", JSON.stringify([{ ...marker, linkedProjectPlacementY: 1.5 }]));
    expect(readMarkers(storage)[0]?.linkedProjectId).toBeUndefined();
    expect(readMarkers(storage)[0]?.x).toBe(12);
  });

  it("names the markers at the view and no others", () => {
    const camp = { name: "Camp", x: 0, z: 0 };
    const lookout = { name: "Lookout", x: 12, z: -4 };
    expect(viewMarkerSentence([camp, lookout], 0, 0)).toBe("View is at Camp. Simulated.");
    expect(viewMarkerSentence([camp, lookout], 12, -4)).toBe("View is at Lookout. Simulated.");
    expect(viewMarkerSentence([camp, { name: "Base", x: 0, z: 0 }], 0, 0)).toBe("View is at Camp, Base. Simulated.");
    expect(viewMarkerSentence([camp], 20, 0)).toBe("View is not at a saved marker.");
  });

  it("ranks sites by cut plus fill and does not invent a percentage", () => {
    const ranked = rankSites([
      { id: "high", cut: 100, fill: 0 },
      { id: "low", cut: 30, fill: 30 },
    ]);
    expect(ranked.map((site) => site.id)).toEqual(["low", "high"]);
    expect(ranked[0]?.reason).toBe("cut 30, fill 30");
    expect(JSON.stringify(ranked)).not.toMatch(/%/);
    expect(rankSites(ranked, 59).map((site) => site.id)).toEqual([]);
    expect(rankSites(ranked, 60).map((site) => site.id)).toEqual(["low"]);
  });

  it("drops a nearby duplicate and keeps a distant site", () => {
    const ranked = rankSites([
      { id: "near", cut: 30, fill: 30, x: 4, z: 0 },
      { id: "low", cut: 30, fill: 30, x: 0, z: 0 },
      { id: "far", cut: 100, fill: 0, x: 80, z: 0 },
    ]);
    expect(separateSites(ranked, 16).map((site) => site.id)).toEqual(["low", "far"]);
  });

  it("keeps a moved fixture site and drops any other id", () => {
    const values = new Map<string, string>();
    const storage = {
      get length() {
        return values.size;
      },
      clear: () => values.clear(),
      getItem: (key: string) => values.get(key) ?? null,
      key: (index: number) => [...values.keys()][index] ?? null,
      removeItem: (key: string) => values.delete(key),
      setItem: (key: string, value: string) => values.set(key, value),
    };
    writeSiteMoves(storage, { "ground-66": { x: 16, z: 0 }, other: { x: 1, z: 1 } });
    expect(readSiteMoves(storage)).toEqual({ "ground-66": { x: 16, z: 0 } });
    storage.setItem("3dmc.site-moves.v1", JSON.stringify({ "ground-66": { x: 30_000_001, z: 0 }, "ground-64": { x: 80, z: 0 } }));
    expect(readSiteMoves(storage)).toEqual({ "ground-64": { x: 80, z: 0 } });
    storage.setItem("3dmc.site-moves.v1", "not json");
    expect(readSiteMoves(storage)).toEqual({});
  });

  it("keeps a completed measurement and drops a malformed one", () => {
    const values = new Map<string, string>();
    const storage = {
      get length() {
        return values.size;
      },
      clear: () => values.clear(),
      getItem: (key: string) => values.get(key) ?? null,
      key: (index: number) => [...values.keys()][index] ?? null,
      removeItem: (key: string) => values.delete(key),
      setItem: (key: string, value: string) => values.set(key, value),
    };
    writeMeasure(storage, { fromX: 0, fromZ: 0, toX: 3, toZ: 4, waypointX: 0, waypointZ: 4 });
    expect(readMeasure(storage)).toEqual({ fromX: 0, fromZ: 0, toX: 3, toZ: 4, waypointX: 0, waypointZ: 4 });
    storage.setItem("3dmc.measure.v1", JSON.stringify({ fromX: 0, fromZ: 0, toX: 30_000_001, toZ: 0 }));
    expect(readMeasure(storage)).toBeNull();
    writeMeasure(storage, { fromX: 0, fromZ: 0, toX: 3, toZ: 4, seed: "847291630" });
    expect(readMeasure(storage)?.seed).toBe("847291630");
    expect(measureVersionNote("1.21.11", "26.3")).toBe("This measurement was saved for a different version. The distance was not recalculated.");
    expect(measureVersionNote(undefined, "26.3")).toBeNull();
    expect(measureMissingVersionNote(undefined, "1.21.11", true)).toBe(
      "No version is saved. The distance was not recalculated.",
    );
    expect(measureMissingVersionNote("1.21.11", "1.21.11", true)).toBeNull();
    expect(measureMissingVersionNote(undefined, "1.21.11", false)).toBeNull();
    expect(measureMissingVersionNote(undefined, null, true)).toBeNull();
    expect(measureEditionNote("Java", "Bedrock")).toBe("This measurement was saved for a different edition. The distance was not recalculated.");
    expect(measureEditionNote(undefined, "Bedrock")).toBeNull();
    expect(measureMissingEditionNote(undefined, "Java", true)).toBe(
      "No edition is saved. The distance was not recalculated.",
    );
    expect(measureMissingEditionNote("Java", "Java", true)).toBeNull();
    expect(measureMissingEditionNote(undefined, "Java", false)).toBeNull();
    expect(measureMissingEditionNote(undefined, null, true)).toBeNull();
    expect(measureSeedNote("847291630", "1")).toBe("This measurement was saved for a different seed. The distance was not recalculated.");
    expect(measureSeedNote("847291630", "847291630")).toBeNull();
    expect(measureSeedNote(undefined, "1")).toBeNull();
    expect(measureMissingSeedNote(undefined, "1", true)).toBe(
      "No seed is saved. The distance was not recalculated.",
    );
    expect(measureMissingSeedNote("1", "1", true)).toBeNull();
    expect(measureMissingSeedNote(undefined, "1", false)).toBeNull();
    expect(measureMissingSeedNote(undefined, null, true)).toBeNull();
    expect(measureDimensionNote(undefined, "Nether")).toBeNull();
    expect(measureMissingDimensionNote(undefined, "Overworld", true)).toBe(
      "No dimension is saved. The distance was not recalculated.",
    );
    expect(measureMissingDimensionNote("Overworld", "Overworld", true)).toBeNull();
    expect(measureMissingDimensionNote(undefined, "Overworld", false)).toBeNull();
    expect(measureMissingDimensionNote(undefined, null, true)).toBeNull();
    expect(measureMissingWaypointNote(null, true)).toBe("No waypoint is saved. The distance was not recalculated.");
    expect(measureMissingWaypointNote({ x: 0, z: 0 }, true)).toBeNull();
    expect(measureMissingWaypointNote(null, false)).toBeNull();
    expect(measurePresentWaypointNote({ x: 0, z: 0 }, true)).toBe("A waypoint is saved. The distance was not recalculated.");
    expect(measurePresentWaypointNote(null, true)).toBeNull();
    expect(measurePresentWaypointNote({ x: 0, z: 0 }, false)).toBeNull();
    expect(measureSamePoint({ fromX: 0, fromZ: 0, toX: 0, toZ: 0 })).toBe("The ends are the same point. This is not a path.");
    expect(measureSamePoint({ fromX: 0, fromZ: 0, toX: 0, toZ: 0, waypointX: 1, waypointZ: 0 })).toBeNull();
    expect(measureSamePoint({ fromX: 0, fromZ: 0, toX: 3, toZ: 4 })).toBeNull();
    expect(measureWaypointEndNote({ x: 0, z: 0 }, { fromX: 0, fromZ: 0, toX: 3, toZ: 0 })).toBe(
      "The saved waypoint is at an end. The distance was not recalculated.",
    );
    expect(measureWaypointEndNote({ x: 3, z: 0 }, { fromX: 0, fromZ: 0, toX: 3, toZ: 0 })).toBe(
      "The saved waypoint is at an end. The distance was not recalculated.",
    );
    expect(measureWaypointEndNote({ x: 1, z: 0 }, { fromX: 0, fromZ: 0, toX: 3, toZ: 0 })).toBeNull();
    expect(measureWaypointEndNote(null, { fromX: 0, fromZ: 0, toX: 3, toZ: 0 })).toBeNull();
    expect(measureSameEndsLeaveNote({ fromX: 0, fromZ: 0, toX: 0, toZ: 0 }, { x: 1, z: 0 })).toBe(
      "The ends are the same point. The waypoint leaves that point. The distance was not recalculated.",
    );
    expect(measureSamePoint({ fromX: 0, fromZ: 0, toX: 0, toZ: 0, waypointX: 1, waypointZ: 0 })).toBeNull();
    expect(measureSameEndsLeaveNote({ fromX: 0, fromZ: 0, toX: 0, toZ: 0 }, { x: 0, z: 0 })).toBeNull();
    expect(measureSameEndsLeaveNote(null, { x: 1, z: 0 })).toBeNull();
    expect(measureDimensionNote("Overworld", "Nether")).toBe(
      "This measurement was saved for a different dimension. The distance was not recalculated.",
    );
    writeMeasure(storage, { fromX: 0, fromZ: 0, toX: 3, toZ: 4, dimension: "Overworld" });
    expect(readMeasure(storage)?.dimension).toBe("Overworld");
    storage.setItem("3dmc.measure.v1", JSON.stringify({ fromX: 0, fromZ: 0, toX: 3, toZ: 4, dimension: "other" }));
    expect(readMeasure(storage)?.dimension).toBeUndefined();
    const copied = JSON.parse(measureMetadata({
      fromX: 0, fromZ: 0, toX: 3, toZ: 4, seed: "847291630", dimension: "Overworld",
    })) as Record<string, unknown>;
    expect(copied).toEqual({ fromX: 0, fromZ: 0, toX: 3, toZ: 4, seed: "847291630", dimension: "Overworld" });
    expect(copied.terrain).toBeUndefined();
    expect(measureElevationSentence(undefined)).toBe("Elevation is unknown.");
    expect(measureElevationSentence(200)).toBe("Proposed Y 200. Ground elevation is unknown.");
    expect(measuredLength({ fromX: 0, fromZ: 0, toX: 3, toZ: 4, proposedY: 200 })).toBe(5);
    expect(measureProposedHeightNote(200, "Nether")).toBe(
      "The saved proposed elevation is outside this dimension. The distance was not recalculated.",
    );
    expect(measurePlacementElevationNote(80, { linkedProjectId: "p", linkedProjectPlacementY: 70 })).toBe(
      "The saved proposed elevation differs from the linked project placement. The distance was not recalculated.",
    );
    expect(measurePlacementElevationNote(70, { linkedProjectId: "p", linkedProjectPlacementY: 70 })).toBeNull();
    expect(measurePlacementElevationMatchNote(70, { linkedProjectId: "p", linkedProjectPlacementY: 70 })).toBe(
      "The saved proposed elevation matches the linked project placement. The distance was not recalculated.",
    );
    expect(measurePlacementElevationMatchNote(0, { linkedProjectId: "p", linkedProjectPlacementY: 0 })).toBe(
      "The saved proposed elevation matches the linked project placement. The distance was not recalculated.",
    );
    expect(measurePlacementElevationMatchNote(80, { linkedProjectId: "p", linkedProjectPlacementY: 70 })).toBeNull();
    expect(measureProjectMarkerNote({ linkedProjectId: "p" }, [{ linkedProjectId: "p" }])).toBe(
      "The linked project is also linked from a marker. The distance was not recalculated.",
    );
    expect(measureProjectMarkerNote({ linkedProjectId: "p" }, [{ linkedProjectId: "q" }])).toBeNull();
    expect(measureProjectMarkerNote(null, [{ linkedProjectId: "p" }])).toBeNull();
    expect(measureMissingRouteProjectNote({ linkedProjectId: "p" }, [{ linkedProjectId: "q" }])).toBe(
      "The linked project is not linked from a saved route. The distance was not recalculated.",
    );
    expect(measureMissingRouteProjectNote({ linkedProjectId: "p" }, [{ linkedProjectId: "p" }])).toBeNull();
    expect(measureMissingRouteProjectNote({ linkedProjectId: "p" }, [])).toBeNull();
    expect(measureMissingMarkerProjectNote({ linkedProjectId: "p" }, [{ linkedProjectId: "q" }])).toBe(
      "The linked project is not linked from a saved marker. The distance was not recalculated.",
    );
    expect(measureMissingMarkerProjectNote({ linkedProjectId: "p" }, [{ linkedProjectId: "p" }])).toBeNull();
    expect(measureMissingMarkerProjectNote({ linkedProjectId: "p" }, [])).toBeNull();
    expect(measureMissingProjectNote({ linkedProjectId: undefined }, [{ id: "p" }])).toBe(
      "No linked project is saved. The distance was not recalculated.",
    );
    expect(measureMissingProjectNote({ linkedProjectId: "p" }, [{ id: "p" }])).toBeNull();
    expect(measureMissingProjectNote(null, [{ id: "p" }])).toBeNull();
    expect(measureMissingProjectNote({ linkedProjectId: undefined }, [])).toBeNull();
    expect(measureMissingWorkspacePlacementNote({ linkedProjectId: "p", linkedProjectPlacementY: null }, 70)).toBe(
      "No project placement is saved. The distance was not recalculated.",
    );
    expect(measureMissingWorkspacePlacementNote({ linkedProjectId: "p", linkedProjectPlacementY: 0 }, 70)).toBeNull();
    expect(measureMissingWorkspacePlacementNote({ linkedProjectPlacementY: null }, 70)).toBeNull();
    expect(measureMissingWorkspacePlacementNote({ linkedProjectId: "p", linkedProjectPlacementY: null }, null)).toBeNull();
    expect(measureMissingWorkspacePlacementNote(null, 70)).toBeNull();
    expect(measureEndOffListedSiteNote({ fromX: 0, fromZ: 0, toX: 3, toZ: 0 }, [{ x: 0, z: 0 }])).toBe(
      "A saved measurement has an end that is not at a listed site. The distance was not recalculated.",
    );
    expect(measureEndOffListedSiteNote({ fromX: 0, fromZ: 0, toX: 80, toZ: 0 }, [{ x: 0, z: 0 }, { x: 80, z: 0 }])).toBeNull();
    expect(measureEndOffListedSiteNote({ fromX: 0, fromZ: 0, toX: 3, toZ: 0 }, [])).toBeNull();
    expect(measureEndOffListedSiteNote(null, [{ x: 0, z: 0 }])).toBeNull();
    expect(measureEndOnListedSiteNote({ fromX: 0, fromZ: 0, toX: 3, toZ: 0 }, [{ x: 0, z: 0 }])).toBe(
      "A saved measurement has an end at a listed site. The distance was not recalculated.",
    );
    expect(measureEndOnListedSiteNote({ fromX: 12, fromZ: -4, toX: 15, toZ: -4 }, [{ x: 0, z: 0 }])).toBeNull();
    expect(measureEndOnListedSiteNote({ fromX: 0, fromZ: 0, toX: 3, toZ: 0 }, [])).toBeNull();
    expect(measureEndOnListedSiteNote(null, [{ x: 0, z: 0 }])).toBeNull();
    expect(listedSiteMissingMeasureEndNote({ fromX: 0, fromZ: 0, toX: 3, toZ: 0 }, [{ x: 0, z: 0 }, { x: 80, z: 0 }])).toBe(
      "A listed site is not at a measured end. The distance was not recalculated.",
    );
    expect(listedSiteMissingMeasureEndNote({ fromX: 0, fromZ: 0, toX: 80, toZ: 0 }, [{ x: 0, z: 0 }, { x: 80, z: 0 }])).toBeNull();
    expect(listedSiteMissingMeasureEndNote(null, [{ x: 0, z: 0 }])).toBeNull();
    expect(listedSiteMissingMeasureEndNote({ fromX: 0, fromZ: 0, toX: 3, toZ: 0 }, [])).toBeNull();
    expect(listedSiteLinkedMeasureEndNote({ fromX: 0, fromZ: 0, toX: 3, toZ: 0 }, [{ x: 0, z: 0 }])).toBe(
      "A listed site is at a measured end. The distance was not recalculated.",
    );
    expect(listedSiteLinkedMeasureEndNote({ fromX: 12, fromZ: -4, toX: 15, toZ: -4 }, [{ x: 0, z: 0 }])).toBeNull();
    expect(listedSiteLinkedMeasureEndNote(null, [{ x: 0, z: 0 }])).toBeNull();
    expect(listedSiteLinkedMeasureEndNote({ fromX: 0, fromZ: 0, toX: 3, toZ: 0 }, [])).toBeNull();
    expect(listedSiteMissingMeasureWaypointNote({ x: 4, z: 0 }, [{ x: 0, z: 0 }])).toBe(
      "A listed site is not at a measured waypoint. The distance was not recalculated.",
    );
    expect(listedSiteMissingMeasureWaypointNote(null, [{ x: 0, z: 0 }])).toBe(
      "A listed site is not at a measured waypoint. The distance was not recalculated.",
    );
    expect(listedSiteMissingMeasureWaypointNote({ x: 0, z: 0 }, [{ x: 0, z: 0 }])).toBeNull();
    expect(listedSiteMissingMeasureWaypointNote(null, [])).toBeNull();
    expect(listedSiteLinkedMeasureWaypointNote({ x: 0, z: 0 }, [{ x: 0, z: 0 }])).toBe(
      "A listed site is at a measured waypoint. The distance was not recalculated.",
    );
    expect(listedSiteLinkedMeasureWaypointNote({ x: 4, z: 0 }, [{ x: 0, z: 0 }])).toBeNull();
    expect(listedSiteLinkedMeasureWaypointNote(null, [{ x: 0, z: 0 }])).toBeNull();
    expect(listedSiteLinkedMeasureWaypointNote({ x: 0, z: 0 }, [])).toBeNull();
    expect(measureWaypointOffListedSiteNote({ x: 4, z: 0 }, [{ x: 0, z: 0 }])).toBe(
      "A saved measurement has a waypoint that is not at a listed site. The distance was not recalculated.",
    );
    expect(measureWaypointOffListedSiteNote({ x: 0, z: 0 }, [{ x: 0, z: 0 }])).toBeNull();
    expect(measureWaypointOffListedSiteNote(null, [{ x: 0, z: 0 }])).toBeNull();
    expect(measureWaypointOffListedSiteNote({ x: 4, z: 0 }, [])).toBeNull();
    expect(measureWaypointOnListedSiteNote({ x: 0, z: 0 }, [{ x: 0, z: 0 }])).toBe(
      "A saved measurement has a waypoint at a listed site. The distance was not recalculated.",
    );
    expect(measureWaypointOnListedSiteNote({ x: 4, z: 0 }, [{ x: 0, z: 0 }])).toBeNull();
    expect(measureWaypointOnListedSiteNote(null, [{ x: 0, z: 0 }])).toBeNull();
    expect(measureWaypointOnListedSiteNote({ x: 0, z: 0 }, [])).toBeNull();
    expect(measurePlacementElevationNote(70, { linkedProjectId: "p", linkedProjectPlacementY: null })).toBeNull();
    writeMeasure(storage, { fromX: 0, fromZ: 0, toX: 3, toZ: 4, dimension: "Overworld", proposedY: 200 });
    expect(readMeasure(storage)?.proposedY).toBe(200);
    storage.setItem("3dmc.measure.v1", JSON.stringify({ fromX: 0, fromZ: 0, toX: 3, toZ: 4, dimension: "Nether", proposedY: 200 }));
    expect(readMeasure(storage)?.proposedY).toBeUndefined();
    expect(readMeasure(storage)?.toX).toBe(3);
    const proposed = JSON.parse(measureMetadata({ fromX: 0, fromZ: 0, toX: 3, toZ: 4, proposedY: 200 })) as Record<string, unknown>;
    expect(proposed.proposedY).toBe(200);
    expect(proposed.terrain).toBeUndefined();
    storage.setItem("3dmc.measure.v1", "{\"fromX\":1}");
    expect(readMeasure(storage)).toBeNull();
    storage.setItem("3dmc.measure.v1", "not json");
    expect(readMeasure(storage)).toBeNull();
    writeMeasure(storage, { fromX: 0, fromZ: 0, toX: 3, toZ: 4 });
    clearMeasure(storage);
    expect(readMeasure(storage)).toBeNull();
  });

  it("keeps a second waypoint on the saved measurement", () => {
    const values = new Map<string, string>();
    const storage = {
      get length() {
        return values.size;
      },
      clear: () => values.clear(),
      getItem: (key: string) => values.get(key) ?? null,
      key: (index: number) => [...values.keys()][index] ?? null,
      removeItem: (key: string) => values.delete(key),
      setItem: (key: string, value: string) => values.set(key, value),
    };
    writeMeasure(storage, {
      fromX: 0, fromZ: 0, toX: 48, toZ: 0, waypointX: 16, waypointZ: 0,
      waypoints: [{ x: 16, z: 0 }, { x: 32, z: 0 }],
    });
    const stored = readMeasure(storage);
    expect(stored?.waypoints).toEqual([{ x: 16, z: 0 }, { x: 32, z: 0 }]);
    expect(stored?.waypointX).toBe(16);
    expect(measuredLength(stored!)).toBe(48);
    expect(JSON.parse(measureMetadata(stored!)).waypoints).toEqual([{ x: 16, z: 0 }, { x: 32, z: 0 }]);
    storage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 3, toZ: 0, waypointX: 1, waypointZ: 0, waypoints: [{ x: 1, z: 0 }],
    }));
    const single = readMeasure(storage);
    expect(single?.waypoints).toBeUndefined();
    expect(single?.waypointX).toBe(1);
    expect(measuredLength(single!)).toBe(3);
  });

  it("flags a measurement when its linked project placement changes", () => {
    const values = new Map<string, string>();
    const storage = {
      get length() {
        return values.size;
      },
      clear: () => values.clear(),
      getItem: (key: string) => values.get(key) ?? null,
      key: (index: number) => [...values.keys()][index] ?? null,
      removeItem: (key: string) => values.delete(key),
      setItem: (key: string, value: string) => values.set(key, value),
    };
    const lookout = { id: "p1", name: "Lookout", placementY: 70 };
    writeMeasure(storage, {
      fromX: 0, fromZ: 0, toX: 3, toZ: 4, linkedProjectId: "p1", linkedProjectPlacementY: 70,
    });
    const stored = readMeasure(storage);
    expect(stored).toMatchObject({ fromX: 0, toX: 3, toZ: 4, linkedProjectId: "p1", linkedProjectPlacementY: 70 });
    expect(measuredLength(stored!)).toBe(5);
    expect(measureProjectNote(stored!, [lookout])).toBe("Linked to Lookout. placement Y 70. The saved distance stays.");
    expect(measureProjectNote(stored!, [{ ...lookout, placementY: 80 }])).toBe(
      "Linked project placement changed. The saved distance was not recalculated.",
    );
    expect(measureProjectNote(stored!, [])).toBe(
      "Linked project is not in the current list. The saved distance was not recalculated.",
    );
    expect(measureProjectNote({ fromX: 0, fromZ: 0, toX: 3, toZ: 4 } as never, [lookout])).toBeNull();
    storage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 3, toZ: 4, linkedProjectId: "p1", linkedProjectPlacementY: 1.5,
    }));
    expect(readMeasure(storage)?.linkedProjectId).toBeUndefined();
    expect(readMeasure(storage)?.toX).toBe(3);
  });
});
