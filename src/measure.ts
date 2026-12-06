import { signedSeed } from "./biomeGrid";
import type { Dimension } from "./catalog";
import type { WorkspaceEdition, WorkspaceVersion } from "./workspace";
import { withinAnyVerticalWorld, withinHorizontalWorld, withinVerticalWorld } from "./worldBounds";

/** Horizontal distance on a simulated plan. This is not a path through a world. */
export function horizontalDistance(fromX: number, fromZ: number, toX: number, toZ: number): number {
  return Math.hypot(toX - fromX, toZ - fromZ);
}

const chunkSize = 16;

/** Minecraft chunk index. Negative blocks use the floor, so -1 is chunk -1. */
export function chunkIndex(block: number): number {
  return Math.floor(block / chunkSize);
}

export function chunkLabel(x: number, z: number): string {
  return `Chunk ${chunkIndex(x)}, ${chunkIndex(z)}. Not a generated chunk.`;
}

export function chunkSpan(
  fromX: number,
  fromZ: number,
  toX: number,
  toZ: number,
  waypointX?: number,
  waypointZ?: number,
): string {
  const ends = `From chunk ${chunkIndex(fromX)}, ${chunkIndex(fromZ)} to chunk ${chunkIndex(toX)}, ${chunkIndex(toZ)}.`;
  const through = waypointX === undefined || waypointZ === undefined
    ? ""
    : ` Through chunk ${chunkIndex(waypointX)}, ${chunkIndex(waypointZ)}.`;
  return `${ends}${through} Not a generated chunk.`;
}

/** Neither a proposed profile nor the ground under it is known on this fixture. */
export const elevationDistinction = "Proposed elevation is unknown. Ground elevation is unknown.";

/** A labelled span. Clearance is not known, so it is not reported as a number. */
export const handWrittenBridge = { fromX: 0, fromZ: 0, toX: 16, toZ: 0 } as const;

export function bridgeSpanSentence(
  bridge: { fromX: number; fromZ: number; toX: number; toZ: number } = handWrittenBridge,
  proposedClearance?: number,
): string {
  const span = horizontalDistance(bridge.fromX, bridge.fromZ, bridge.toX, bridge.toZ);
  const clearance = proposedClearance === undefined
    ? "Clearance is unknown."
    : `Proposed clearance ${proposedClearance}. Not a measured clearance.`;
  return `Hand-written bridge from ${bridge.fromX}, ${bridge.fromZ} to ${bridge.toX}, ${bridge.toZ}. Span ${span}. ${clearance} Not a built route.`;
}

/** Horizontal length only. Excavation is not known and is not filled in. */
export const handWrittenTunnel = { fromX: 0, fromZ: 0, toX: 8, toZ: 0 } as const;

export function tunnelLengthSentence(
  tunnel: { fromX: number; fromZ: number; toX: number; toZ: number } = handWrittenTunnel,
  proposedExcavation?: number,
): string {
  const length = horizontalDistance(tunnel.fromX, tunnel.fromZ, tunnel.toX, tunnel.toZ);
  const excavation = proposedExcavation === undefined
    ? "Excavation is unknown."
    : `Proposed excavation ${proposedExcavation}. Not a measured excavation.`;
  return `Hand-written tunnel from ${tunnel.fromX}, ${tunnel.fromZ} to ${tunnel.toX}, ${tunnel.toZ}. Length ${length}. ${excavation} Not a built route.`;
}

type RailPoint = { x: number; z: number };

/** One block along X or Z. A diagonal step is not a connection. */
function cardinalRail(from: RailPoint, to: RailPoint): boolean {
  const dx = Math.abs(to.x - from.x);
  const dz = Math.abs(to.z - from.z);
  return (dx === 1 && dz === 0) || (dx === 0 && dz === 1);
}

/** Straight shares one axis. One axis change is a turn. Anything else is not this fixture. */
export function railStepKind(points: readonly RailPoint[]): "straight" | "turn" | "invalid" {
  if (points.length < 2) return "invalid";
  let turns = 0;
  let previousAxis: "x" | "z" | null = null;
  for (let index = 1; index < points.length; index += 1) {
    const from = points[index - 1];
    const to = points[index];
    if (!cardinalRail(from, to)) return "invalid";
    const axis = to.x === from.x ? "z" : "x";
    if (previousAxis !== null && axis !== previousAxis) turns += 1;
    previousAxis = axis;
  }
  if (turns === 0) return "straight";
  if (turns === 1) return "turn";
  return "invalid";
}

function railWord(kind: "straight" | "turn" | "invalid"): string {
  if (kind === "straight") return "straight";
  if (kind === "turn") return "one turn";
  return "not a rail connection";
}

/** Three labelled steps. This is not a placed Minecraft rail. */
export function railFixtureSentence(): string {
  const straight = railWord(railStepKind([{ x: 0, z: 0 }, { x: 1, z: 0 }]));
  const turn = railWord(railStepKind([{ x: 0, z: 0 }, { x: 1, z: 0 }, { x: 1, z: 1 }]));
  const diagonal = railWord(railStepKind([{ x: 0, z: 0 }, { x: 1, z: 1 }]));
  return `Hand-written rails. 0, 0 to 1, 0 is ${straight}. 0, 0 then 1, 0 then 1, 1 is ${turn}. 0, 0 to 1, 1 is ${diagonal}. Not a placed rail.`;
}

export type SavedMeasure = {
  fromX: number;
  fromZ: number;
  toX: number;
  toZ: number;
  waypointX?: number;
  waypointZ?: number;
  /** Intermediary points in order. Present only when there are two or more. The first is also waypointX and waypointZ. */
  waypoints?: { x: number; z: number }[];
  seed?: string;
  edition?: WorkspaceEdition;
  versionLabel?: WorkspaceVersion;
  dimension?: Dimension;
  proposedY?: number;
  linkedProjectId?: string;
  linkedProjectPlacementY?: number | null;
};

const measureKey = "3dmc.measure.v1";

function storedInteger(value: unknown): number | undefined {
  return typeof value === "number" && Number.isInteger(value) ? value : undefined;
}

/** A completed horizontal measurement. A missing or malformed record is not a distance. */
export function readMeasure(storage: Storage): SavedMeasure | null {
  try {
    const raw = storage.getItem(measureKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SavedMeasure>;
    const fromX = storedInteger(parsed.fromX);
    const fromZ = storedInteger(parsed.fromZ);
    const toX = storedInteger(parsed.toX);
    const toZ = storedInteger(parsed.toZ);
    if (fromX === undefined || fromZ === undefined || toX === undefined || toZ === undefined) return null;
    if (!withinHorizontalWorld(fromX, fromZ) || !withinHorizontalWorld(toX, toZ)) return null;
    const waypointX = storedInteger(parsed.waypointX);
    const waypointZ = storedInteger(parsed.waypointZ);
    const listed = storedWaypointList(parsed.waypoints);
    if (!listed && waypointX !== undefined && waypointZ !== undefined && !withinHorizontalWorld(waypointX, waypointZ)) return null;
    const waypoint = listed
      ? { waypointX: listed[0].x, waypointZ: listed[0].z, waypoints: listed }
      : waypointX !== undefined && waypointZ !== undefined && withinHorizontalWorld(waypointX, waypointZ)
        ? { waypointX, waypointZ }
        : {};
    const seed = typeof parsed.seed === "string" ? signedSeed(parsed.seed) ?? undefined : undefined;
    const edition = parsed.edition === "Java" || parsed.edition === "Bedrock" ? parsed.edition : undefined;
    const versionLabel = parsed.versionLabel === "1.21.11" || parsed.versionLabel === "26.3" ? parsed.versionLabel : undefined;
    const dimension = parsed.dimension === "Overworld" || parsed.dimension === "Nether" || parsed.dimension === "End"
      ? parsed.dimension
      : undefined;
    const proposedY = storedInteger(parsed.proposedY);
    const proposedFits = proposedY !== undefined && (dimension ? withinVerticalWorld(proposedY, dimension) : withinAnyVerticalWorld(proposedY));
    const linkedProjectId = typeof parsed.linkedProjectId === "string" && parsed.linkedProjectId.length > 0 ? parsed.linkedProjectId : undefined;
    const storedPlacement = parsed.linkedProjectPlacementY;
    const parsedPlacement = storedInteger(storedPlacement);
    const linkedPlacement = storedPlacement === null || storedPlacement === undefined
      ? null
      : parsedPlacement !== undefined && withinAnyVerticalWorld(parsedPlacement) ? parsedPlacement : undefined;
    const projectLink = linkedProjectId && linkedPlacement !== undefined
      ? { linkedProjectId, linkedProjectPlacementY: linkedPlacement }
      : {};
    return {
      fromX,
      fromZ,
      toX,
      toZ,
      ...waypoint,
      ...(seed ? { seed } : {}),
      ...(edition ? { edition } : {}),
      ...(versionLabel ? { versionLabel } : {}),
      ...(dimension ? { dimension } : {}),
      ...(proposedFits ? { proposedY } : {}),
      ...projectLink,
    };
  } catch {
    return null;
  }
}

export function writeMeasure(storage: Storage, measure: SavedMeasure): void {
  storage.setItem(measureKey, JSON.stringify(measure));
}

/** Removes the saved measurement from this browser. It was not a Minecraft path. */
export function clearMeasure(storage: Storage): void {
  storage.removeItem(measureKey);
}

/** Two or more valid intermediary points. A shorter or malformed list is not stored. */
function storedWaypointList(value: unknown): { x: number; z: number }[] | undefined {
  if (!Array.isArray(value) || value.length < 2) return undefined;
  const points: { x: number; z: number }[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") return undefined;
    const x = storedInteger((item as { x?: unknown }).x);
    const z = storedInteger((item as { z?: unknown }).z);
    if (x === undefined || z === undefined || !withinHorizontalWorld(x, z)) return undefined;
    points.push({ x, z });
  }
  return points;
}

export function measuredLength(measure: SavedMeasure): number {
  return planLength(measuredPoints(measure));
}

/** Start, intermediary points, then the end. The first saved waypoint stays the single-waypoint field. */
export function measuredPoints(measure: Pick<SavedMeasure, "fromX" | "fromZ" | "toX" | "toZ" | "waypointX" | "waypointZ" | "waypoints">): { x: number; z: number }[] {
  const points = [{ x: measure.fromX, z: measure.fromZ }];
  if (measure.waypoints && measure.waypoints.length >= 2) points.push(...measure.waypoints);
  else if (measure.waypointX !== undefined && measure.waypointZ !== undefined) points.push({ x: measure.waypointX, z: measure.waypointZ });
  points.push({ x: measure.toX, z: measure.toZ });
  return points;
}

export function measureWaypointCount(measure: Pick<SavedMeasure, "waypointX" | "waypointZ" | "waypoints">): number {
  if (measure.waypoints && measure.waypoints.length >= 2) return measure.waypoints.length;
  return measure.waypointX !== undefined && measure.waypointZ !== undefined ? 1 : 0;
}

/** The saved horizontal distance. A waypoint is named and is not a path. */
export function measureDistanceSentence(distance: number, hasWaypoint: boolean): string {
  return hasWaypoint ? `Distance ${distance}. Includes one waypoint.` : `Distance ${distance}`;
}

/** Two or more waypoints are counted. One waypoint keeps the existing sentence. */
export function measureWaypointCountSentence(distance: number, count: number): string {
  if (count > 1) return `Distance ${distance}. Includes ${count} waypoints.`;
  return measureDistanceSentence(distance, count === 1);
}

/** Same ends with no distinct waypoint. The distance stays. This is not a path. */
export function measureSamePoint(measure: Pick<SavedMeasure, "fromX" | "fromZ" | "toX" | "toZ" | "waypointX" | "waypointZ">): string | null {
  const sameEnds = measure.fromX === measure.toX && measure.fromZ === measure.toZ;
  const leaves = measure.waypointX !== undefined && measure.waypointZ !== undefined
    && (measure.waypointX !== measure.fromX || measure.waypointZ !== measure.fromZ);
  if (!sameEnds || leaves) return null;
  return "The ends are the same point. This is not a path.";
}

/** A saved waypoint at a measured end is named. The distance stays. */
export function measureWaypointEndNote(
  waypoint: { x: number; z: number } | null,
  ends: { fromX: number; fromZ: number; toX: number; toZ: number } | null,
): string | null {
  if (!waypoint || !ends) return null;
  const hit = (waypoint.x === ends.fromX && waypoint.z === ends.fromZ)
    || (waypoint.x === ends.toX && waypoint.z === ends.toZ);
  if (!hit) return null;
  return "The saved waypoint is at an end. The distance was not recalculated.";
}

/** Same ends with a waypoint that leaves that point stay saved. The distance stays. */
export function measureSameEndsLeaveNote(
  ends: { fromX: number; fromZ: number; toX: number; toZ: number } | null,
  waypoint: { x: number; z: number } | null,
): string | null {
  if (!ends || !waypoint) return null;
  const sameEnds = ends.fromX === ends.toX && ends.fromZ === ends.toZ;
  const leaves = waypoint.x !== ends.fromX || waypoint.z !== ends.fromZ;
  if (!sameEnds || !leaves) return null;
  return "The ends are the same point. The waypoint leaves that point. The distance was not recalculated.";
}

/** A saved measurement keeps its distance when the dimension changes. A missing dimension is not a difference. */
export function measureDimensionNote(saved: Dimension | undefined, current: Dimension): string | null {
  if (!saved || saved === current) return null;
  return "This measurement was saved for a different dimension. The distance was not recalculated.";
}

/** A saved measurement with no dimension says so when the workspace has a dimension. The distance stays. */
export function measureMissingDimensionNote(
  saved: string | undefined,
  current: string | null,
  savedMeasure: boolean,
): string | null {
  if (!savedMeasure || saved || !current) return null;
  return "No dimension is saved. The distance was not recalculated.";
}

/** A named proposal is not ground. A missing proposal stays unknown. */
export function measureElevationSentence(proposedY: number | undefined): string {
  if (proposedY === undefined) return "Elevation is unknown.";
  return `Proposed Y ${proposedY}. Ground elevation is unknown.`;
}

/** Names a density sample only at a measured end it covers. The distance stays horizontal. */
export function measuredEndGroundSentence(
  from: { x: number; z: number } | null,
  to: { x: number; z: number } | null,
  samples: readonly { x: string; z: string; y: string }[],
  showCoordinates: boolean,
  untouched = "The distance was not recalculated.",
): string | null {
  if (!from || !to || samples.length === 0) return null;
  const yAt = (point: { x: number; z: number }) => samples.find((sample) => Number(sample.x) === point.x && Number(sample.z) === point.z)?.y;
  const fromY = yAt(from);
  const toY = yAt(to);
  if (fromY === undefined && toY === undefined) return null;
  const end = (label: string, y: string | undefined) => {
    if (y === undefined) return `${label} ground Y is unknown.`;
    return showCoordinates ? `${label} ground Y ${y}. Approximate.` : `${label} ground Y is approximate.`;
  };
  return `${end("Start", fromY)} ${end("End", toY)} Not a validated surface. ${untouched}`;
}

/** Names a density sample only at a waypoint it covers. The distance stays horizontal. */
export function measuredWaypointGroundSentence(
  points: readonly { x: number; z: number }[],
  samples: readonly { x: string; z: string; y: string }[],
  showCoordinates: boolean,
  untouched = "The distance was not recalculated.",
): string | null {
  if (points.length === 0 || samples.length === 0) return null;
  const parts = points.flatMap((point, index) => {
    const y = samples.find((sample) => Number(sample.x) === point.x && Number(sample.z) === point.z)?.y;
    if (y === undefined) return [];
    const label = points.length === 1 ? "Waypoint" : `Waypoint ${index + 1}`;
    return [showCoordinates ? `${label} ground Y ${y}. Approximate.` : `${label} ground Y is approximate.`];
  });
  if (parts.length === 0) return null;
  return `${parts.join(" ")} Not a validated surface. ${untouched}`;
}

/** Names a density sample only at a saved plan column it covers. Other columns stay unnamed. */
export function planColumnGroundSentence(
  points: readonly { label: string; x: number; z: number }[],
  samples: readonly { x: string; z: string; y: string }[],
  showCoordinates: boolean,
  lead: string,
  untouched: string,
): string | null {
  if (points.length === 0 || samples.length === 0) return null;
  const parts = points.flatMap((point) => {
    const y = samples.find((sample) => Number(sample.x) === point.x && Number(sample.z) === point.z)?.y;
    if (y === undefined) return [];
    const height = showCoordinates ? `ground Y ${y}. Approximate.` : "ground Y is approximate.";
    return [`${point.label} ${height}`];
  });
  if (parts.length === 0) return null;
  return `${lead}: ${parts.join(" ")} Not a validated surface. ${untouched}`;
}

/** A saved proposal that does not fit the current dimension stays stored. The distance stays. */
export function measureProposedHeightNote(proposedY: number | undefined, dimension: Dimension): string | null {
  if (proposedY === undefined || withinVerticalWorld(proposedY, dimension)) return null;
  return "The saved proposed elevation is outside this dimension. The distance was not recalculated.";
}

/** A proposed elevation that differs from the linked placement is named. The distance stays. */
export function measurePlacementElevationNote(
  proposedY: number | undefined,
  link: { linkedProjectId?: string; linkedProjectPlacementY?: number | null } | null,
): string | null {
  if (!link?.linkedProjectId || proposedY === undefined || link.linkedProjectPlacementY == null) return null;
  if (proposedY === link.linkedProjectPlacementY) return null;
  return "The saved proposed elevation differs from the linked project placement. The distance was not recalculated.";
}

/** A proposed elevation that matches the linked placement is named. The distance stays. */
export function measurePlacementElevationMatchNote(
  proposedY: number | undefined,
  link: { linkedProjectId?: string; linkedProjectPlacementY?: number | null } | null,
): string | null {
  if (!link?.linkedProjectId || proposedY === undefined || link.linkedProjectPlacementY == null) return null;
  if (proposedY !== link.linkedProjectPlacementY) return null;
  return "The saved proposed elevation matches the linked project placement. The distance was not recalculated.";
}

/** A linked project that a marker also names is named. The distance stays. */
export function measureProjectMarkerNote(
  link: { linkedProjectId?: string } | null,
  markers: readonly { linkedProjectId?: string }[],
): string | null {
  if (!link?.linkedProjectId) return null;
  if (!markers.some((marker) => marker.linkedProjectId === link.linkedProjectId)) return null;
  return "The linked project is also linked from a marker. The distance was not recalculated.";
}

/** A linked project that no saved route names is named. The distance stays. */
export function measureMissingRouteProjectNote(
  link: { linkedProjectId?: string } | null,
  routes: readonly { linkedProjectId?: string }[],
): string | null {
  if (!link?.linkedProjectId || routes.length < 1) return null;
  if (routes.some((route) => route.linkedProjectId === link.linkedProjectId)) return null;
  return "The linked project is not linked from a saved route. The distance was not recalculated.";
}

/** A linked project that no saved marker names is named. The distance stays. */
export function measureMissingMarkerProjectNote(
  link: { linkedProjectId?: string } | null,
  markers: readonly { linkedProjectId?: string }[],
): string | null {
  if (!link?.linkedProjectId || markers.length < 1) return null;
  if (markers.some((marker) => marker.linkedProjectId === link.linkedProjectId)) return null;
  return "The linked project is not linked from a saved marker. The distance was not recalculated.";
}

/** A saved measurement with no project says so when a local project exists. The distance stays. */
export function measureMissingProjectNote(
  measure: { linkedProjectId?: string } | null,
  projects: readonly { id: string }[],
): string | null {
  if (!measure || measure.linkedProjectId || projects.length < 1) return null;
  return "No linked project is saved. The distance was not recalculated.";
}

/** A linked measurement with no placement says so when an elevation is applied. The distance stays. */
export function measureMissingWorkspacePlacementNote(
  measure: { linkedProjectId?: string; linkedProjectPlacementY?: number | null } | null,
  appliedPlacement: number | null,
): string | null {
  if (!measure?.linkedProjectId || measure.linkedProjectPlacementY != null || appliedPlacement == null) return null;
  return "No project placement is saved. The distance was not recalculated.";
}

/** A saved measurement end that is not at a listed site says so. The distance stays. */
export function measureEndOffListedSiteNote(
  ends: { fromX: number; fromZ: number; toX: number; toZ: number } | null,
  points: readonly { x: number; z: number }[],
): string | null {
  if (!ends || points.length < 1) return null;
  const onSite = (x: number, z: number) => points.some((point) => point.x === x && point.z === z);
  if (onSite(ends.fromX, ends.fromZ) && onSite(ends.toX, ends.toZ)) return null;
  return "A saved measurement has an end that is not at a listed site. The distance was not recalculated.";
}

/** A saved measurement end that is at a listed site says so. The distance stays. */
export function measureEndOnListedSiteNote(
  ends: { fromX: number; fromZ: number; toX: number; toZ: number } | null,
  points: readonly { x: number; z: number }[],
): string | null {
  if (!ends || points.length < 1) return null;
  const onSite = (x: number, z: number) => points.some((point) => point.x === x && point.z === z);
  if (!onSite(ends.fromX, ends.fromZ) && !onSite(ends.toX, ends.toZ)) return null;
  return "A saved measurement has an end at a listed site. The distance was not recalculated.";
}

/** A listed site that no measured end uses says so. The distance stays. */
export function listedSiteMissingMeasureEndNote(
  ends: { fromX: number; fromZ: number; toX: number; toZ: number } | null,
  points: readonly { x: number; z: number }[],
): string | null {
  if (!ends || points.length < 1) return null;
  const used = (x: number, z: number) => (ends.fromX === x && ends.fromZ === z) || (ends.toX === x && ends.toZ === z);
  if (!points.some((point) => !used(point.x, point.z))) return null;
  return "A listed site is not at a measured end. The distance was not recalculated.";
}

/** A listed site that a measured end uses says so. The distance stays. */
export function listedSiteLinkedMeasureEndNote(
  ends: { fromX: number; fromZ: number; toX: number; toZ: number } | null,
  points: readonly { x: number; z: number }[],
): string | null {
  if (!ends || points.length < 1) return null;
  const used = (x: number, z: number) => (ends.fromX === x && ends.fromZ === z) || (ends.toX === x && ends.toZ === z);
  if (!points.some((point) => used(point.x, point.z))) return null;
  return "A listed site is at a measured end. The distance was not recalculated.";
}

/** A listed site that no measured waypoint uses says so. The distance stays. */
export function listedSiteMissingMeasureWaypointNote(
  waypoint: { x: number; z: number } | null,
  points: readonly { x: number; z: number }[],
): string | null {
  if (points.length < 1) return null;
  const used = (x: number, z: number) => waypoint !== null && waypoint.x === x && waypoint.z === z;
  if (!points.some((point) => !used(point.x, point.z))) return null;
  return "A listed site is not at a measured waypoint. The distance was not recalculated.";
}

/** A listed site that a measured waypoint uses says so. The distance stays. */
export function listedSiteLinkedMeasureWaypointNote(
  waypoint: { x: number; z: number } | null,
  points: readonly { x: number; z: number }[],
): string | null {
  if (!waypoint || points.length < 1) return null;
  if (!points.some((point) => point.x === waypoint.x && point.z === waypoint.z)) return null;
  return "A listed site is at a measured waypoint. The distance was not recalculated.";
}

/** A saved measurement waypoint that is not at a listed site says so. The distance stays. */
export function measureWaypointOffListedSiteNote(
  waypoint: { x: number; z: number } | null,
  points: readonly { x: number; z: number }[],
): string | null {
  if (!waypoint || points.length < 1) return null;
  if (points.some((point) => point.x === waypoint.x && point.z === waypoint.z)) return null;
  return "A saved measurement has a waypoint that is not at a listed site. The distance was not recalculated.";
}

/** A saved measurement waypoint that is at a listed site says so. The distance stays. */
export function measureWaypointOnListedSiteNote(
  waypoint: { x: number; z: number } | null,
  points: readonly { x: number; z: number }[],
): string | null {
  if (!waypoint || points.length < 1) return null;
  if (!points.some((point) => point.x === waypoint.x && point.z === waypoint.z)) return null;
  return "A saved measurement has a waypoint at a listed site. The distance was not recalculated.";
}

/** A saved measurement with no waypoint says so. The distance stays. */
export function measureMissingWaypointNote(
  waypoint: { x: number; z: number } | null,
  saved: boolean,
): string | null {
  if (!saved || waypoint) return null;
  return "No waypoint is saved. The distance was not recalculated.";
}

/** A saved measurement with a waypoint says so. The distance stays. */
export function measurePresentWaypointNote(
  waypoint: { x: number; z: number } | null,
  saved: boolean,
): string | null {
  if (!saved || !waypoint) return null;
  return "A waypoint is saved. The distance was not recalculated.";
}

/** Ends, waypoint, seed, dimension, and an optional proposal. Terrain is not included. */
export function measureMetadata(measure: SavedMeasure): string {
  const record: {
    fromX: number;
    fromZ: number;
    toX: number;
    toZ: number;
    waypointX?: number;
    waypointZ?: number;
    waypoints?: { x: number; z: number }[];
    seed?: string;
    edition?: WorkspaceEdition;
    versionLabel?: WorkspaceVersion;
    dimension?: Dimension;
    proposedY?: number;
    linkedProjectId?: string;
    linkedProjectPlacementY?: number | null;
  } = {
    fromX: measure.fromX,
    fromZ: measure.fromZ,
    toX: measure.toX,
    toZ: measure.toZ,
  };
  if (measure.waypointX !== undefined && measure.waypointZ !== undefined) {
    record.waypointX = measure.waypointX;
    record.waypointZ = measure.waypointZ;
  }
  if (measure.waypoints && measure.waypoints.length >= 2) record.waypoints = measure.waypoints;
  if (measure.seed) record.seed = measure.seed;
  if (measure.edition) record.edition = measure.edition;
  if (measure.versionLabel) record.versionLabel = measure.versionLabel;
  if (measure.dimension) record.dimension = measure.dimension;
  if (measure.proposedY !== undefined) record.proposedY = measure.proposedY;
  if (measure.linkedProjectId) {
    record.linkedProjectId = measure.linkedProjectId;
    record.linkedProjectPlacementY = measure.linkedProjectPlacementY ?? null;
  }
  return JSON.stringify(record);
}

/** A changed project placement is flagged. The saved distance stays. */
export function measureProjectNote(
  measure: Pick<SavedMeasure, "linkedProjectId" | "linkedProjectPlacementY">,
  projects: readonly { id: string; name: string; placementY?: number }[],
): string | null {
  if (!measure.linkedProjectId) return null;
  const project = projects.find((item) => item.id === measure.linkedProjectId);
  if (!project) return "Linked project is not in the current list. The saved distance was not recalculated.";
  const saved = measure.linkedProjectPlacementY ?? null;
  const current = project.placementY ?? null;
  if (saved !== current) return "Linked project placement changed. The saved distance was not recalculated.";
  const same = projects.filter((item) => item.name === project.name);
  const label = same.length < 2 ? project.name : `${project.name} ${same.findIndex((item) => item.id === project.id) + 1}`;
  const placement = current === null ? "no placement override" : `placement Y ${current}`;
  return `Linked to ${label}. ${placement}. The saved distance stays.`;
}

/** A saved measurement keeps its distance when the version changes. A missing version is not a difference. */
export function measureVersionNote(saved: WorkspaceVersion | undefined, current: WorkspaceVersion): string | null {
  if (!saved || saved === current) return null;
  return "This measurement was saved for a different version. The distance was not recalculated.";
}

/** A saved measurement with no version says so when the workspace has a version. The distance stays. */
export function measureMissingVersionNote(
  saved: string | undefined,
  current: string | null,
  savedMeasure: boolean,
): string | null {
  if (!savedMeasure || saved || !current) return null;
  return "No version is saved. The distance was not recalculated.";
}

/** A saved measurement keeps its distance when the edition changes. A missing edition is not a difference. */
export function measureEditionNote(saved: WorkspaceEdition | undefined, current: WorkspaceEdition): string | null {
  if (!saved || saved === current) return null;
  return "This measurement was saved for a different edition. The distance was not recalculated.";
}

/** A saved measurement with no edition says so when the workspace has an edition. The distance stays. */
export function measureMissingEditionNote(
  saved: string | undefined,
  current: string | null,
  savedMeasure: boolean,
): string | null {
  if (!savedMeasure || saved || !current) return null;
  return "No edition is saved. The distance was not recalculated.";
}

/** A saved measurement keeps its distance when the seed changes. */
export function measureSeedNote(savedSeed: string | undefined, currentSeed: string | null): string | null {
  if (!savedSeed || !currentSeed || savedSeed === currentSeed) return null;
  return "This measurement was saved for a different seed. The distance was not recalculated.";
}

/** A saved measurement with no seed says so when the workspace has a seed. The distance stays. */
export function measureMissingSeedNote(
  saved: string | undefined,
  current: string | null,
  savedMeasure: boolean,
): string | null {
  if (!savedMeasure || saved || !current) return null;
  return "No seed is saved. The distance was not recalculated.";
}

export function measuredSpan(measure: SavedMeasure): string {
  return chunkSpan(measure.fromX, measure.fromZ, measure.toX, measure.toZ, measure.waypointX, measure.waypointZ);
}

/** Sum of horizontal segments. Elevation is not included. */
export function planLength(points: readonly { x: number; z: number }[]): number {
  let total = 0;
  for (let index = 1; index < points.length; index += 1) {
    const previous = points[index - 1];
    const next = points[index];
    if (!previous || !next) continue;
    total += horizontalDistance(previous.x, previous.z, next.x, next.z);
  }
  return total;
}
