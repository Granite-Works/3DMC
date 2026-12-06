import { signedSeed } from "./biomeGrid";
import type { Dimension } from "./catalog";
import { storedNameError } from "./projects";
import type { WorkspaceEdition, WorkspaceVersion } from "./workspace";
import { withinAnyVerticalWorld, withinHorizontalWorld } from "./worldBounds";

export const markerColors = ["white", "red", "orange", "yellow", "green", "cyan", "blue", "purple"] as const;

export type MarkerColor = (typeof markerColors)[number];

const markerColorLabels: Record<MarkerColor, string> = {
  white: "White",
  red: "Red",
  orange: "Orange",
  yellow: "Yellow",
  green: "Green",
  cyan: "Cyan",
  blue: "Blue",
  purple: "Purple",
};

export function markerColorLabel(color: MarkerColor): string {
  return markerColorLabels[color];
}

export const markerPinHex: Record<MarkerColor, string> = {
  white: "#f4f7fb",
  red: "#d64545",
  orange: "#e07a2f",
  yellow: "#e2c044",
  green: "#3c9d5a",
  cyan: "#2aa7b8",
  blue: "#3b6fd6",
  purple: "#8a4fd0",
};

export function acceptedMarkerColor(value: unknown): MarkerColor | undefined {
  return markerColors.find((color) => color === value);
}

/** A guest marker on the simulated view. It has no generated world coordinate. */
export type SimulatedMarker = {
  id: string;
  name: string;
  x: number;
  z: number;
  color?: MarkerColor;
  dimension?: Dimension;
  seed?: string;
  edition?: WorkspaceEdition;
  versionLabel?: WorkspaceVersion;
  linkedProjectId?: string;
  linkedProjectPlacementY?: number | null;
  origin: "simulated";
};

const storageKey = "3dmc.markers.v1";

export function readMarkers(storage: Storage): SimulatedMarker[] {
  try {
    const raw = storage.getItem(storageKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.flatMap((item) => {
      if (!item || typeof item !== "object") return [];
      const marker = item as Partial<SimulatedMarker>;
      if (typeof marker.id !== "string" || typeof marker.name !== "string" || storedNameError(marker.name)) return [];
      if (marker.origin !== "simulated") return [];
      const x = marker.x;
      const z = marker.z;
      if (typeof x !== "number" || typeof z !== "number" || !withinHorizontalWorld(x, z)) return [];
      const dimension = marker.dimension === "Overworld" || marker.dimension === "Nether" || marker.dimension === "End"
        ? marker.dimension
        : undefined;
      const seed = typeof marker.seed === "string" ? signedSeed(marker.seed) ?? undefined : undefined;
      const edition = marker.edition === "Java" || marker.edition === "Bedrock" ? marker.edition : undefined;
      const versionLabel = marker.versionLabel === "1.21.11" || marker.versionLabel === "26.3" ? marker.versionLabel : undefined;
      const linkedProjectId = typeof marker.linkedProjectId === "string" && marker.linkedProjectId.length > 0 ? marker.linkedProjectId : undefined;
      const storedPlacement = marker.linkedProjectPlacementY;
      const parsedPlacement = typeof storedPlacement === "number" && Number.isInteger(storedPlacement) ? storedPlacement : undefined;
      const linkedPlacement = storedPlacement === null || storedPlacement === undefined
        ? null
        : parsedPlacement !== undefined && withinAnyVerticalWorld(parsedPlacement) ? parsedPlacement : undefined;
      const projectLink = linkedProjectId && linkedPlacement !== undefined
        ? { linkedProjectId, linkedProjectPlacementY: linkedPlacement }
        : {};
      const color = acceptedMarkerColor(marker.color);
      return [{
        id: marker.id,
        name: marker.name,
        x,
        z,
        ...(color ? { color } : {}),
        ...(dimension ? { dimension } : {}),
        ...(seed ? { seed } : {}),
        ...(edition ? { edition } : {}),
        ...(versionLabel ? { versionLabel } : {}),
        ...projectLink,
        origin: "simulated" as const,
      }];
    });
  } catch {
    return [];
  }
}

export function writeMarkers(storage: Storage, markers: readonly SimulatedMarker[]): void {
  storage.setItem(storageKey, JSON.stringify(markers));
}

/** Removes every saved marker from this browser. They were not generated locations. */
export function clearMarkers(storage: Storage): void {
  storage.removeItem(storageKey);
}

/** Replaces the name and linked project. The stored coordinates stay. An unknown id is unchanged. */
export function replaceMarker(markers: readonly SimulatedMarker[], next: SimulatedMarker): SimulatedMarker[] {
  if (!markers.some((marker) => marker.id === next.id)) return [...markers];
  return markers.map((marker) => {
    if (marker.id !== next.id) return marker;
    const kept = { ...marker, name: next.name };
    if (next.color) kept.color = next.color;
    delete kept.linkedProjectId;
    delete kept.linkedProjectPlacementY;
    if (!next.linkedProjectId) return kept;
    return { ...kept, linkedProjectId: next.linkedProjectId, linkedProjectPlacementY: next.linkedProjectPlacementY ?? null };
  });
}

/** A saved marker with no dimension says so when another saved marker has one. The marker stays. */
export function missingMarkerDimensionNote(
  marker: Pick<SimulatedMarker, "dimension">,
  markers: readonly Pick<SimulatedMarker, "dimension">[],
): string | null {
  if (marker.dimension) return null;
  if (!markers.some((item) => item.dimension)) return null;
  return "No dimension is saved. The marker was not moved.";
}

/** A saved marker with no dimension says so when the workspace has a dimension. The markers stay. */
export function markerMissingWorkspaceDimensionNote(
  markers: readonly { dimension?: string }[],
  currentDimension: string | null,
): string | null {
  if (!currentDimension || markers.length < 1) return null;
  if (!markers.some((marker) => !marker.dimension)) return null;
  return "A saved marker has no dimension. The markers were not moved.";
}

/** A saved marker with no seed says so when another saved marker has one. The marker stays. */
export function missingMarkerSeedNote(
  marker: Pick<SimulatedMarker, "seed">,
  markers: readonly Pick<SimulatedMarker, "seed">[],
): string | null {
  if (marker.seed) return null;
  if (!markers.some((item) => item.seed)) return null;
  return "No seed is saved. The marker was not moved.";
}

/** A saved marker with no seed says so when the workspace has a seed. The markers stay. */
export function markerMissingWorkspaceSeedNote(
  markers: readonly { seed?: string }[],
  currentSeed: string | null,
): string | null {
  if (!currentSeed || markers.length < 1) return null;
  if (!markers.some((marker) => !marker.seed)) return null;
  return "A saved marker has no seed. The markers were not moved.";
}

/** A saved marker with no version says so when another saved marker has one. The marker stays. */
export function missingMarkerVersionNote(
  marker: Pick<SimulatedMarker, "versionLabel">,
  markers: readonly Pick<SimulatedMarker, "versionLabel">[],
): string | null {
  if (marker.versionLabel) return null;
  if (!markers.some((item) => item.versionLabel)) return null;
  return "No version is saved. The marker was not moved.";
}

/** A saved marker with no version says so when the workspace has a version. The markers stay. */
export function markerMissingWorkspaceVersionNote(
  markers: readonly { versionLabel?: string }[],
  currentVersion: string | null,
): string | null {
  if (!currentVersion || markers.length < 1) return null;
  if (!markers.some((marker) => !marker.versionLabel)) return null;
  return "A saved marker has no version. The markers were not moved.";
}

/** A saved marker with no edition says so when another saved marker has one. The marker stays. */
export function missingMarkerEditionNote(
  marker: Pick<SimulatedMarker, "edition">,
  markers: readonly Pick<SimulatedMarker, "edition">[],
): string | null {
  if (marker.edition) return null;
  if (!markers.some((item) => item.edition)) return null;
  return "No edition is saved. The marker was not moved.";
}

/** A saved marker with no edition says so when the workspace has an edition. The markers stay. */
export function markerMissingWorkspaceEditionNote(
  markers: readonly { edition?: string }[],
  currentEdition: string | null,
): string | null {
  if (!currentEdition || markers.length < 1) return null;
  if (!markers.some((marker) => !marker.edition)) return null;
  return "A saved marker has no edition. The markers were not moved.";
}

/** A marker with no project says so when another saved marker has one. The marker stays. */
export function missingMarkerProjectNote(
  marker: Pick<SimulatedMarker, "linkedProjectId">,
  markers: readonly Pick<SimulatedMarker, "linkedProjectId">[],
): string | null {
  if (marker.linkedProjectId) return null;
  if (!markers.some((item) => item.linkedProjectId)) return null;
  return "No linked project is saved. The marker was not moved.";
}

/** A saved marker with no project says so when a local project exists. The markers stay. */
export function markerMissingLocalProjectNote(
  markers: readonly { linkedProjectId?: string }[],
  projects: readonly { id: string }[],
): string | null {
  if (projects.length < 1 || markers.length < 1) return null;
  if (!markers.some((marker) => !marker.linkedProjectId)) return null;
  return "A saved marker has no linked project. The markers were not moved.";
}

/** A changed project placement is flagged. The marker stays where it was saved. */
export function markerProjectNote(
  marker: Pick<SimulatedMarker, "linkedProjectId" | "linkedProjectPlacementY">,
  projects: readonly { id: string; name: string; placementY?: number }[],
): string | null {
  if (!marker.linkedProjectId) return null;
  const project = projects.find((item) => item.id === marker.linkedProjectId);
  if (!project) return "Linked project is not in the current list. The marker was not moved.";
  const saved = marker.linkedProjectPlacementY ?? null;
  const current = project.placementY ?? null;
  if (saved !== current) return "Linked project placement changed. The marker was not moved.";
  const same = projects.filter((item) => item.name === project.name);
  const label = same.length < 2 ? project.name : `${project.name} ${same.findIndex((item) => item.id === project.id) + 1}`;
  const placement = current === null ? "no placement override" : `placement Y ${current}`;
  return `Linked to ${label}. ${placement}. The marker was not moved.`;
}

/** A linked project that a route also names is named. The marker stays. */
export function markerRouteProjectNote(
  marker: Pick<SimulatedMarker, "linkedProjectId">,
  routes: readonly { linkedProjectId?: string }[],
): string | null {
  if (!marker.linkedProjectId) return null;
  if (!routes.some((route) => route.linkedProjectId === marker.linkedProjectId)) return null;
  return "The linked project is also linked from a route. The marker was not moved.";
}

/** A linked project that no saved route names is named. The marker stays. */
export function markerMissingRouteProjectNote(
  marker: Pick<SimulatedMarker, "linkedProjectId">,
  routes: readonly { linkedProjectId?: string }[],
): string | null {
  if (!marker.linkedProjectId || routes.length < 1) return null;
  if (routes.some((route) => route.linkedProjectId === marker.linkedProjectId)) return null;
  return "The linked project is not linked from a saved route. The marker was not moved.";
}

/** A linked project that the measurement also names is named. The marker stays. */
export function markerMeasureProjectNote(
  marker: Pick<SimulatedMarker, "linkedProjectId">,
  measure: { linkedProjectId?: string } | null,
): string | null {
  if (!marker.linkedProjectId || !measure?.linkedProjectId) return null;
  if (marker.linkedProjectId !== measure.linkedProjectId) return null;
  return "The linked project is also linked from the measurement. The marker was not moved.";
}

/** A linked project that is not the measurement project is named. The marker stays. */
export function markerMissingMeasureProjectNote(
  marker: Pick<SimulatedMarker, "linkedProjectId">,
  measure: { linkedProjectId?: string } | null,
): string | null {
  if (!marker.linkedProjectId || !measure?.linkedProjectId) return null;
  if (marker.linkedProjectId === measure.linkedProjectId) return null;
  return "The linked project is not the measurement project. The marker was not moved.";
}

/** Saved markers whose linked projects are not all the measurement project say so. The markers stay. */
export function markerMeasureProjectDifference(
  markers: readonly Pick<SimulatedMarker, "linkedProjectId">[],
  measure: { linkedProjectId?: string } | null,
): string | null {
  const keys = markers
    .filter((marker) => marker.linkedProjectId)
    .map((marker) => measure?.linkedProjectId && marker.linkedProjectId === measure.linkedProjectId ? "shared" : "other");
  if (keys.length < 2 || new Set(keys).size < 2) return null;
  return "The saved linked projects are not all the measurement project. The markers were not moved.";
}

/** Saved markers whose linked projects are not all linked from a route say so. The markers stay. */
export function markerRouteProjectDifference(
  markers: readonly Pick<SimulatedMarker, "linkedProjectId">[],
  routes: readonly { linkedProjectId?: string }[],
): string | null {
  const keys = markers
    .filter((marker) => marker.linkedProjectId)
    .map((marker) => routes.some((route) => route.linkedProjectId === marker.linkedProjectId) ? "linked" : "open");
  if (keys.length < 2 || new Set(keys).size < 2) return null;
  return "The saved linked projects are not all linked from a route. The markers were not moved.";
}

/** Saved markers that were not all saved for the same dimension say so. The markers stay. */
export function markerDimensionDifference(markers: readonly Pick<SimulatedMarker, "dimension">[]): string | null {
  if (markers.length < 2) return null;
  if (new Set(markers.map((marker) => marker.dimension ?? "")).size < 2) return null;
  return "The saved markers were not all saved for the same dimension. The markers were not moved.";
}

/** A saved marker keeps its coordinates when the dimension changes. A missing dimension is not a difference. */
export function markerDimensionNote(saved: Dimension | undefined, current: Dimension): string | null {
  if (!saved || saved === current) return null;
  return "This marker was saved for a different dimension. The coordinates were not moved.";
}

/** A saved marker linked to a project with no placement says so when another saved marker has one. The marker stays. */
export function missingMarkerPlacementNote(
  marker: Pick<SimulatedMarker, "linkedProjectId" | "linkedProjectPlacementY">,
  markers: readonly Pick<SimulatedMarker, "linkedProjectId" | "linkedProjectPlacementY">[],
): string | null {
  if (!marker.linkedProjectId) return null;
  if (marker.linkedProjectPlacementY != null) return null;
  if (!markers.some((item) => item.linkedProjectId && item.linkedProjectPlacementY != null)) return null;
  return "No project placement is saved. The marker was not moved.";
}

/** A linked marker with no placement says so when an elevation is applied. The markers stay. */
export function markerMissingWorkspacePlacementNote(
  markers: readonly { linkedProjectId?: string; linkedProjectPlacementY?: number | null }[],
  appliedPlacement: number | null,
): string | null {
  if (appliedPlacement == null || markers.length < 1) return null;
  if (!markers.some((marker) => marker.linkedProjectId && marker.linkedProjectPlacementY == null)) return null;
  return "A saved marker has no project placement. The markers were not moved.";
}

/** A saved marker that is not at a listed site says so. The markers stay. */
export function markerOffListedSiteNote(
  markers: readonly { x: number; z: number }[],
  points: readonly { x: number; z: number }[],
): string | null {
  if (points.length < 1 || markers.length < 1) return null;
  if (!markers.some((marker) => !points.some((point) => marker.x === point.x && marker.z === point.z))) return null;
  return "A saved marker is not at a listed site. The markers were not moved.";
}

/** A saved marker that is at a listed site says so. The markers stay. */
export function markerOnListedSiteNote(
  markers: readonly { x: number; z: number }[],
  points: readonly { x: number; z: number }[],
): string | null {
  if (points.length < 1 || markers.length < 1) return null;
  if (!markers.some((marker) => points.some((point) => marker.x === point.x && marker.z === point.z))) return null;
  return "A saved marker is at a listed site. The markers were not moved.";
}

/** A listed site that no saved marker uses says so. The markers stay. */
export function listedSiteMissingMarkerNote(
  markers: readonly { x: number; z: number }[],
  points: readonly { x: number; z: number }[],
): string | null {
  if (points.length < 1 || markers.length < 1) return null;
  if (!points.some((point) => !markers.some((marker) => marker.x === point.x && marker.z === point.z))) return null;
  return "A listed site has no saved marker. The markers were not moved.";
}

/** A listed site that a saved marker uses says so. The markers stay. */
export function listedSiteLinkedMarkerNote(
  markers: readonly { x: number; z: number }[],
  points: readonly { x: number; z: number }[],
): string | null {
  if (points.length < 1 || markers.length < 1) return null;
  if (!points.some((point) => markers.some((marker) => marker.x === point.x && marker.z === point.z))) return null;
  return "A listed site has a saved marker. The markers were not moved.";
}

/** Saved markers that are not all at a route end say so. The markers stay. */
export function markerRouteEndDifference(
  markers: readonly Pick<SimulatedMarker, "x" | "z">[],
  routes: readonly { fromX: number; fromZ: number; toX: number; toZ: number }[],
): string | null {
  if (markers.length < 2 || routes.length < 1) return null;
  const keys = markers.map((marker) =>
    routes.some((route) =>
      (marker.x === route.fromX && marker.z === route.fromZ)
      || (marker.x === route.toX && marker.z === route.toZ))
      ? "end"
      : "off");
  if (new Set(keys).size < 2) return null;
  return "The saved markers are not all at a route end. The markers were not moved.";
}

/** Saved markers that are not all at a waypoint say so. The markers stay. A route end is not a waypoint. */
export function markerWaypointDifference(
  markers: readonly Pick<SimulatedMarker, "x" | "z">[],
  routes: readonly { waypointX?: number; waypointZ?: number }[],
): string | null {
  const waypoints = routes.filter((route) => route.waypointX !== undefined && route.waypointZ !== undefined);
  if (markers.length < 2 || waypoints.length < 1) return null;
  const keys = markers.map((marker) =>
    waypoints.some((route) => marker.x === route.waypointX && marker.z === route.waypointZ)
      ? "at"
      : "off");
  if (new Set(keys).size < 2) return null;
  return "The saved markers are not all at a waypoint. The markers were not moved.";
}

/** Saved markers that are not all at a site point say so. The markers stay. A site without both coordinates is not a point. */
export function markerSitePointDifference(
  markers: readonly Pick<SimulatedMarker, "x" | "z">[],
  routes: readonly { linkedSiteX?: number; linkedSiteZ?: number }[],
): string | null {
  const points = routes.filter((route) => route.linkedSiteX !== undefined && route.linkedSiteZ !== undefined);
  if (markers.length < 2 || points.length < 1) return null;
  const keys = markers.map((marker) =>
    points.some((route) => marker.x === route.linkedSiteX && marker.z === route.linkedSiteZ)
      ? "at"
      : "off");
  if (new Set(keys).size < 2) return null;
  return "The saved markers are not all at a site point. The markers were not moved.";
}

/** Saved markers that are not all at the same coordinates say so. The markers stay. */
export function markerCoordinateDifference(
  markers: readonly Pick<SimulatedMarker, "x" | "z">[],
): string | null {
  if (markers.length < 2) return null;
  if (new Set(markers.map((marker) => `${marker.x},${marker.z}`)).size < 2) return null;
  return "The saved markers are not all at the same coordinates. The markers were not moved.";
}

/** Saved markers whose linked projects were saved with different placements say so. The markers stay. */
export function markerProjectPlacementDifference(
  markers: readonly Pick<SimulatedMarker, "linkedProjectId" | "linkedProjectPlacementY">[],
): string | null {
  const keys = markers
    .filter((marker) => marker.linkedProjectId)
    .map((marker) => marker.linkedProjectPlacementY == null ? "none" : String(marker.linkedProjectPlacementY));
  if (keys.length < 2) return null;
  if (new Set(keys).size < 2) return null;
  return "The saved markers were not all saved with the same project placement. The markers were not moved.";
}

/** Saved markers that were not all saved for the same version say so. The markers stay. */
export function markerVersionDifference(markers: readonly Pick<SimulatedMarker, "versionLabel">[]): string | null {
  if (markers.length < 2) return null;
  if (new Set(markers.map((marker) => marker.versionLabel ?? "")).size < 2) return null;
  return "The saved markers were not all saved for the same version. The markers were not moved.";
}

/** Saved markers that were not all saved for the same edition say so. The markers stay. */
export function markerEditionDifference(markers: readonly Pick<SimulatedMarker, "edition">[]): string | null {
  if (markers.length < 2) return null;
  if (new Set(markers.map((marker) => marker.edition ?? "")).size < 2) return null;
  return "The saved markers were not all saved for the same edition. The markers were not moved.";
}

/** Saved markers that were not all saved for the same seed say so. The markers stay. */
export function markerSeedDifference(markers: readonly Pick<SimulatedMarker, "seed">[]): string | null {
  if (markers.length < 2) return null;
  if (new Set(markers.map((marker) => marker.seed ?? "")).size < 2) return null;
  return "The saved markers were not all saved for the same seed. The markers were not moved.";
}

/** A saved marker keeps its coordinates when the version changes. A missing version is not a difference. */
export function markerVersionNote(saved: WorkspaceVersion | undefined, current: WorkspaceVersion): string | null {
  if (!saved || saved === current) return null;
  return "This marker was saved for a different version. The coordinates were not moved.";
}

/** A saved marker keeps its coordinates when the edition changes. A missing edition is not a difference. */
export function markerEditionNote(saved: WorkspaceEdition | undefined, current: WorkspaceEdition): string | null {
  if (!saved || saved === current) return null;
  return "This marker was saved for a different edition. The coordinates were not moved.";
}

/** A saved marker keeps its coordinates when the seed changes. A missing seed is not a difference. */
export function markerSeedNote(savedSeed: string | undefined, currentSeed: string | null): string | null {
  if (!savedSeed || !currentSeed || savedSeed === currentSeed) return null;
  return "This marker was saved for a different seed. The coordinates were not moved.";
}

/** Name, coordinates, dimension, and seed. Terrain is not included. */
export function markerMetadata(marker: SimulatedMarker): string {
  const record: {
    name: string;
    x: number;
    z: number;
    origin: "simulated";
    color?: MarkerColor;
    dimension?: Dimension;
    seed?: string;
    edition?: WorkspaceEdition;
    versionLabel?: WorkspaceVersion;
    linkedProjectId?: string;
    linkedProjectPlacementY?: number | null;
  } = {
    name: marker.name,
    x: marker.x,
    z: marker.z,
    origin: "simulated",
  };
  if (marker.color) record.color = marker.color;
  if (marker.dimension) record.dimension = marker.dimension;
  if (marker.seed) record.seed = marker.seed;
  if (marker.edition) record.edition = marker.edition;
  if (marker.versionLabel) record.versionLabel = marker.versionLabel;
  if (marker.linkedProjectId) {
    record.linkedProjectId = marker.linkedProjectId;
    record.linkedProjectPlacementY = marker.linkedProjectPlacementY ?? null;
  }
  return JSON.stringify(record);
}

export function viewMarkerSentence(markers: readonly Pick<SimulatedMarker, "name" | "x" | "z">[], x: number, z: number): string {
  const names = markers.filter((marker) => marker.x === x && marker.z === z).map((marker) => marker.name);
  return names.length === 0 ? "View is not at a saved marker." : `View is at ${names.join(", ")}. Simulated.`;
}
