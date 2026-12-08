import { describe, expect, it } from "vitest";
import { readRoutes, replaceRoute, acceptedRouteKind, clearRoutes, linkedProjectNote, repeatedName, routeActionName, routeDimensionNote, routeKindSentence, routeLength, routeLink, routeMetadata, routeEditionNote, routeProposedHeightNote, routeSeedNote, routeSummary, routeVersionNote, lengthTradeoff, linkedSiteMoveNote, markerRouteEndNote, markerSitePointNote, markerWaypointNote, routeSitePointEndNote, routeSitePointWaypointNote, routeSameEndsLeaveNote, routeWaypointEndNote, routePlacementElevationMatchNote, routeProjectMarkerNote, routeMissingMarkerProjectNote, routeMeasureProjectNote, routeMissingMeasureProjectNote, routePlacementElevationNote, measureMarkerNote, measureSitePointNote, measureWaypointMarkerNote, measureRouteEndsNote, measureRouteEndWaypointNote, measureRouteWaypointEndNote, measureRouteWaypointNote, measureSitePointWaypointNote, linkedSiteNote, missingLinkedProjectNote, routeMissingLocalProjectNote, missingLinkedSiteNote, routeMissingListedSiteNote, routeMissingListedSitePointNote, routeUnlistedSiteNote, routeMovedListedSiteNote, routeMatchedListedSiteNote, routeEndOffListedSiteNote, routeEndOnListedSiteNote, routeWaypointOffListedSiteNote, routeWaypointOnListedSiteNote, listedSiteMissingRouteNote, listedSiteLinkedRouteNote, listedSiteMissingRouteEndNote, listedSiteLinkedRouteEndNote, listedSiteMissingRouteWaypointNote, listedSiteLinkedRouteWaypointNote, routeMissingWaypointNote, routePresentWaypointNote, routeMissingKindNote, routePresentKindNote, routeMissingElevationNote, missingLinkedSitePointNote, missingRouteProjectPlacementNote, routeMissingWorkspacePlacementNote, missingRouteDimensionNote, routeMissingWorkspaceDimensionNote, routeMissingWorkspaceSeedNote, missingRouteEditionNote, routeMissingWorkspaceEditionNote, missingRouteElevationNote, missingRouteKindNote, missingRouteSeedNote, missingRouteVersionNote, routeMissingWorkspaceVersionNote, missingRouteWaypointNote, shortestHorizontal, shortestLengthSentence, writeRoutes, type SimulatedRoute } from "./routes";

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

function widen<T>(value: T): T {
  return value;
}

describe("simulated routes", () => {
  it("adds a waypoint to the horizontal length", () => {
    expect(routeLength(widen({ fromX: 0, fromZ: 0, toX: 3, toZ: 0, proposedY: 70 }))).toBe(3);
    expect(routeSummary({
      id: "a", name: "Direct", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated", proposedY: 70,
    })).toBe("Direct: length 3. Proposed Y 70. Ground elevation is unknown.");
    expect(routeProposedHeightNote(70, "Overworld")).toBeNull();
    expect(routeProposedHeightNote(200, "Nether")).toBe(
      "The saved proposed elevation is outside this dimension. The length was not recalculated.",
    );
    expect(routeLength({ fromX: 0, fromZ: 0, toX: 3, toZ: 0 })).toBe(3);
    expect(routeLength({ fromX: 0, fromZ: 0, toX: 3, toZ: 0, waypointX: 0, waypointZ: 4 })).toBe(9);
    expect(routeSummary({
      id: "b", name: "Bent", fromX: 0, fromZ: 0, toX: 3, toZ: 0, waypointX: 0, waypointZ: 4, origin: "simulated",
    })).toBe("Bent: length 9. Includes one waypoint. Elevation unknown.");
    const bentCopy = JSON.parse(routeMetadata({
      id: "b", name: "Bent", fromX: 0, fromZ: 0, toX: 3, toZ: 0, waypointX: 0, waypointZ: 4, origin: "simulated",
    })) as Record<string, unknown>;
    expect(bentCopy.waypointX).toBe(0);
    expect(bentCopy.waypointZ).toBe(4);
    expect(bentCopy.terrain).toBeUndefined();
    expect(routeKindSentence("bridge")).toBe("Kind: bridge. The length stays horizontal. Not a built route.");
    expect(routeKindSentence(undefined)).toBeNull();
    expect(acceptedRouteKind("canal")).toBeUndefined();
    expect(routeDimensionNote(undefined, "Nether")).toBeNull();
    expect(routeDimensionNote("Overworld", "Overworld")).toBeNull();
    expect(routeDimensionNote("Overworld", "Nether")).toBe(
      "This route was saved for a different dimension. The length was not recalculated.",
    );
    const copied = JSON.parse(routeMetadata({
      id: "a", name: "Direct", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated", kind: "bridge", dimension: "Overworld",
    })) as Record<string, unknown>;
    expect(copied).toEqual({
      name: "Direct",
      fromX: 0,
      fromZ: 0,
      toX: 3,
      toZ: 0,
      origin: "simulated",
      kind: "bridge",
      dimension: "Overworld",
    });
    expect(copied.terrain).toBeUndefined();
    const proposed = JSON.parse(routeMetadata({
      id: "a", name: "Direct", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated", proposedY: 70,
    })) as Record<string, unknown>;
    expect(proposed.proposedY).toBe(70);
    expect(proposed.terrain).toBeUndefined();
    const linked = JSON.parse(routeMetadata({
      id: "a", name: "Direct", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated",
      linkedSiteId: "ground-66", linkedSiteX: 0, linkedSiteZ: 0,
    })) as Record<string, unknown>;
    expect(linked.linkedSiteId).toBe("ground-66");
    expect(linked.linkedSiteX).toBe(0);
    expect(linked.linkedSiteZ).toBe(0);
    expect(linked.terrain).toBeUndefined();
  });

  it("picks the shorter horizontal route and keeps stored integers", () => {
    const direct: SimulatedRoute = {
      id: "a", name: "Direct", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated",
    };
    const bent: SimulatedRoute = {
      id: "b", name: "Bent", fromX: 0, fromZ: 0, toX: 3, toZ: 0, waypointX: 0, waypointZ: 4, origin: "simulated",
    };
    expect(repeatedName([direct], direct)).toBe("Direct");
    expect(measureRouteEndsNote({ fromX: 0, fromZ: 0, toX: 3, toZ: 0 }, [direct])).toBe(
      "Direct uses these ends. The distance was not recalculated.",
    );
    expect(measureRouteEndsNote({ fromX: 0, fromZ: 0, toX: 3, toZ: 0 }, [direct, { ...direct, id: "c", name: "Also" }])).toBe(
      "Direct and Also use these ends. The distance was not recalculated.",
    );
    expect(measureRouteEndsNote({ fromX: 0, fromZ: 0, toX: 3, toZ: 0 }, [direct, { ...direct, id: "c", name: "Direct" }])).toBe(
      "Direct 1 and Direct 2 use these ends. The distance was not recalculated.",
    );
    expect(measureRouteEndsNote({ fromX: 3, fromZ: 0, toX: 0, toZ: 0 }, [direct])).toBeNull();
    expect(measureRouteEndsNote(null, [direct])).toBeNull();
    expect(measureRouteWaypointNote({ x: 0, z: 4 }, [bent])).toBe(
      "Bent uses this waypoint. The distance was not recalculated.",
    );
    expect(measureRouteWaypointNote({ x: 0, z: 0 }, [bent])).toBeNull();
    expect(measureRouteWaypointNote(null, [bent])).toBeNull();
    expect(measureRouteEndWaypointNote({ x: 0, z: 0 }, [direct])).toBe(
      "Direct has an end at the measured waypoint. The distance was not recalculated.",
    );
    expect(measureRouteEndWaypointNote({ x: 3, z: 0 }, [direct])).toBe(
      "Direct has an end at the measured waypoint. The distance was not recalculated.",
    );
    expect(measureRouteEndWaypointNote({ x: 1, z: 0 }, [direct])).toBeNull();
    expect(measureRouteEndWaypointNote(null, [direct])).toBeNull();
    expect(measureRouteWaypointEndNote({ fromX: 0, fromZ: 4, toX: 3, toZ: 0 }, [bent])).toBe(
      "Bent has a waypoint at a measured end. The distance was not recalculated.",
    );
    expect(measureRouteWaypointEndNote({ fromX: 0, fromZ: 0, toX: 3, toZ: 0 }, [bent])).toBeNull();
    expect(measureRouteWaypointEndNote(null, [bent])).toBeNull();
    const siteAtWaypoint = { ...bent, linkedSiteId: "ground-66", linkedSiteX: 0, linkedSiteZ: 4 };
    expect(measureSitePointWaypointNote({ x: 0, z: 4 }, [siteAtWaypoint])).toBe(
      "Bent has a saved site point at the measured waypoint. The site point was not moved.",
    );
    expect(measureSitePointWaypointNote({ x: 0, z: 0 }, [siteAtWaypoint])).toBeNull();
    expect(measureSitePointWaypointNote(null, [siteAtWaypoint])).toBeNull();
    const camp = { id: "m", name: "Camp", x: 0, z: 0 };
    expect(measureMarkerNote({ fromX: 0, fromZ: 0, toX: 3, toZ: 0 }, [camp])).toBe(
      "Camp is at a measured end. The marker was not moved.",
    );
    expect(measureMarkerNote({ fromX: 3, fromZ: 0, toX: 0, toZ: 0 }, [camp, { id: "n", name: "Lookout", x: 3, z: 0 }])).toBe(
      "Camp and Lookout are at a measured end. The markers were not moved.",
    );
    expect(measureMarkerNote({ fromX: 1, fromZ: 0, toX: 4, toZ: 0 }, [camp])).toBeNull();
    expect(measureMarkerNote(null, [camp])).toBeNull();
    expect(measureWaypointMarkerNote({ x: 0, z: 4 }, [{ id: "m", name: "Camp", x: 0, z: 4 }])).toBe(
      "Camp is at the measured waypoint. The marker was not moved.",
    );
    expect(measureWaypointMarkerNote({ x: 0, z: 4 }, [
      { id: "m", name: "Camp", x: 0, z: 4 },
      { id: "n", name: "Lookout", x: 0, z: 4 },
    ])).toBe("Camp and Lookout are at the measured waypoint. The markers were not moved.");
    expect(measureWaypointMarkerNote({ x: 1, z: 1 }, [camp])).toBeNull();
    expect(measureWaypointMarkerNote(null, [camp])).toBeNull();
    const siteOnEnd = { ...direct, linkedSiteId: "ground-66", linkedSiteX: 0, linkedSiteZ: 0 };
    expect(measureSitePointNote({ fromX: 0, fromZ: 0, toX: 3, toZ: 0 }, [siteOnEnd])).toBe(
      "Direct has a saved site point at a measured end. The site point was not moved.",
    );
    expect(measureSitePointNote({ fromX: 1, fromZ: 1, toX: 4, toZ: 0 }, [siteOnEnd])).toBeNull();
    expect(measureSitePointNote(null, [siteOnEnd])).toBeNull();
    expect(markerRouteEndNote({ id: "m", name: "Camp", x: 0, z: 0 }, [{ id: "m", name: "Camp" }], [direct])).toBe(
      "Camp is at a saved route end. The marker was not moved.",
    );
    expect(markerRouteEndNote({ id: "m", name: "Camp", x: 3, z: 0 }, [{ id: "m", name: "Camp" }], [direct])).toBe(
      "Camp is at a saved route end. The marker was not moved.",
    );
    expect(markerRouteEndNote({ id: "m", name: "Camp", x: 1, z: 0 }, [{ id: "m", name: "Camp" }], [direct])).toBeNull();
    expect(markerWaypointNote({ id: "m", name: "Camp", x: 0, z: 4 }, [{ id: "m", name: "Camp" }], [bent])).toBe(
      "Camp is at a saved waypoint. The marker was not moved.",
    );
    expect(markerWaypointNote({ id: "m", name: "Camp", x: 0, z: 0 }, [{ id: "m", name: "Camp" }], [bent])).toBeNull();
    const pointed = { ...direct, linkedSiteId: "ground-66", linkedSiteX: 1, linkedSiteZ: 2 };
    expect(markerSitePointNote({ id: "m", name: "Camp", x: 1, z: 2 }, [{ id: "m", name: "Camp" }], [pointed])).toBe(
      "Camp is at a saved site point. The marker was not moved.",
    );
    expect(markerSitePointNote({ id: "m", name: "Camp", x: 0, z: 0 }, [{ id: "m", name: "Camp" }], [pointed])).toBeNull();
    expect(routeSitePointEndNote(pointed)).toBeNull();
    expect(routeSitePointEndNote({ ...pointed, linkedSiteX: 0, linkedSiteZ: 0 })).toBe(
      "The saved site point is at an end. The site point was not moved.",
    );
    expect(routeSitePointEndNote(widen({ ...direct, linkedSiteId: "ground-66" }))).toBeNull();
    expect(routeSitePointWaypointNote({ ...bent, linkedSiteX: 0, linkedSiteZ: 4 })).toBe(
      "The saved site point is at the waypoint. The site point was not moved.",
    );
    expect(routeSitePointWaypointNote({ ...bent, linkedSiteX: 0, linkedSiteZ: 0 })).toBeNull();
    expect(routeSitePointWaypointNote(direct)).toBeNull();
    expect(routeWaypointEndNote({ ...direct, waypointX: 0, waypointZ: 0 })).toBe(
      "The saved waypoint is at an end. The length was not recalculated.",
    );
    expect(routeWaypointEndNote({ ...direct, waypointX: 3, waypointZ: 0 })).toBe(
      "The saved waypoint is at an end. The length was not recalculated.",
    );
    expect(routeWaypointEndNote(bent)).toBeNull();
    expect(routeWaypointEndNote(direct)).toBeNull();
    expect(routeSameEndsLeaveNote({ ...direct, toX: 0, toZ: 0, waypointX: 1, waypointZ: 0 })).toBe(
      "The ends are the same point. The waypoint leaves that point. The length was not recalculated.",
    );
    expect(routeLink({ ...direct, toX: 0, toZ: 0, waypointX: 1, waypointZ: 0 })).toBe("open");
    expect(routeSameEndsLeaveNote({ ...direct, toX: 0, toZ: 0 })).toBeNull();
    expect(routeSameEndsLeaveNote({ ...direct, toX: 0, toZ: 0, waypointX: 0, waypointZ: 0 })).toBeNull();
    expect(routePlacementElevationNote({ ...direct, linkedProjectId: "p", linkedProjectPlacementY: 70, proposedY: 80 })).toBe(
      "The saved proposed elevation differs from the linked project placement. The route was not changed.",
    );
    expect(routePlacementElevationNote({ ...direct, linkedProjectId: "p", linkedProjectPlacementY: 70, proposedY: 70 })).toBeNull();
    expect(routePlacementElevationMatchNote({ ...direct, linkedProjectId: "p", linkedProjectPlacementY: 70, proposedY: 70 })).toBe(
      "The saved proposed elevation matches the linked project placement. The route was not changed.",
    );
    expect(routePlacementElevationMatchNote({ ...direct, linkedProjectId: "p", linkedProjectPlacementY: 0, proposedY: 0 })).toBe(
      "The saved proposed elevation matches the linked project placement. The route was not changed.",
    );
    expect(routePlacementElevationMatchNote({ ...direct, linkedProjectId: "p", linkedProjectPlacementY: 70, proposedY: 80 })).toBeNull();
    expect(routeProjectMarkerNote({ ...direct, linkedProjectId: "p" }, [{ linkedProjectId: "p" }])).toBe(
      "The linked project is also linked from a marker. The route was not changed.",
    );
    expect(routeProjectMarkerNote({ ...direct, linkedProjectId: "p" }, [{ linkedProjectId: "q" }])).toBeNull();
    expect(routeProjectMarkerNote(direct, [{ linkedProjectId: "p" }])).toBeNull();
    expect(routeMissingMarkerProjectNote({ ...direct, linkedProjectId: "p" }, [{ linkedProjectId: "q" }])).toBe(
      "The linked project is not linked from a saved marker. The route was not changed.",
    );
    expect(routeMissingMarkerProjectNote({ ...direct, linkedProjectId: "p" }, [{ linkedProjectId: "p" }])).toBeNull();
    expect(routeMissingMarkerProjectNote({ ...direct, linkedProjectId: "p" }, [])).toBeNull();
    expect(routeMeasureProjectNote({ ...direct, linkedProjectId: "p" }, { linkedProjectId: "p" })).toBe(
      "The linked project is also linked from the measurement. The route was not changed.",
    );
    expect(routeMeasureProjectNote({ ...direct, linkedProjectId: "p" }, { linkedProjectId: "q" })).toBeNull();
    expect(routeMeasureProjectNote(direct, { linkedProjectId: "p" })).toBeNull();
    expect(routeMissingMeasureProjectNote({ ...direct, linkedProjectId: "p" }, { linkedProjectId: "q" })).toBe(
      "The linked project is not the measurement project. The route was not changed.",
    );
    expect(routeMissingMeasureProjectNote({ ...direct, linkedProjectId: "p" }, { linkedProjectId: "p" })).toBeNull();
    expect(routeMissingMeasureProjectNote(direct, { linkedProjectId: "q" })).toBeNull();
    expect(lengthTradeoff([
      { ...direct, linkedProjectId: "p" },
      { ...direct, id: "c", name: "Also", linkedProjectId: "q" },
    ], { linkedProjectId: "p" })).toBe(
      "Direct and Also have the same horizontal length. The saved linked projects differ. The saved linked projects are not all the measurement project. Construction effort is unknown.",
    );
    expect(lengthTradeoff([
      { ...direct, linkedProjectId: "p" },
      { ...direct, id: "c", name: "Also", linkedProjectId: "q" },
    ], null, [{ linkedProjectId: "p" }])).toBe(
      "Direct and Also have the same horizontal length. The saved linked projects differ. The saved linked projects are not all linked from a marker. Construction effort is unknown.",
    );
    expect(routePlacementElevationNote({ ...direct, linkedProjectId: "p", linkedProjectPlacementY: null, proposedY: 70 })).toBeNull();
    expect(routeSummary(direct, [direct, { ...direct, id: "c", name: "Direct" }])).toBe("Direct 1: length 3. Elevation unknown.");
    expect(routeSummary({ ...direct, id: "c", name: "Direct" }, [direct, { ...direct, id: "c", name: "Direct" }])).toBe("Direct 2: length 3. Elevation unknown.");
    expect(repeatedName([direct, { ...direct, id: "c", name: "Direct" }], { ...direct, id: "c", name: "Direct" })).toBe("Direct 2");
    expect(routeActionName([direct], direct, "Edit")).toBe("Edit Direct");
    expect(routeActionName([direct, { ...direct, id: "c", name: "Direct" }], direct, "Delete")).toBe("Delete Direct 1");
    expect(routeActionName([direct, { ...direct, id: "c", name: "Direct" }], { ...direct, id: "c", name: "Direct" }, "Copy")).toBe("Copy Direct 2");
    expect(shortestHorizontal([bent, direct])?.name).toBe("Direct");
    expect(shortestLengthSentence([bent, direct])).toBe(
      "Shortest horizontal length: Direct. Construction effort and scenic value are unknown.",
    );
    expect(shortestLengthSentence([direct, { ...direct, id: "c", name: "Also" }])).toBe(
      "Shortest horizontal length: Also and Direct. That tie is not a preference. Construction effort and scenic value are unknown.",
    );
    expect(shortestLengthSentence([direct, { ...direct, id: "c", name: "Direct" }])).toBe(
      "Shortest horizontal length: Direct 1 and Direct 2. That tie is not a preference. Construction effort and scenic value are unknown.",
    );
    expect(shortestLengthSentence([direct])).toBeNull();
    expect(lengthTradeoff([direct, { ...direct, id: "c", name: "Direct" }])).toBe(
      "Direct 2 and Direct 1 have the same horizontal length. Construction effort is unknown.",
    );
    expect(lengthTradeoff([direct, { ...direct, id: "c", name: "Direct", toX: 9 }])).toBe(
      "Direct 2 is 6 blocks longer than Direct 1. That difference is horizontal length only. The saved ends differ. Construction effort is unknown.",
    );
    expect(lengthTradeoff([bent, direct])).toBe(
      "Bent is 6 blocks longer than Direct. That difference is horizontal length only. The saved routes do not all include a waypoint. Construction effort is unknown.",
    );
    expect(lengthTradeoff([
      { ...direct, waypointX: 1, waypointZ: 0 },
      { ...direct, id: "c", name: "Also", waypointX: 2, waypointZ: 0 },
    ])).toBe(
      "Direct and Also have the same horizontal length. The saved waypoints differ. Construction effort is unknown.",
    );
    expect(lengthTradeoff([
      { ...direct, waypointX: 0, waypointZ: 0 },
      { ...direct, id: "c", name: "Also", waypointX: 1, waypointZ: 0 },
    ])).toBe(
      "Direct and Also have the same horizontal length. The saved waypoints differ. The saved waypoints are not all on an end. Construction effort is unknown.",
    );
    expect(lengthTradeoff([
      { ...direct, linkedSiteId: "ground-66", linkedSiteX: 0, linkedSiteZ: 0 },
      { ...direct, id: "c", name: "Also", linkedSiteId: "ground-66", linkedSiteX: 1, linkedSiteZ: 2 },
    ])).toBe(
      "Direct and Also have the same horizontal length. The saved linked site points differ. The saved site points are not all on an end. Construction effort is unknown.",
    );
    expect(lengthTradeoff([
      { ...direct, linkedSiteId: "ground-66", linkedSiteX: 1, linkedSiteZ: 0, waypointX: 1, waypointZ: 0 },
      { ...direct, id: "c", name: "Also", linkedSiteId: "ground-66", linkedSiteX: 2, linkedSiteZ: 0, waypointX: 1, waypointZ: 0 },
    ])).toBe(
      "Direct and Also have the same horizontal length. The saved linked site points differ. The saved site points are not all at the waypoint. Construction effort is unknown.",
    );
    expect(lengthTradeoff([
      { ...direct, linkedProjectId: "p", linkedProjectPlacementY: 70, proposedY: 70 },
      { ...direct, id: "c", name: "Also", linkedProjectId: "p", linkedProjectPlacementY: 70, proposedY: 80 },
    ])).toBe(
      "Direct and Also have the same horizontal length. The saved proposed elevations differ. Ground elevation stays unknown. The saved proposed elevations are not all the same as their project placements. Construction effort is unknown.",
    );
    expect(lengthTradeoff([
      { ...direct, proposedY: 70 },
      { ...direct, id: "c", name: "Also" },
    ])).toBe(
      "Direct and Also have the same horizontal length. The saved routes do not all name a proposed elevation. Ground elevation stays unknown. Construction effort is unknown.",
    );
    expect(lengthTradeoff([
      { ...direct, proposedY: 70 },
      { ...direct, id: "c", name: "Also", proposedY: 80 },
    ])).toBe(
      "Direct and Also have the same horizontal length. The saved proposed elevations differ. Ground elevation stays unknown. Construction effort is unknown.",
    );
    expect(missingLinkedProjectNote(direct, [direct, { ...direct, linkedProjectId: "p1" }])).toBe(
      "No linked project is saved. The saved ends stay.",
    );
    expect(routeMissingLocalProjectNote([{ linkedProjectId: undefined }], [{ id: "p" }])).toBe(
      "A saved route has no linked project. The routes were not changed.",
    );
    expect(routeMissingLocalProjectNote([{ linkedProjectId: "p" }], [{ id: "p" }])).toBeNull();
    expect(routeMissingLocalProjectNote([], [{ id: "p" }])).toBeNull();
    expect(routeMissingLocalProjectNote([{ linkedProjectId: undefined }], [])).toBeNull();
    expect(missingLinkedProjectNote(direct, [direct, { ...direct, id: "c", name: "Also" }])).toBeNull();
    expect(missingRouteProjectPlacementNote(
      { ...direct, linkedProjectId: "p1", linkedProjectPlacementY: null },
      [
        { ...direct, linkedProjectId: "p1", linkedProjectPlacementY: null },
        { ...direct, linkedProjectId: "p1", linkedProjectPlacementY: 70 },
      ],
    )).toBe("No project placement is saved. The saved ends stay.");
    expect(missingRouteProjectPlacementNote(direct, [direct, { ...direct, linkedProjectId: "p1", linkedProjectPlacementY: 70 }])).toBeNull();
    expect(routeMissingWorkspacePlacementNote([{ linkedProjectId: "p", linkedProjectPlacementY: null }], 70)).toBe(
      "A saved route has no project placement. The routes were not changed.",
    );
    expect(routeMissingWorkspacePlacementNote([{ linkedProjectId: "p", linkedProjectPlacementY: 0 }], 70)).toBeNull();
    expect(routeMissingWorkspacePlacementNote([{ linkedProjectPlacementY: null }], 70)).toBeNull();
    expect(routeMissingWorkspacePlacementNote([{ linkedProjectId: "p", linkedProjectPlacementY: null }], null)).toBeNull();
    expect(missingRouteEditionNote(direct, [direct, { ...direct, edition: "Java" }])).toBe(
      "No edition is saved. The saved ends stay.",
    );
    expect(missingRouteEditionNote(direct, [direct, { ...direct, id: "c", name: "Also" }])).toBeNull();
    expect(routeMissingWorkspaceEditionNote([direct], "Java")).toBe(
      "A saved route has no edition. The routes were not changed.",
    );
    expect(routeMissingWorkspaceEditionNote([{ ...direct, edition: "Java" }], "Java")).toBeNull();
    expect(routeMissingWorkspaceEditionNote([], "Java")).toBeNull();
    expect(routeMissingWorkspaceEditionNote([direct], null)).toBeNull();
    expect(missingRouteVersionNote(direct, [direct, { ...direct, versionLabel: "1.21.11" }])).toBe(
      "No version is saved. The saved ends stay.",
    );
    expect(missingRouteVersionNote(direct, [direct, { ...direct, id: "c", name: "Also" }])).toBeNull();
    expect(routeMissingWorkspaceVersionNote([direct], "1.21.11")).toBe(
      "A saved route has no version. The routes were not changed.",
    );
    expect(routeMissingWorkspaceVersionNote([{ ...direct, versionLabel: "1.21.11" }], "1.21.11")).toBeNull();
    expect(routeMissingWorkspaceVersionNote([], "1.21.11")).toBeNull();
    expect(routeMissingWorkspaceVersionNote([direct], null)).toBeNull();
    expect(missingRouteSeedNote(direct, [direct, { ...direct, seed: "1" }])).toBe(
      "No seed is saved. The saved ends stay.",
    );
    expect(missingRouteSeedNote(direct, [direct, { ...direct, id: "c", name: "Also" }])).toBeNull();
    expect(routeMissingWorkspaceSeedNote([direct], "1")).toBe(
      "A saved route has no seed. The routes were not changed.",
    );
    expect(routeMissingWorkspaceSeedNote([{ ...direct, seed: "1" }], "1")).toBeNull();
    expect(routeMissingWorkspaceSeedNote([], "1")).toBeNull();
    expect(routeMissingWorkspaceSeedNote([direct], null)).toBeNull();
    expect(missingRouteDimensionNote(direct, [direct, { ...direct, dimension: "Overworld" }])).toBe(
      "No dimension is saved. The saved ends stay.",
    );
    expect(missingRouteDimensionNote(direct, [direct, { ...direct, id: "c", name: "Also" }])).toBeNull();
    expect(routeMissingWorkspaceDimensionNote([direct], "Overworld")).toBe(
      "A saved route has no dimension. The routes were not changed.",
    );
    expect(routeMissingWorkspaceDimensionNote([{ ...direct, dimension: "Overworld" }], "Overworld")).toBeNull();
    expect(routeMissingWorkspaceDimensionNote([], "Overworld")).toBeNull();
    expect(routeMissingWorkspaceDimensionNote([direct], null)).toBeNull();
    expect(missingRouteKindNote(direct, [direct, { ...direct, kind: "bridge" }])).toBe(
      "No kind is saved. The saved ends stay.",
    );
    expect(missingRouteKindNote(direct, [direct, { ...direct, id: "c", name: "Also" }])).toBeNull();
    expect(missingRouteWaypointNote(direct, [direct, { ...direct, waypointX: 0, waypointZ: 4 }])).toBe(
      "No waypoint is saved. The saved ends stay.",
    );
    expect(missingRouteWaypointNote(direct, [direct, { ...direct, id: "c", name: "Also" }])).toBeNull();
    expect(missingRouteElevationNote(direct, [direct, { ...direct, proposedY: 70 }])).toBe(
      "No proposed elevation is saved. The saved ends stay. Ground elevation stays unknown.",
    );
    expect(missingRouteElevationNote({ ...direct, proposedY: 0 }, [direct, { ...direct, proposedY: 70 }])).toBeNull();
    expect(missingRouteElevationNote(direct, [direct, { ...direct, id: "c", name: "Also" }])).toBeNull();
    expect(missingLinkedSiteNote(direct, [direct, { ...direct, linkedSiteId: "ground-66" }])).toBe(
      "No linked site is saved. The saved ends stay.",
    );
    expect(missingLinkedSiteNote(direct, [direct, { ...direct, id: "c", name: "Also" }])).toBeNull();
    expect(routeMissingListedSiteNote([{ linkedSiteId: undefined }], ["ground-66"])).toBe(
      "A saved route has no linked site. The routes were not changed.",
    );
    expect(routeMissingListedSiteNote([{ linkedSiteId: "ground-66" }], ["ground-66"])).toBeNull();
    expect(routeMissingListedSiteNote([{ linkedSiteId: undefined }], [])).toBeNull();
    expect(routeMissingListedSiteNote([], ["ground-66"])).toBeNull();
    expect(routeMissingListedSitePointNote([{ linkedSiteId: "ground-66" }], ["ground-66"])).toBe(
      "A saved route has no site point. The routes were not changed.",
    );
    expect(routeMissingListedSitePointNote([{ linkedSiteId: "ground-66", linkedSiteX: 0, linkedSiteZ: 0 }], ["ground-66"])).toBeNull();
    expect(routeMissingListedSitePointNote([{ linkedSiteX: undefined }], ["ground-66"])).toBeNull();
    expect(routeMissingListedSitePointNote([{ linkedSiteId: "ground-66" }], [])).toBeNull();
    expect(routeUnlistedSiteNote([{ linkedSiteId: "ground-66" }], ["ground-64"])).toBe(
      "A saved route names a site that is not listed. The routes were not changed.",
    );
    expect(routeUnlistedSiteNote([{ linkedSiteId: "ground-66" }], ["ground-66"])).toBeNull();
    expect(routeUnlistedSiteNote([{}], ["ground-64"])).toBeNull();
    expect(routeUnlistedSiteNote([{ linkedSiteId: "ground-66" }], [])).toBeNull();
    expect(routeMovedListedSiteNote([{ linkedSiteId: "ground-66", linkedSiteX: 4, linkedSiteZ: 0 }], [{ id: "ground-66", x: 0, z: 0 }])).toBe(
      "A saved route has a moved site. The routes were not changed.",
    );
    expect(routeMovedListedSiteNote([{ linkedSiteId: "ground-66", linkedSiteX: 0, linkedSiteZ: 0 }], [{ id: "ground-66", x: 0, z: 0 }])).toBeNull();
    expect(routeMovedListedSiteNote([{ linkedSiteId: "ground-66" }], [{ id: "ground-66", x: 0, z: 0 }])).toBeNull();
    expect(routeMovedListedSiteNote([{ linkedSiteId: "ground-66", linkedSiteX: 4, linkedSiteZ: 0 }], [])).toBeNull();
    expect(routeMatchedListedSiteNote([{ linkedSiteId: "ground-66", linkedSiteX: 0, linkedSiteZ: 0 }], [{ id: "ground-66", x: 0, z: 0 }])).toBe(
      "A saved route matches the listed site. The routes were not changed.",
    );
    expect(routeMatchedListedSiteNote([{ linkedSiteId: "ground-66", linkedSiteX: 4, linkedSiteZ: 0 }], [{ id: "ground-66", x: 0, z: 0 }])).toBeNull();
    expect(routeMatchedListedSiteNote([{ linkedSiteId: "ground-66" }], [{ id: "ground-66", x: 0, z: 0 }])).toBeNull();
    expect(routeMatchedListedSiteNote([{ linkedSiteId: "ground-66", linkedSiteX: 0, linkedSiteZ: 0 }], [])).toBeNull();
    expect(routeEndOffListedSiteNote([{ fromX: 0, fromZ: 0, toX: 3, toZ: 0 }], [{ x: 0, z: 0 }])).toBe(
      "A saved route has an end that is not at a listed site. The routes were not changed.",
    );
    expect(routeEndOffListedSiteNote([{ fromX: 0, fromZ: 0, toX: 80, toZ: 0 }], [{ x: 0, z: 0 }, { x: 80, z: 0 }])).toBeNull();
    expect(routeEndOffListedSiteNote([{ fromX: 0, fromZ: 0, toX: 3, toZ: 0 }], [])).toBeNull();
    expect(routeEndOffListedSiteNote([], [{ x: 0, z: 0 }])).toBeNull();
    expect(routeEndOnListedSiteNote([{ fromX: 0, fromZ: 0, toX: 3, toZ: 0 }], [{ x: 0, z: 0 }])).toBe(
      "A saved route has an end at a listed site. The routes were not changed.",
    );
    expect(routeEndOnListedSiteNote([{ fromX: 12, fromZ: -4, toX: 15, toZ: -4 }], [{ x: 0, z: 0 }])).toBeNull();
    expect(routeEndOnListedSiteNote([{ fromX: 0, fromZ: 0, toX: 3, toZ: 0 }], [])).toBeNull();
    expect(routeEndOnListedSiteNote([], [{ x: 0, z: 0 }])).toBeNull();
    expect(routeWaypointOffListedSiteNote([{ waypointX: 4, waypointZ: 0 }], [{ x: 0, z: 0 }])).toBe(
      "A saved route has a waypoint that is not at a listed site. The routes were not changed.",
    );
    expect(routeWaypointOffListedSiteNote([{ waypointX: 0, waypointZ: 0 }], [{ x: 0, z: 0 }])).toBeNull();
    expect(routeWaypointOffListedSiteNote([{}], [{ x: 0, z: 0 }])).toBeNull();
    expect(routeWaypointOffListedSiteNote([{ waypointX: 4, waypointZ: 0 }], [])).toBeNull();
    expect(routeWaypointOnListedSiteNote([{ waypointX: 0, waypointZ: 0 }], [{ x: 0, z: 0 }])).toBe(
      "A saved route has a waypoint at a listed site. The routes were not changed.",
    );
    expect(routeWaypointOnListedSiteNote([{ waypointX: 4, waypointZ: 0 }], [{ x: 0, z: 0 }])).toBeNull();
    expect(routeWaypointOnListedSiteNote([{}], [{ x: 0, z: 0 }])).toBeNull();
    expect(routeWaypointOnListedSiteNote([{ waypointX: 0, waypointZ: 0 }], [])).toBeNull();
    expect(listedSiteMissingRouteNote([{ linkedSiteId: "ground-66" }], ["ground-66", "ground-64"])).toBe(
      "A listed site is not linked from a saved route. The routes were not changed.",
    );
    expect(listedSiteMissingRouteNote([{ linkedSiteId: "ground-66" }], ["ground-66"])).toBeNull();
    expect(listedSiteMissingRouteNote([], ["ground-66"])).toBeNull();
    expect(listedSiteMissingRouteNote([{}], [])).toBeNull();
    expect(listedSiteLinkedRouteNote([{ linkedSiteId: "ground-66" }], ["ground-66"])).toBe(
      "A listed site is linked from a saved route. The routes were not changed.",
    );
    expect(listedSiteLinkedRouteNote([{}], ["ground-66"])).toBeNull();
    expect(listedSiteLinkedRouteNote([], ["ground-66"])).toBeNull();
    expect(listedSiteLinkedRouteNote([{ linkedSiteId: "ground-66" }], [])).toBeNull();
    expect(listedSiteMissingRouteEndNote([{ fromX: 0, fromZ: 0, toX: 3, toZ: 0 }], [{ x: 0, z: 0 }, { x: 80, z: 0 }])).toBe(
      "A listed site is not at a saved route end. The routes were not changed.",
    );
    expect(listedSiteMissingRouteEndNote([{ fromX: 0, fromZ: 0, toX: 80, toZ: 0 }], [{ x: 0, z: 0 }, { x: 80, z: 0 }])).toBeNull();
    expect(listedSiteMissingRouteEndNote([], [{ x: 0, z: 0 }])).toBeNull();
    expect(listedSiteMissingRouteEndNote([{ fromX: 0, fromZ: 0, toX: 3, toZ: 0 }], [])).toBeNull();
    expect(listedSiteLinkedRouteEndNote([{ fromX: 0, fromZ: 0, toX: 3, toZ: 0 }], [{ x: 0, z: 0 }])).toBe(
      "A listed site is at a saved route end. The routes were not changed.",
    );
    expect(listedSiteLinkedRouteEndNote([{ fromX: 12, fromZ: -4, toX: 15, toZ: -4 }], [{ x: 0, z: 0 }])).toBeNull();
    expect(listedSiteLinkedRouteEndNote([], [{ x: 0, z: 0 }])).toBeNull();
    expect(listedSiteLinkedRouteEndNote([{ fromX: 0, fromZ: 0, toX: 3, toZ: 0 }], [])).toBeNull();
    expect(listedSiteMissingRouteWaypointNote([{ waypointX: 4, waypointZ: 0 }], [{ x: 0, z: 0 }])).toBe(
      "A listed site is not at a saved waypoint. The routes were not changed.",
    );
    expect(listedSiteMissingRouteWaypointNote([{ waypointX: 0, waypointZ: 0 }], [{ x: 0, z: 0 }])).toBeNull();
    expect(listedSiteMissingRouteWaypointNote([], [{ x: 0, z: 0 }])).toBeNull();
    expect(listedSiteMissingRouteWaypointNote([{}], [])).toBeNull();
    expect(listedSiteLinkedRouteWaypointNote([{ waypointX: 0, waypointZ: 0 }], [{ x: 0, z: 0 }])).toBe(
      "A listed site is at a saved waypoint. The routes were not changed.",
    );
    expect(listedSiteLinkedRouteWaypointNote([{ waypointX: 4, waypointZ: 0 }], [{ x: 0, z: 0 }])).toBeNull();
    expect(listedSiteLinkedRouteWaypointNote([], [{ x: 0, z: 0 }])).toBeNull();
    expect(listedSiteLinkedRouteWaypointNote([{ waypointX: 0, waypointZ: 0 }], [])).toBeNull();
    expect(routeMissingWaypointNote([{ fromX: 0 } as never])).toBe("A saved route has no waypoint. The routes were not changed.");
    expect(routeMissingWaypointNote([{ waypointX: 0, waypointZ: 0 }])).toBeNull();
    expect(routeMissingWaypointNote([])).toBeNull();
    expect(routePresentWaypointNote([{ waypointX: 0, waypointZ: 0 }])).toBe(
      "A saved route has a waypoint. The routes were not changed.",
    );
    expect(routePresentWaypointNote([{ fromX: 0 } as never])).toBeNull();
    expect(routePresentWaypointNote([])).toBeNull();
    expect(routeMissingKindNote([{ kind: undefined }])).toBe("A saved route has no kind. The routes were not changed.");
    expect(routeMissingKindNote([{ kind: "road" }])).toBeNull();
    expect(routeMissingKindNote([])).toBeNull();
    expect(routePresentKindNote([{ kind: "bridge" }])).toBe("A saved route has a kind. The routes were not changed.");
    expect(routePresentKindNote([{ kind: undefined }])).toBeNull();
    expect(routePresentKindNote([])).toBeNull();
    expect(routeMissingElevationNote([{ proposedY: undefined }])).toBe(
      "A saved route has no proposed elevation. The routes were not changed.",
    );
    expect(routeMissingElevationNote([{ proposedY: 0 }])).toBeNull();
    expect(routeMissingElevationNote([])).toBeNull();
    expect(missingLinkedSitePointNote(
      widen({ ...direct, linkedSiteId: "ground-66" }),
      [widen({ ...direct, linkedSiteId: "ground-66" }), widen({ ...direct, linkedSiteId: "ground-66", linkedSiteX: 0, linkedSiteZ: 0 })],
    )).toBe("No linked site point is saved. The saved ends stay.");
    expect(missingLinkedSitePointNote(direct, [direct, { ...direct, linkedSiteX: 0, linkedSiteZ: 0 }])).toBeNull();
    expect(lengthTradeoff([
      widen({ ...direct, linkedSiteId: "ground-66" }),
      { ...direct, id: "c", name: "Also" },
    ])).toBe(
      "Direct and Also have the same horizontal length. The saved linked sites differ. Construction effort is unknown.",
    );
    expect(lengthTradeoff([
      { ...direct, linkedSiteId: "ground-66", linkedSiteX: 0, linkedSiteZ: 0 },
      { ...direct, id: "c", name: "Also", linkedSiteId: "ground-66", linkedSiteX: 1, linkedSiteZ: 0 },
    ])).toBe(
      "Direct and Also have the same horizontal length. The saved linked site points differ. The saved site points are not all on an end. Construction effort is unknown.",
    );
    expect(lengthTradeoff([
      { ...direct, linkedSiteId: "ground-66" },
      { ...direct, id: "c", name: "Also", linkedSiteId: "ground-66", linkedSiteX: 0, linkedSiteZ: 0 },
    ])).toBe(
      "Direct and Also have the same horizontal length. Construction effort is unknown.",
    );
    expect(lengthTradeoff([
      { ...direct, linkedProjectId: "p1" },
      { ...direct, id: "c", name: "Also" },
    ])).toBe(
      "Direct and Also have the same horizontal length. The saved linked projects differ. Construction effort is unknown.",
    );
    expect(lengthTradeoff([
      { ...direct, linkedProjectId: "p1", linkedProjectPlacementY: 70 },
      { ...direct, id: "c", name: "Also", linkedProjectId: "p1", linkedProjectPlacementY: null },
    ])).toBe(
      "Direct and Also have the same horizontal length. The saved linked project placements differ. Construction effort is unknown.",
    );
    expect(lengthTradeoff([
      { ...direct, linkedProjectId: "p1", linkedProjectPlacementY: 70 },
      { ...direct, id: "c", name: "Also", linkedProjectId: "p1", linkedProjectPlacementY: 70 },
    ])).toBe(
      "Direct and Also have the same horizontal length. Construction effort is unknown.",
    );
    expect(lengthTradeoff([direct, { ...direct, id: "c", name: "Also" }])).toBe(
      "Direct and Also have the same horizontal length. Construction effort is unknown.",
    );
    expect(lengthTradeoff([
      direct,
      { ...direct, id: "c", name: "Also", fromX: 1, toX: 4 },
    ])).toBe(
      "Direct and Also have the same horizontal length. The saved ends differ. Construction effort is unknown.",
    );
    expect(lengthTradeoff([
      { ...direct, seed: "1" },
      { ...direct, id: "c", name: "Also", seed: "2" },
    ])).toBe(
      "Direct and Also have the same horizontal length. The saved seeds differ. Construction effort is unknown.",
    );
    expect(lengthTradeoff([
      { ...direct, dimension: "Overworld" },
      { ...direct, id: "c", name: "Also", dimension: "Nether" },
    ])).toBe(
      "Direct and Also have the same horizontal length. The saved dimensions differ. Construction effort is unknown.",
    );
    expect(lengthTradeoff([
      { ...direct, edition: "Java" },
      { ...direct, id: "c", name: "Also", edition: "Bedrock" },
    ])).toBe(
      "Direct and Also have the same horizontal length. The saved editions differ. Construction effort is unknown.",
    );
    expect(lengthTradeoff([
      { ...direct, versionLabel: "1.21.11" },
      { ...direct, id: "c", name: "Also", versionLabel: "26.3" },
    ])).toBe(
      "Direct and Also have the same horizontal length. The saved versions differ. Construction effort is unknown.",
    );
    expect(lengthTradeoff([
      { ...direct, kind: "road" },
      { ...direct, id: "c", name: "Also", kind: "bridge" },
    ])).toBe(
      "Direct and Also have the same horizontal length. The saved kinds differ. Construction effort is unknown.",
    );
    expect(lengthTradeoff([
      direct,
      { ...direct, id: "c", name: "Also" },
      { ...direct, id: "e", name: "Third" },
    ])).toBe(
      "All 3 saved routes have the same horizontal length. Construction effort is unknown.",
    );
    expect(lengthTradeoff([direct])).toBeNull();
    expect(lengthTradeoff([
      direct,
      bent,
      { ...direct, id: "d", name: "Far", toX: 12 },
    ])).toBe(
      "3 saved routes were compared. Far is 9 blocks longer than Direct. That difference is horizontal length only. The saved ends differ. The saved routes do not all include a waypoint. Construction effort is unknown.",
    );
    const storage = memoryStorage();
    writeRoutes(storage, [direct]);
    storage.setItem("3dmc.routes.v1", JSON.stringify([
      direct,
      { id: "bad", name: "Bad", fromX: 1.5, fromZ: 0, toX: 2, toZ: 0, origin: "actual" },
      { id: "half", name: "Half", fromX: 0, fromZ: 0, toX: 1, toZ: 0, waypointX: 1, origin: "simulated" },
    ]));
    expect(readRoutes(storage)).toEqual([direct]);
    storage.setItem("3dmc.routes.v1", JSON.stringify([direct, { ...direct, id: "far", name: "Far", toX: 30_000_001 }]));
    expect(readRoutes(storage)).toEqual([direct]);
    storage.setItem("3dmc.routes.v1", JSON.stringify([
      { ...direct, name: "a".repeat(81) },
    ]));
    expect(readRoutes(storage)).toEqual([]);
    writeRoutes(storage, [{ ...direct, kind: "bridge" }]);
    expect(readRoutes(storage)[0]?.kind).toBe("bridge");
    storage.setItem("3dmc.routes.v1", JSON.stringify([{ ...direct, kind: "canal" }]));
    expect(readRoutes(storage)[0]?.kind).toBeUndefined();
    storage.setItem("3dmc.routes.v1", JSON.stringify([{ ...direct, dimension: "Overworld" }]));
    expect(readRoutes(storage)[0]?.dimension).toBe("Overworld");
    storage.setItem("3dmc.routes.v1", JSON.stringify([{ ...direct, dimension: "other" }]));
    expect(readRoutes(storage)[0]?.dimension).toBeUndefined();
    storage.setItem("3dmc.routes.v1", JSON.stringify([{ ...direct, dimension: "Overworld", proposedY: 70 }]));
    expect(readRoutes(storage)[0]?.proposedY).toBe(70);
    storage.setItem("3dmc.routes.v1", JSON.stringify([{ ...direct, dimension: "Nether", proposedY: 200 }]));
    expect(readRoutes(storage)[0]?.proposedY).toBeUndefined();
    expect(readRoutes(storage)[0]?.id).toBe("a");
    writeRoutes(storage, [direct]);
    clearRoutes(storage);
    expect(readRoutes(storage)).toEqual([]);
  });

  it("replaces one route and leaves an unknown id untouched", () => {
    const direct: SimulatedRoute = {
      id: "a", name: "Direct", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated",
    };
    const longer: SimulatedRoute = { ...direct, toX: 6 };
    expect(replaceRoute([direct], longer)).toEqual([longer]);
    expect(replaceRoute([direct], { ...longer, id: "missing" })).toEqual([direct]);
  });

  it("keeps a same-point route and calls the link infeasible", () => {
    const stuck: SimulatedRoute = {
      id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 0, toZ: 0, origin: "simulated",
    };
    const loop: SimulatedRoute = { ...stuck, waypointX: 1, waypointZ: 0 };
    expect(routeLink(stuck)).toBe("infeasible");
    expect(routeLink(loop)).toBe("open");
    expect(routeSummary(stuck)).toBe("Path: length 0. Elevation unknown. Infeasible link. The ends are the same point.");
    expect(routeLength(stuck)).toBe(0);
  });

  it("keeps a linked site id and names a missing site", () => {
    const linked: SimulatedRoute = {
      id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, linkedSiteId: "ground-66", origin: "simulated",
    };
    const storage = memoryStorage();
    writeRoutes(storage, [linked, { ...linked, id: "b", linkedSiteId: "other" }]);
    expect(readRoutes(storage).map((route) => route.linkedSiteId)).toEqual(["ground-66", undefined]);
    writeRoutes(storage, [{ ...linked, seed: "1" }]);
    expect(readRoutes(storage)[0]?.seed).toBe("1");
    expect(routeVersionNote("1.21.11", "26.3")).toBe("This route was saved for a different version. The length was not recalculated.");
    expect(routeVersionNote(undefined, "26.3")).toBeNull();
    expect(routeEditionNote("Java", "Bedrock")).toBe("This route was saved for a different edition. The length was not recalculated.");
    expect(routeEditionNote(undefined, "Bedrock")).toBeNull();
    expect(routeSeedNote("1", "2")).toBe("This route was saved for a different seed. The length was not recalculated.");
    expect(routeSeedNote(undefined, "2")).toBeNull();
    expect(linkedSiteNote("ground-66", ["ground-66"])).toBe("Linked to ground-66.");
    expect(linkedSiteNote("ground-66", [])).toBe("Linked site ground-66 is not in the current list.");
  });

  it("flags a moved linked site and keeps the stored ends", () => {
    const linked: SimulatedRoute = {
      id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, linkedSiteId: "ground-66", linkedSiteX: 0, linkedSiteZ: 0, origin: "simulated",
    };
    const storage = memoryStorage();
    writeRoutes(storage, [linked, { ...linked, id: "b", linkedSiteX: 1.5 }]);
    const stored = readRoutes(storage);
    expect(stored[0]).toMatchObject({ fromX: 0, toX: 3, linkedSiteX: 0, linkedSiteZ: 0 });
    expect(stored[1].linkedSiteX).toBeUndefined();
    expect(linkedSiteMoveNote(linked, { x: 0, z: 0 })).toBeNull();
    expect(linkedSiteMoveNote(linked, { x: 16, z: 0 })).toBe("Linked site moved. The saved ends were not changed.");
    const lookout = { id: "p1", name: "Lookout", placementY: 70 };
    const linkedProject = { ...linked, linkedProjectId: "p1", linkedProjectPlacementY: 70 };
    expect(linkedProjectNote(linkedProject, [lookout])).toBe("Linked to Lookout. placement Y 70. The saved ends stay.");
    expect(linkedProjectNote(linkedProject, [{ ...lookout, placementY: 80 }])).toBe("Linked project placement changed. The saved ends were not changed.");
    expect(linkedProjectNote(linkedProject, [])).toBe("Linked project is not in the current list. The saved ends were not changed.");
    expect(linkedProjectNote(linked, [lookout])).toBeNull();
    expect(linkedProject.fromX).toBe(0);
    expect(linkedProject.toX).toBe(3);
    expect(linkedSiteMoveNote(linked, null)).toBeNull();
  });
});
