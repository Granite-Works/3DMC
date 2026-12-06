import { signedSeed } from "./biomeGrid";
import type { Dimension } from "./catalog";
import { horizontalDistance } from "./measure";
import { storedNameError } from "./projects";
import type { WorkspaceEdition, WorkspaceVersion } from "./workspace";
import { withinAnyVerticalWorld, withinHorizontalWorld, withinVerticalWorld } from "./worldBounds";

/** A guest route on integer plan coordinates. It is not a built Minecraft path. */
export type SimulatedRoute = {
  id: string;
  name: string;
  fromX: number;
  fromZ: number;
  toX: number;
  toZ: number;
  waypointX?: number;
  waypointZ?: number;
  linkedSiteId?: string;
  linkedSiteX?: number;
  linkedSiteZ?: number;
  linkedProjectId?: string;
  linkedProjectPlacementY?: number | null;
  seed?: string;
  edition?: WorkspaceEdition;
  versionLabel?: WorkspaceVersion;
  kind?: RouteKind;
  dimension?: Dimension;
  proposedY?: number;
  origin: "simulated";
};

export type RouteKind = "road" | "bridge" | "tunnel";

export function acceptedRouteKind(value: unknown): RouteKind | undefined {
  return value === "road" || value === "bridge" || value === "tunnel" ? value : undefined;
}

function acceptedDimension(value: unknown): Dimension | undefined {
  return value === "Overworld" || value === "Nether" || value === "End" ? value : undefined;
}

/** The saved dimension is named when it differs. A missing dimension is not a difference. */
export function routeDimensionNote(saved: Dimension | undefined, current: Dimension): string | null {
  if (!saved || saved === current) return null;
  return "This route was saved for a different dimension. The length was not recalculated.";
}

/** Name, ends, kind, seed, and dimension. Terrain is not included. */
export function routeMetadata(route: SimulatedRoute): string {
  const record: {
    name: string;
    fromX: number;
    fromZ: number;
    toX: number;
    toZ: number;
    origin: "simulated";
    waypointX?: number;
    waypointZ?: number;
    kind?: RouteKind;
    seed?: string;
    edition?: WorkspaceEdition;
    versionLabel?: WorkspaceVersion;
    dimension?: Dimension;
    proposedY?: number;
    linkedProjectId?: string;
    linkedProjectPlacementY?: number | null;
    linkedSiteId?: string;
    linkedSiteX?: number;
    linkedSiteZ?: number;
  } = {
    name: route.name,
    fromX: route.fromX,
    fromZ: route.fromZ,
    toX: route.toX,
    toZ: route.toZ,
    origin: "simulated",
  };
  if (route.waypointX !== undefined && route.waypointZ !== undefined) {
    record.waypointX = route.waypointX;
    record.waypointZ = route.waypointZ;
  }
  if (route.kind) record.kind = route.kind;
  if (route.seed) record.seed = route.seed;
  if (route.edition) record.edition = route.edition;
  if (route.versionLabel) record.versionLabel = route.versionLabel;
  if (route.dimension) record.dimension = route.dimension;
  if (route.proposedY !== undefined) record.proposedY = route.proposedY;
  if (route.linkedProjectId) {
    record.linkedProjectId = route.linkedProjectId;
    record.linkedProjectPlacementY = route.linkedProjectPlacementY ?? null;
  }
  if (route.linkedSiteId) {
    record.linkedSiteId = route.linkedSiteId;
    if (route.linkedSiteX !== undefined && route.linkedSiteZ !== undefined) {
      record.linkedSiteX = route.linkedSiteX;
      record.linkedSiteZ = route.linkedSiteZ;
    }
  }
  return JSON.stringify(record);
}

/** The label does not change the horizontal length. */
export function routeKindSentence(kind: RouteKind | undefined): string | null {
  if (!kind) return null;
  return `Kind: ${kind}. The length stays horizontal. Not a built route.`;
}

const storageKey = "3dmc.routes.v1";

function integer(value: unknown): number | undefined {
  return typeof value === "number" && Number.isInteger(value) ? value : undefined;
}

export function routeLength(route: Pick<SimulatedRoute, "fromX" | "fromZ" | "toX" | "toZ" | "waypointX" | "waypointZ">): number {
  const points = [{ x: route.fromX, z: route.fromZ }];
  if (route.waypointX !== undefined && route.waypointZ !== undefined) {
    points.push({ x: route.waypointX, z: route.waypointZ });
  }
  points.push({ x: route.toX, z: route.toZ });
  let total = 0;
  for (let index = 1; index < points.length; index += 1) {
    const previous = points[index - 1];
    const next = points[index];
    total += horizontalDistance(previous.x, previous.z, next.x, next.z);
  }
  return total;
}

/** Same ends with no distinct waypoint is not a usable link. The route is still kept. */
export function routeLink(route: Pick<SimulatedRoute, "fromX" | "fromZ" | "toX" | "toZ" | "waypointX" | "waypointZ">): "open" | "infeasible" {
  const sameEnds = route.fromX === route.toX && route.fromZ === route.toZ;
  const leaves = route.waypointX !== undefined && route.waypointZ !== undefined
    && (route.waypointX !== route.fromX || route.waypointZ !== route.fromZ);
  return sameEnds && !leaves ? "infeasible" : "open";
}

/** A saved route with no proposed elevation says so when another saved route has one. The ends stay. */
export function missingRouteElevationNote(
  route: Pick<SimulatedRoute, "proposedY">,
  routes: readonly Pick<SimulatedRoute, "proposedY">[],
): string | null {
  if (route.proposedY !== undefined) return null;
  if (!routes.some((item) => item.proposedY !== undefined)) return null;
  return "No proposed elevation is saved. The saved ends stay. Ground elevation stays unknown.";
}

/** A saved route with no waypoint says so when another saved route has one. The ends stay. */
export function missingRouteWaypointNote(
  route: Pick<SimulatedRoute, "waypointX" | "waypointZ">,
  routes: readonly Pick<SimulatedRoute, "waypointX" | "waypointZ">[],
): string | null {
  const hasWaypoint = (item: Pick<SimulatedRoute, "waypointX" | "waypointZ">) =>
    item.waypointX !== undefined && item.waypointZ !== undefined;
  if (hasWaypoint(route)) return null;
  if (!routes.some(hasWaypoint)) return null;
  return "No waypoint is saved. The saved ends stay.";
}

/** A saved route with no kind says so when another saved route has one. The ends stay. */
export function missingRouteKindNote(
  route: Pick<SimulatedRoute, "kind">,
  routes: readonly Pick<SimulatedRoute, "kind">[],
): string | null {
  if (route.kind) return null;
  if (!routes.some((item) => item.kind)) return null;
  return "No kind is saved. The saved ends stay.";
}

/** A saved route with no dimension says so when another saved route has one. The ends stay. */
export function missingRouteDimensionNote(
  route: Pick<SimulatedRoute, "dimension">,
  routes: readonly Pick<SimulatedRoute, "dimension">[],
): string | null {
  if (route.dimension) return null;
  if (!routes.some((item) => item.dimension)) return null;
  return "No dimension is saved. The saved ends stay.";
}

/** A saved route with no dimension says so when the workspace has a dimension. The routes stay. */
export function routeMissingWorkspaceDimensionNote(
  routes: readonly { dimension?: string }[],
  currentDimension: string | null,
): string | null {
  if (!currentDimension || routes.length < 1) return null;
  if (!routes.some((route) => !route.dimension)) return null;
  return "A saved route has no dimension. The routes were not changed.";
}

/** A saved route with no seed says so when another saved route has one. The ends stay. */
export function missingRouteSeedNote(
  route: Pick<SimulatedRoute, "seed">,
  routes: readonly Pick<SimulatedRoute, "seed">[],
): string | null {
  if (route.seed) return null;
  if (!routes.some((item) => item.seed)) return null;
  return "No seed is saved. The saved ends stay.";
}

/** A saved route with no seed says so when the workspace has a seed. The routes stay. */
export function routeMissingWorkspaceSeedNote(
  routes: readonly { seed?: string }[],
  currentSeed: string | null,
): string | null {
  if (!currentSeed || routes.length < 1) return null;
  if (!routes.some((route) => !route.seed)) return null;
  return "A saved route has no seed. The routes were not changed.";
}

/** A saved route with no version says so when another saved route has one. The ends stay. */
export function missingRouteVersionNote(
  route: Pick<SimulatedRoute, "versionLabel">,
  routes: readonly Pick<SimulatedRoute, "versionLabel">[],
): string | null {
  if (route.versionLabel) return null;
  if (!routes.some((item) => item.versionLabel)) return null;
  return "No version is saved. The saved ends stay.";
}

/** A saved route with no version says so when the workspace has a version. The routes stay. */
export function routeMissingWorkspaceVersionNote(
  routes: readonly { versionLabel?: string }[],
  currentVersion: string | null,
): string | null {
  if (!currentVersion || routes.length < 1) return null;
  if (!routes.some((route) => !route.versionLabel)) return null;
  return "A saved route has no version. The routes were not changed.";
}

/** A saved route with no edition says so when another saved route has one. The ends stay. */
export function missingRouteEditionNote(
  route: Pick<SimulatedRoute, "edition">,
  routes: readonly Pick<SimulatedRoute, "edition">[],
): string | null {
  if (route.edition) return null;
  if (!routes.some((item) => item.edition)) return null;
  return "No edition is saved. The saved ends stay.";
}

/** A saved route with no edition says so when the workspace has an edition. The routes stay. */
export function routeMissingWorkspaceEditionNote(
  routes: readonly { edition?: string }[],
  currentEdition: string | null,
): string | null {
  if (!currentEdition || routes.length < 1) return null;
  if (!routes.some((route) => !route.edition)) return null;
  return "A saved route has no edition. The routes were not changed.";
}

/** A saved route linked to a project with no placement says so when another saved route has one. The ends stay. */
export function missingRouteProjectPlacementNote(
  route: Pick<SimulatedRoute, "linkedProjectId" | "linkedProjectPlacementY">,
  routes: readonly Pick<SimulatedRoute, "linkedProjectId" | "linkedProjectPlacementY">[],
): string | null {
  if (!route.linkedProjectId) return null;
  if (route.linkedProjectPlacementY != null) return null;
  if (!routes.some((item) => item.linkedProjectId && item.linkedProjectPlacementY != null)) return null;
  return "No project placement is saved. The saved ends stay.";
}

/** A linked route with no placement says so when an elevation is applied. The routes stay. */
export function routeMissingWorkspacePlacementNote(
  routes: readonly { linkedProjectId?: string; linkedProjectPlacementY?: number | null }[],
  appliedPlacement: number | null,
): string | null {
  if (appliedPlacement == null || routes.length < 1) return null;
  if (!routes.some((route) => route.linkedProjectId && route.linkedProjectPlacementY == null)) return null;
  return "A saved route has no project placement. The routes were not changed.";
}

/** A route with no project says so when another saved route has one. The ends stay. */
export function missingLinkedProjectNote(
  route: Pick<SimulatedRoute, "linkedProjectId">,
  routes: readonly Pick<SimulatedRoute, "linkedProjectId">[],
): string | null {
  if (route.linkedProjectId) return null;
  if (!routes.some((item) => item.linkedProjectId)) return null;
  return "No linked project is saved. The saved ends stay.";
}

/** A saved route with no project says so when a local project exists. The routes stay. */
export function routeMissingLocalProjectNote(
  routes: readonly { linkedProjectId?: string }[],
  projects: readonly { id: string }[],
): string | null {
  if (projects.length < 1 || routes.length < 1) return null;
  if (!routes.some((route) => !route.linkedProjectId)) return null;
  return "A saved route has no linked project. The routes were not changed.";
}

/** A saved route with a linked site and no saved point says so when another saved route has a point. The ends stay. */
export function missingLinkedSitePointNote(
  route: Pick<SimulatedRoute, "linkedSiteId" | "linkedSiteX" | "linkedSiteZ">,
  routes: readonly Pick<SimulatedRoute, "linkedSiteX" | "linkedSiteZ">[],
): string | null {
  if (!route.linkedSiteId) return null;
  if (route.linkedSiteX !== undefined && route.linkedSiteZ !== undefined) return null;
  if (!routes.some((item) => item.linkedSiteX !== undefined && item.linkedSiteZ !== undefined)) return null;
  return "No linked site point is saved. The saved ends stay.";
}

/** A route with no site says so when another saved route has one. The ends stay. */
export function missingLinkedSiteNote(
  route: Pick<SimulatedRoute, "linkedSiteId">,
  routes: readonly Pick<SimulatedRoute, "linkedSiteId">[],
): string | null {
  if (route.linkedSiteId) return null;
  if (!routes.some((item) => item.linkedSiteId)) return null;
  return "No linked site is saved. The saved ends stay.";
}

/** A saved route with no site says so when a site is listed. The routes stay. */
export function routeMissingListedSiteNote(
  routes: readonly { linkedSiteId?: string }[],
  visibleIds: readonly string[],
): string | null {
  if (visibleIds.length < 1 || routes.length < 1) return null;
  if (!routes.some((route) => !route.linkedSiteId)) return null;
  return "A saved route has no linked site. The routes were not changed.";
}

/** A linked route with no site point says so when a site is listed. The routes stay. */
export function routeMissingListedSitePointNote(
  routes: readonly { linkedSiteId?: string; linkedSiteX?: number; linkedSiteZ?: number }[],
  visibleIds: readonly string[],
): string | null {
  if (visibleIds.length < 1 || routes.length < 1) return null;
  if (!routes.some((route) => route.linkedSiteId && (route.linkedSiteX === undefined || route.linkedSiteZ === undefined))) return null;
  return "A saved route has no site point. The routes were not changed.";
}

/** A route that names a site outside the current list says so when a site is listed. The routes stay. */
export function routeUnlistedSiteNote(
  routes: readonly { linkedSiteId?: string }[],
  visibleIds: readonly string[],
): string | null {
  if (visibleIds.length < 1 || routes.length < 1) return null;
  if (!routes.some((route) => route.linkedSiteId !== undefined && !visibleIds.includes(route.linkedSiteId))) return null;
  return "A saved route names a site that is not listed. The routes were not changed.";
}

/** A saved site point that differs from the listed site says so. The routes stay. */
export function routeMovedListedSiteNote(
  routes: readonly { linkedSiteId?: string; linkedSiteX?: number; linkedSiteZ?: number }[],
  points: readonly { id: string; x: number; z: number }[],
): string | null {
  if (points.length < 1 || routes.length < 1) return null;
  const moved = routes.some((route) => {
    if (!route.linkedSiteId || route.linkedSiteX === undefined || route.linkedSiteZ === undefined) return false;
    const point = points.find((item) => item.id === route.linkedSiteId);
    if (!point) return false;
    return route.linkedSiteX !== point.x || route.linkedSiteZ !== point.z;
  });
  if (!moved) return null;
  return "A saved route has a moved site. The routes were not changed.";
}

/** A saved site point that matches the listed site says so. The routes stay. */
export function routeMatchedListedSiteNote(
  routes: readonly { linkedSiteId?: string; linkedSiteX?: number; linkedSiteZ?: number }[],
  points: readonly { id: string; x: number; z: number }[],
): string | null {
  if (points.length < 1 || routes.length < 1) return null;
  const matched = routes.some((route) => {
    if (!route.linkedSiteId || route.linkedSiteX === undefined || route.linkedSiteZ === undefined) return false;
    const point = points.find((item) => item.id === route.linkedSiteId);
    if (!point) return false;
    return route.linkedSiteX === point.x && route.linkedSiteZ === point.z;
  });
  if (!matched) return null;
  return "A saved route matches the listed site. The routes were not changed.";
}

/** A saved route end that is not at a listed site says so. The routes stay. */
export function routeEndOffListedSiteNote(
  routes: readonly { fromX: number; fromZ: number; toX: number; toZ: number }[],
  points: readonly { x: number; z: number }[],
): string | null {
  if (points.length < 1 || routes.length < 1) return null;
  const onSite = (x: number, z: number) => points.some((point) => point.x === x && point.z === z);
  if (!routes.some((route) => !onSite(route.fromX, route.fromZ) || !onSite(route.toX, route.toZ))) return null;
  return "A saved route has an end that is not at a listed site. The routes were not changed.";
}

/** A saved route end that is at a listed site says so. The routes stay. */
export function routeEndOnListedSiteNote(
  routes: readonly { fromX: number; fromZ: number; toX: number; toZ: number }[],
  points: readonly { x: number; z: number }[],
): string | null {
  if (points.length < 1 || routes.length < 1) return null;
  const onSite = (x: number, z: number) => points.some((point) => point.x === x && point.z === z);
  if (!routes.some((route) => onSite(route.fromX, route.fromZ) || onSite(route.toX, route.toZ))) return null;
  return "A saved route has an end at a listed site. The routes were not changed.";
}

/** A saved waypoint that is not at a listed site says so. The routes stay. */
export function routeWaypointOffListedSiteNote(
  routes: readonly { waypointX?: number; waypointZ?: number }[],
  points: readonly { x: number; z: number }[],
): string | null {
  if (points.length < 1 || routes.length < 1) return null;
  const onSite = (x: number, z: number) => points.some((point) => point.x === x && point.z === z);
  if (!routes.some((route) => route.waypointX !== undefined && route.waypointZ !== undefined && !onSite(route.waypointX, route.waypointZ))) return null;
  return "A saved route has a waypoint that is not at a listed site. The routes were not changed.";
}

/** A saved waypoint that is at a listed site says so. The routes stay. */
export function routeWaypointOnListedSiteNote(
  routes: readonly { waypointX?: number; waypointZ?: number }[],
  points: readonly { x: number; z: number }[],
): string | null {
  if (points.length < 1 || routes.length < 1) return null;
  const onSite = (x: number, z: number) => points.some((point) => point.x === x && point.z === z);
  if (!routes.some((route) => route.waypointX !== undefined && route.waypointZ !== undefined && onSite(route.waypointX, route.waypointZ))) return null;
  return "A saved route has a waypoint at a listed site. The routes were not changed.";
}

/** A listed site that no saved route names says so. The routes stay. */
export function listedSiteMissingRouteNote(
  routes: readonly { linkedSiteId?: string }[],
  visibleIds: readonly string[],
): string | null {
  if (visibleIds.length < 1 || routes.length < 1) return null;
  if (!visibleIds.some((id) => !routes.some((route) => route.linkedSiteId === id))) return null;
  return "A listed site is not linked from a saved route. The routes were not changed.";
}

/** A listed site that a saved route names says so. The routes stay. */
export function listedSiteLinkedRouteNote(
  routes: readonly { linkedSiteId?: string }[],
  visibleIds: readonly string[],
): string | null {
  if (visibleIds.length < 1 || routes.length < 1) return null;
  if (!visibleIds.some((id) => routes.some((route) => route.linkedSiteId === id))) return null;
  return "A listed site is linked from a saved route. The routes were not changed.";
}

/** A listed site that no saved route end uses says so. The routes stay. */
export function listedSiteMissingRouteEndNote(
  routes: readonly { fromX: number; fromZ: number; toX: number; toZ: number }[],
  points: readonly { x: number; z: number }[],
): string | null {
  if (points.length < 1 || routes.length < 1) return null;
  const used = (x: number, z: number) => routes.some((route) =>
    (route.fromX === x && route.fromZ === z) || (route.toX === x && route.toZ === z));
  if (!points.some((point) => !used(point.x, point.z))) return null;
  return "A listed site is not at a saved route end. The routes were not changed.";
}

/** A listed site that a saved route end uses says so. The routes stay. */
export function listedSiteLinkedRouteEndNote(
  routes: readonly { fromX: number; fromZ: number; toX: number; toZ: number }[],
  points: readonly { x: number; z: number }[],
): string | null {
  if (points.length < 1 || routes.length < 1) return null;
  const used = (x: number, z: number) => routes.some((route) =>
    (route.fromX === x && route.fromZ === z) || (route.toX === x && route.toZ === z));
  if (!points.some((point) => used(point.x, point.z))) return null;
  return "A listed site is at a saved route end. The routes were not changed.";
}

/** A listed site that no saved waypoint uses says so. The routes stay. */
export function listedSiteMissingRouteWaypointNote(
  routes: readonly { waypointX?: number; waypointZ?: number }[],
  points: readonly { x: number; z: number }[],
): string | null {
  if (points.length < 1 || routes.length < 1) return null;
  const used = (x: number, z: number) => routes.some((route) => route.waypointX === x && route.waypointZ === z);
  if (!points.some((point) => !used(point.x, point.z))) return null;
  return "A listed site is not at a saved waypoint. The routes were not changed.";
}

/** A listed site that a saved waypoint uses says so. The routes stay. */
export function listedSiteLinkedRouteWaypointNote(
  routes: readonly { waypointX?: number; waypointZ?: number }[],
  points: readonly { x: number; z: number }[],
): string | null {
  if (points.length < 1 || routes.length < 1) return null;
  const used = (x: number, z: number) => routes.some((route) => route.waypointX === x && route.waypointZ === z);
  if (!points.some((point) => used(point.x, point.z))) return null;
  return "A listed site is at a saved waypoint. The routes were not changed.";
}

/** A saved route with no waypoint says so. The routes stay. */
export function routeMissingWaypointNote(
  routes: readonly { waypointX?: number; waypointZ?: number }[],
): string | null {
  if (routes.length < 1) return null;
  if (!routes.some((route) => route.waypointX === undefined || route.waypointZ === undefined)) return null;
  return "A saved route has no waypoint. The routes were not changed.";
}

/** A saved route with a waypoint says so. The routes stay. */
export function routePresentWaypointNote(
  routes: readonly { waypointX?: number; waypointZ?: number }[],
): string | null {
  if (!routes.some((route) => route.waypointX !== undefined && route.waypointZ !== undefined)) return null;
  return "A saved route has a waypoint. The routes were not changed.";
}

/** A saved route with no kind says so. The routes stay. */
export function routeMissingKindNote(
  routes: readonly { kind?: string }[],
): string | null {
  if (routes.length < 1) return null;
  const named = (kind: string | undefined) => kind === "road" || kind === "bridge" || kind === "tunnel";
  if (!routes.some((route) => !named(route.kind))) return null;
  return "A saved route has no kind. The routes were not changed.";
}

/** A saved route with a kind says so. The routes stay. */
export function routePresentKindNote(
  routes: readonly { kind?: string }[],
): string | null {
  const named = (kind: string | undefined) => kind === "road" || kind === "bridge" || kind === "tunnel";
  if (!routes.some((route) => named(route.kind))) return null;
  return "A saved route has a kind. The routes were not changed.";
}

/** A saved route with no proposed elevation says so. The routes stay. */
export function routeMissingElevationNote(
  routes: readonly { proposedY?: number }[],
): string | null {
  if (routes.length < 1) return null;
  if (!routes.some((route) => route.proposedY === undefined)) return null;
  return "A saved route has no proposed elevation. The routes were not changed.";
}

export function linkedSiteNote(linkedSiteId: string | undefined, visibleIds: readonly string[]): string | null {
  if (!linkedSiteId) return null;
  return visibleIds.includes(linkedSiteId)
    ? `Linked to ${linkedSiteId}.`
    : `Linked site ${linkedSiteId} is not in the current list.`;
}

/** A moved site is flagged. The saved route ends stay as the user left them. */
export function linkedSiteMoveNote(
  route: Pick<SimulatedRoute, "linkedSiteX" | "linkedSiteZ">,
  current: { x: number; z: number } | null,
): string | null {
  if (route.linkedSiteX === undefined || route.linkedSiteZ === undefined || !current) return null;
  if (route.linkedSiteX === current.x && route.linkedSiteZ === current.z) return null;
  return "Linked site moved. The saved ends were not changed.";
}

/** A changed project placement is flagged. The saved route ends stay. */
export function linkedProjectNote(
  route: Pick<SimulatedRoute, "linkedProjectId" | "linkedProjectPlacementY">,
  projects: readonly { id: string; name: string; placementY?: number }[],
): string | null {
  if (!route.linkedProjectId) return null;
  const project = projects.find((item) => item.id === route.linkedProjectId);
  if (!project) return "Linked project is not in the current list. The saved ends were not changed.";
  const saved = route.linkedProjectPlacementY ?? null;
  const current = project.placementY ?? null;
  if (saved !== current) return "Linked project placement changed. The saved ends were not changed.";
  const placement = current === null ? "no placement override" : `placement Y ${current}`;
  return `Linked to ${repeatedName(projects, project)}. ${placement}. The saved ends stay.`;
}

export function routeSummary(route: SimulatedRoute, routes: readonly { id: string; name: string }[] = [route]): string {
  const elevation = route.proposedY === undefined
    ? "Elevation unknown."
    : `Proposed Y ${route.proposedY}. Ground elevation is unknown.`;
  const bend = route.waypointX !== undefined && route.waypointZ !== undefined ? " Includes one waypoint." : "";
  const base = `${repeatedName(routes, route)}: length ${routeLength(route)}.${bend} ${elevation}`;
  return routeLink(route) === "infeasible" ? `${base} Infeasible link. The ends are the same point.` : base;
}

/** A saved proposal that does not fit the current dimension stays stored. The length stays. */
export function routeProposedHeightNote(proposedY: number | undefined, dimension: Dimension): string | null {
  if (proposedY === undefined || withinVerticalWorld(proposedY, dimension)) return null;
  return "The saved proposed elevation is outside this dimension. The length was not recalculated.";
}

/** A saved marker at a route end is named. The marker stays. */
export function markerRouteEndNote(
  marker: { id: string; name: string; x: number; z: number },
  markers: readonly { id: string; name: string }[],
  routes: readonly { fromX: number; fromZ: number; toX: number; toZ: number }[],
): string | null {
  const hit = routes.some((route) =>
    (route.fromX === marker.x && route.fromZ === marker.z) || (route.toX === marker.x && route.toZ === marker.z));
  if (!hit) return null;
  return `${repeatedName(markers, marker)} is at a saved route end. The marker was not moved.`;
}

/** A saved marker at a route waypoint is named. The marker stays. */
export function markerWaypointNote(
  marker: { id: string; name: string; x: number; z: number },
  markers: readonly { id: string; name: string }[],
  routes: readonly { waypointX?: number; waypointZ?: number }[],
): string | null {
  const hit = routes.some((route) => route.waypointX === marker.x && route.waypointZ === marker.z);
  if (!hit) return null;
  return `${repeatedName(markers, marker)} is at a saved waypoint. The marker was not moved.`;
}

/** A saved marker at a linked site point is named. The marker stays. */
export function markerSitePointNote(
  marker: { id: string; name: string; x: number; z: number },
  markers: readonly { id: string; name: string }[],
  routes: readonly { linkedSiteX?: number; linkedSiteZ?: number }[],
): string | null {
  const hit = routes.some((route) => route.linkedSiteX === marker.x && route.linkedSiteZ === marker.z);
  if (!hit) return null;
  return `${repeatedName(markers, marker)} is at a saved site point. The marker was not moved.`;
}

/** A saved site point at its route end is named. The site point stays. */
export function routeSitePointEndNote(
  route: Pick<SimulatedRoute, "fromX" | "fromZ" | "toX" | "toZ" | "linkedSiteX" | "linkedSiteZ">,
): string | null {
  if (route.linkedSiteX === undefined || route.linkedSiteZ === undefined) return null;
  const hit = (route.linkedSiteX === route.fromX && route.linkedSiteZ === route.fromZ)
    || (route.linkedSiteX === route.toX && route.linkedSiteZ === route.toZ);
  if (!hit) return null;
  return "The saved site point is at an end. The site point was not moved.";
}

/** A saved site point at its route waypoint is named. The site point stays. */
export function routeSitePointWaypointNote(
  route: Pick<SimulatedRoute, "waypointX" | "waypointZ" | "linkedSiteX" | "linkedSiteZ">,
): string | null {
  if (route.linkedSiteX === undefined || route.linkedSiteZ === undefined) return null;
  if (route.waypointX === undefined || route.waypointZ === undefined) return null;
  if (route.linkedSiteX !== route.waypointX || route.linkedSiteZ !== route.waypointZ) return null;
  return "The saved site point is at the waypoint. The site point was not moved.";
}

/** A saved waypoint at its route end is named. The length stays. */
export function routeWaypointEndNote(
  route: Pick<SimulatedRoute, "fromX" | "fromZ" | "toX" | "toZ" | "waypointX" | "waypointZ">,
): string | null {
  if (route.waypointX === undefined || route.waypointZ === undefined) return null;
  const hit = (route.waypointX === route.fromX && route.waypointZ === route.fromZ)
    || (route.waypointX === route.toX && route.waypointZ === route.toZ);
  if (!hit) return null;
  return "The saved waypoint is at an end. The length was not recalculated.";
}

/** Same ends with a waypoint that leaves that point stay saved. The length stays. */
export function routeSameEndsLeaveNote(
  route: Pick<SimulatedRoute, "fromX" | "fromZ" | "toX" | "toZ" | "waypointX" | "waypointZ">,
): string | null {
  const sameEnds = route.fromX === route.toX && route.fromZ === route.toZ;
  const leaves = route.waypointX !== undefined && route.waypointZ !== undefined
    && (route.waypointX !== route.fromX || route.waypointZ !== route.fromZ);
  if (!sameEnds || !leaves) return null;
  return "The ends are the same point. The waypoint leaves that point. The length was not recalculated.";
}

/** A proposed elevation that differs from the linked placement is named. The route stays. */
export function routePlacementElevationNote(
  route: Pick<SimulatedRoute, "linkedProjectId" | "linkedProjectPlacementY" | "proposedY">,
): string | null {
  if (!route.linkedProjectId || route.proposedY === undefined || route.linkedProjectPlacementY == null) return null;
  if (route.proposedY === route.linkedProjectPlacementY) return null;
  return "The saved proposed elevation differs from the linked project placement. The route was not changed.";
}

/** A proposed elevation that matches the linked placement is named. The route stays. */
export function routePlacementElevationMatchNote(
  route: Pick<SimulatedRoute, "linkedProjectId" | "linkedProjectPlacementY" | "proposedY">,
): string | null {
  if (!route.linkedProjectId || route.proposedY === undefined || route.linkedProjectPlacementY == null) return null;
  if (route.proposedY !== route.linkedProjectPlacementY) return null;
  return "The saved proposed elevation matches the linked project placement. The route was not changed.";
}

/** A linked project that a marker also names is named. The route stays. */
export function routeProjectMarkerNote(
  route: Pick<SimulatedRoute, "linkedProjectId">,
  markers: readonly { linkedProjectId?: string }[],
): string | null {
  if (!route.linkedProjectId) return null;
  if (!markers.some((marker) => marker.linkedProjectId === route.linkedProjectId)) return null;
  return "The linked project is also linked from a marker. The route was not changed.";
}

/** A linked project that no saved marker names is named. The route stays. */
export function routeMissingMarkerProjectNote(
  route: Pick<SimulatedRoute, "linkedProjectId">,
  markers: readonly { linkedProjectId?: string }[],
): string | null {
  if (!route.linkedProjectId || markers.length < 1) return null;
  if (markers.some((marker) => marker.linkedProjectId === route.linkedProjectId)) return null;
  return "The linked project is not linked from a saved marker. The route was not changed.";
}

/** A linked project that the measurement also names is named. The route stays. */
export function routeMeasureProjectNote(
  route: Pick<SimulatedRoute, "linkedProjectId">,
  measure: { linkedProjectId?: string } | null,
): string | null {
  if (!route.linkedProjectId || !measure?.linkedProjectId) return null;
  if (route.linkedProjectId !== measure.linkedProjectId) return null;
  return "The linked project is also linked from the measurement. The route was not changed.";
}

/** A linked project that is not the measurement project is named. The route stays. */
export function routeMissingMeasureProjectNote(
  route: Pick<SimulatedRoute, "linkedProjectId">,
  measure: { linkedProjectId?: string } | null,
): string | null {
  if (!route.linkedProjectId || !measure?.linkedProjectId) return null;
  if (route.linkedProjectId === measure.linkedProjectId) return null;
  return "The linked project is not the measurement project. The route was not changed.";
}

/** A saved route that uses the measured ends is named. The distance stays. */
export function measureRouteEndsNote(
  measure: { fromX: number; fromZ: number; toX: number; toZ: number } | null,
  routes: readonly SimulatedRoute[],
): string | null {
  if (!measure) return null;
  const matches = routes.filter((route) =>
    route.fromX === measure.fromX && route.fromZ === measure.fromZ
    && route.toX === measure.toX && route.toZ === measure.toZ);
  if (matches.length === 0) return null;
  const names = matches.map((route) => repeatedName(routes, route));
  const named = names.length === 1
    ? names[0]
    : names.length === 2
      ? `${names[0]} and ${names[1]}`
      : `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
  const verb = names.length === 1 ? "uses" : "use";
  return `${named} ${verb} these ends. The distance was not recalculated.`;
}

/** A saved route that uses the measured waypoint is named. The distance stays. */
export function measureRouteWaypointNote(
  waypoint: { x: number; z: number } | null,
  routes: readonly SimulatedRoute[],
): string | null {
  if (!waypoint) return null;
  const matches = routes.filter((route) => route.waypointX === waypoint.x && route.waypointZ === waypoint.z);
  if (matches.length === 0) return null;
  const names = matches.map((route) => repeatedName(routes, route));
  const named = names.length === 1
    ? names[0]
    : names.length === 2
      ? `${names[0]} and ${names[1]}`
      : `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
  const verb = names.length === 1 ? "uses" : "use";
  return `${named} ${verb} this waypoint. The distance was not recalculated.`;
}

/** A saved route end at the measured waypoint is named. The distance stays. */
export function measureRouteEndWaypointNote(
  waypoint: { x: number; z: number } | null,
  routes: readonly SimulatedRoute[],
): string | null {
  if (!waypoint) return null;
  const matches = routes.filter((route) =>
    (route.fromX === waypoint.x && route.fromZ === waypoint.z)
    || (route.toX === waypoint.x && route.toZ === waypoint.z));
  if (matches.length === 0) return null;
  const names = matches.map((route) => repeatedName(routes, route));
  const named = names.length === 1
    ? names[0]
    : names.length === 2
      ? `${names[0]} and ${names[1]}`
      : `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
  const verb = names.length === 1 ? "has" : "have";
  return `${named} ${verb} an end at the measured waypoint. The distance was not recalculated.`;
}

/** A saved route waypoint at a measured end is named. The distance stays. */
export function measureRouteWaypointEndNote(
  measure: { fromX: number; fromZ: number; toX: number; toZ: number } | null,
  routes: readonly SimulatedRoute[],
): string | null {
  if (!measure) return null;
  const matches = routes.filter((route) =>
    route.waypointX !== undefined && route.waypointZ !== undefined
    && ((route.waypointX === measure.fromX && route.waypointZ === measure.fromZ)
      || (route.waypointX === measure.toX && route.waypointZ === measure.toZ)));
  if (matches.length === 0) return null;
  const names = matches.map((route) => repeatedName(routes, route));
  const named = names.length === 1
    ? names[0]
    : names.length === 2
      ? `${names[0]} and ${names[1]}`
      : `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
  const verb = names.length === 1 ? "has" : "have";
  return `${named} ${verb} a waypoint at a measured end. The distance was not recalculated.`;
}

/** A saved site point at the measured waypoint is named. The site point stays. */
export function measureSitePointWaypointNote(
  waypoint: { x: number; z: number } | null,
  routes: readonly SimulatedRoute[],
): string | null {
  if (!waypoint) return null;
  const matches = routes.filter((route) =>
    route.linkedSiteX === waypoint.x && route.linkedSiteZ === waypoint.z);
  if (matches.length === 0) return null;
  const names = matches.map((route) => repeatedName(routes, route));
  const named = names.length === 1
    ? names[0]
    : names.length === 2
      ? `${names[0]} and ${names[1]}`
      : `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
  const verb = names.length === 1 ? "has" : "have";
  const pointWord = names.length === 1 ? "site point was" : "site points were";
  return `${named} ${verb} a saved site point at the measured waypoint. The ${pointWord} not moved.`;
}

/** A saved marker at a measured end is named. The marker stays. */
export function measureMarkerNote(
  measure: { fromX: number; fromZ: number; toX: number; toZ: number } | null,
  markers: readonly { id: string; name: string; x: number; z: number }[],
): string | null {
  if (!measure) return null;
  const matches = markers.filter((marker) =>
    (marker.x === measure.fromX && marker.z === measure.fromZ)
    || (marker.x === measure.toX && marker.z === measure.toZ));
  if (matches.length === 0) return null;
  const names = matches.map((marker) => repeatedName(markers, marker));
  const named = names.length === 1
    ? names[0]
    : names.length === 2
      ? `${names[0]} and ${names[1]}`
      : `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
  const verb = names.length === 1 ? "is" : "are";
  const markerWord = names.length === 1 ? "marker was" : "markers were";
  return `${named} ${verb} at a measured end. The ${markerWord} not moved.`;
}

/** A saved marker at the measured waypoint is named. The marker stays. */
export function measureWaypointMarkerNote(
  waypoint: { x: number; z: number } | null,
  markers: readonly { id: string; name: string; x: number; z: number }[],
): string | null {
  if (!waypoint) return null;
  const matches = markers.filter((marker) => marker.x === waypoint.x && marker.z === waypoint.z);
  if (matches.length === 0) return null;
  const names = matches.map((marker) => repeatedName(markers, marker));
  const named = names.length === 1
    ? names[0]
    : names.length === 2
      ? `${names[0]} and ${names[1]}`
      : `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
  const verb = names.length === 1 ? "is" : "are";
  const markerWord = names.length === 1 ? "marker was" : "markers were";
  return `${named} ${verb} at the measured waypoint. The ${markerWord} not moved.`;
}

/** A saved site point at a measured end is named. The site point stays. */
export function measureSitePointNote(
  measure: { fromX: number; fromZ: number; toX: number; toZ: number } | null,
  routes: readonly SimulatedRoute[],
): string | null {
  if (!measure) return null;
  const matches = routes.filter((route) =>
    route.linkedSiteX !== undefined && route.linkedSiteZ !== undefined
    && ((route.linkedSiteX === measure.fromX && route.linkedSiteZ === measure.fromZ)
      || (route.linkedSiteX === measure.toX && route.linkedSiteZ === measure.toZ)));
  if (matches.length === 0) return null;
  const names = matches.map((route) => repeatedName(routes, route));
  const named = names.length === 1
    ? names[0]
    : names.length === 2
      ? `${names[0]} and ${names[1]}`
      : `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
  const verb = names.length === 1 ? "has" : "have";
  const pointWord = names.length === 1 ? "site point was" : "site points were";
  return `${named} ${verb} a saved site point at a measured end. The ${pointWord} not moved.`;
}

/** A repeated name gets its place in the list. A unique name stays as written. */
export function repeatedName(items: readonly { id: string; name: string }[], item: { id: string; name: string }): string {
  const same = items.filter((entry) => entry.name === item.name);
  if (same.length < 2) return item.name;
  return `${item.name} ${same.findIndex((entry) => entry.id === item.id) + 1}`;
}

/** A repeated name gets its place in the list. A unique name stays as written. */
export function routeActionName(routes: readonly { id: string; name: string }[], route: { id: string; name: string }, action: string): string {
  return `${action} ${repeatedName(routes, route)}`;
}

/** The smaller horizontal length. Construction effort and scenic value are not compared. */
export function shortestHorizontal(routes: readonly SimulatedRoute[]): SimulatedRoute | null {
  if (routes.length === 0) return null;
  return [...routes].sort((left, right) => routeLength(left) - routeLength(right) || left.name.localeCompare(right.name))[0] ?? null;
}

function joinedNames(names: readonly string[]): string {
  if (names.length <= 1) return names[0] ?? "";
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  return `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
}

/** Names every saved route that shares the shortest horizontal length. A tie is not a preference. */
export function shortestLengthSentence(routes: readonly SimulatedRoute[]): string | null {
  if (routes.length < 2) return null;
  const shortest = shortestHorizontal(routes);
  if (!shortest) return null;
  const length = routeLength(shortest);
  const names = routes
    .filter((route) => routeLength(route) === length)
    .map((route) => repeatedName(routes, route))
    .sort((left, right) => left.localeCompare(right));
  const tie = names.length > 1 ? " That tie is not a preference." : "";
  return `Shortest horizontal length: ${joinedNames(names)}.${tie} Construction effort and scenic value are unknown.`;
}

/** Compares the shortest saved length with the longest. The difference is not a construction cost. */
export function lengthTradeoff(
  routes: readonly SimulatedRoute[],
  measure: { linkedProjectId?: string } | null = null,
  markers: readonly { linkedProjectId?: string }[] = [],
): string | null {
  if (routes.length < 2) return null;
  const ranked = [...routes].sort((left, right) => routeLength(left) - routeLength(right) || left.name.localeCompare(right.name));
  const shorter = ranked[0];
  const longer = ranked[ranked.length - 1];
  const difference = routeLength(longer) - routeLength(shorter);
  const endsDiffer = new Set(routes.map((route) => `${route.fromX},${route.fromZ},${route.toX},${route.toZ}`)).size > 1;
  const endsClause = endsDiffer ? "The saved ends differ. " : "";
  const seedsDiffer = new Set(routes.map((route) => route.seed ?? "")).size > 1;
  const dimensionsDiffer = new Set(routes.map((route) => route.dimension ?? "")).size > 1;
  const kindsDiffer = new Set(routes.map((route) => route.kind ?? "")).size > 1;
  const waypointKeys = routes.map((route) => route.waypointX === undefined || route.waypointZ === undefined ? null : `${route.waypointX},${route.waypointZ}`);
  const presentWaypoints = waypointKeys.filter((key) => key !== null);
  const waypointClause = presentWaypoints.length !== 0 && presentWaypoints.length !== routes.length
    ? "The saved routes do not all include a waypoint. "
    : presentWaypoints.length === routes.length && new Set(presentWaypoints).size > 1
      ? "The saved waypoints differ. "
      : "";
  const onEndKeys = routes
    .filter((route) => route.waypointX !== undefined && route.waypointZ !== undefined)
    .map((route) =>
      (route.waypointX === route.fromX && route.waypointZ === route.fromZ)
      || (route.waypointX === route.toX && route.waypointZ === route.toZ)
        ? "end"
        : "off");
  const waypointEndClause = onEndKeys.length > 1 && new Set(onEndKeys).size > 1
    ? "The saved waypoints are not all on an end. "
    : "";
  const elevationKeys = routes.map((route) => route.proposedY === undefined ? null : String(route.proposedY));
  const presentElevations = elevationKeys.filter((key) => key !== null);
  const elevationClause = presentElevations.length !== 0 && presentElevations.length !== routes.length
    ? "The saved routes do not all name a proposed elevation. Ground elevation stays unknown. "
    : presentElevations.length === routes.length && new Set(presentElevations).size > 1
      ? "The saved proposed elevations differ. Ground elevation stays unknown. "
      : "";
  const seedClause = seedsDiffer ? "The saved seeds differ. " : "";
  const dimensionClause = dimensionsDiffer ? "The saved dimensions differ. " : "";
  const editionsDiffer = new Set(routes.map((route) => route.edition ?? "")).size > 1;
  const editionClause = editionsDiffer ? "The saved editions differ. " : "";
  const versionsDiffer = new Set(routes.map((route) => route.versionLabel ?? "")).size > 1;
  const versionClause = versionsDiffer ? "The saved versions differ. " : "";
  const kindClause = kindsDiffer ? "The saved kinds differ. " : "";
  const sitesDiffer = new Set(routes.map((route) => route.linkedSiteId ?? "")).size > 1;
  const projectsDiffer = new Set(routes.map((route) => route.linkedProjectId ?? "")).size > 1;
  const siteClause = sitesDiffer ? "The saved linked sites differ. " : "";
  const sitePointKeys = routes.map((route) => route.linkedSiteX === undefined || route.linkedSiteZ === undefined ? null : `${route.linkedSiteX},${route.linkedSiteZ}`);
  const presentSitePoints = sitePointKeys.filter((key) => key !== null);
  const sitePointClause = presentSitePoints.length > 1 && new Set(presentSitePoints).size > 1
    ? "The saved linked site points differ. "
    : "";
  const siteOnEndKeys = routes
    .filter((route) => route.linkedSiteX !== undefined && route.linkedSiteZ !== undefined)
    .map((route) =>
      (route.linkedSiteX === route.fromX && route.linkedSiteZ === route.fromZ)
      || (route.linkedSiteX === route.toX && route.linkedSiteZ === route.toZ)
        ? "end"
        : "off");
  const sitePointEndClause = siteOnEndKeys.length > 1 && new Set(siteOnEndKeys).size > 1
    ? "The saved site points are not all on an end. "
    : "";
  const siteAtWaypointKeys = routes
    .filter((route) => route.linkedSiteX !== undefined && route.linkedSiteZ !== undefined && route.waypointX !== undefined && route.waypointZ !== undefined)
    .map((route) =>
      route.linkedSiteX === route.waypointX && route.linkedSiteZ === route.waypointZ
        ? "at"
        : "off");
  const sitePointWaypointClause = siteAtWaypointKeys.length > 1 && new Set(siteAtWaypointKeys).size > 1
    ? "The saved site points are not all at the waypoint. "
    : "";
  const projectClause = projectsDiffer ? "The saved linked projects differ. " : "";
  const measureProjectKeys = routes
    .filter((route) => route.linkedProjectId)
    .map((route) => measure?.linkedProjectId && route.linkedProjectId === measure.linkedProjectId ? "shared" : "other");
  const measureProjectClause = measureProjectKeys.length > 1 && new Set(measureProjectKeys).size > 1
    ? "The saved linked projects are not all the measurement project. "
    : "";
  const markerProjectKeys = routes
    .filter((route) => route.linkedProjectId)
    .map((route) => markers.some((marker) => marker.linkedProjectId === route.linkedProjectId) ? "linked" : "open");
  const markerProjectClause = markerProjectKeys.length > 1 && new Set(markerProjectKeys).size > 1
    ? "The saved linked projects are not all linked from a marker. "
    : "";
  const placementKeys = routes
    .filter((route) => route.linkedProjectId)
    .map((route) => route.linkedProjectPlacementY == null ? "none" : String(route.linkedProjectPlacementY));
  const projectPlacementClause = placementKeys.length > 1 && new Set(placementKeys).size > 1
    ? "The saved linked project placements differ. "
    : "";
  const elevationAgreementKeys = routes
    .filter((route) => route.linkedProjectId && route.proposedY !== undefined && route.linkedProjectPlacementY != null)
    .map((route) => route.proposedY === route.linkedProjectPlacementY ? "match" : "differ");
  const elevationAgreementClause = elevationAgreementKeys.length > 1 && new Set(elevationAgreementKeys).size > 1
    ? "The saved proposed elevations are not all the same as their project placements. "
    : "";
  const differenceClauses = `${endsClause}${seedClause}${dimensionClause}${editionClause}${versionClause}${kindClause}${waypointClause}${waypointEndClause}${elevationClause}${siteClause}${sitePointClause}${sitePointEndClause}${sitePointWaypointClause}${projectClause}${measureProjectClause}${markerProjectClause}${projectPlacementClause}${elevationAgreementClause}`;
  const longerName = repeatedName(routes, longer);
  const shorterName = repeatedName(routes, shorter);
  if (difference === 0) {
    if (routes.length > 2) {
      return `All ${routes.length} saved routes have the same horizontal length. ${differenceClauses}Construction effort is unknown.`;
    }
    return `${longerName} and ${shorterName} have the same horizontal length. ${differenceClauses}Construction effort is unknown.`;
  }
  const unit = difference === 1 ? "block" : "blocks";
  const compared = routes.length > 2 ? `${routes.length} saved routes were compared. ` : "";
  return `${compared}${longerName} is ${difference} ${unit} longer than ${shorterName}. That difference is horizontal length only. ${differenceClauses}Construction effort is unknown.`;
}

export function readRoutes(storage: Storage): SimulatedRoute[] {
  try {
    const raw = storage.getItem(storageKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.flatMap((item) => {
      if (!item || typeof item !== "object") return [];
      const route = item as Partial<SimulatedRoute>;
      if (typeof route.id !== "string" || typeof route.name !== "string" || storedNameError(route.name) || route.origin !== "simulated") return [];
      const fromX = integer(route.fromX);
      const fromZ = integer(route.fromZ);
      const toX = integer(route.toX);
      const toZ = integer(route.toZ);
      if (fromX === undefined || fromZ === undefined || toX === undefined || toZ === undefined) return [];
      if (!withinHorizontalWorld(fromX, fromZ) || !withinHorizontalWorld(toX, toZ)) return [];
      const waypointX = integer(route.waypointX);
      const waypointZ = integer(route.waypointZ);
      const hasWaypoint = route.waypointX !== undefined || route.waypointZ !== undefined;
      if (hasWaypoint && (waypointX === undefined || waypointZ === undefined)) return [];
      if (waypointX !== undefined && waypointZ !== undefined && !withinHorizontalWorld(waypointX, waypointZ)) return [];
      const linkedSiteId = route.linkedSiteId === "ground-66" || route.linkedSiteId === "ground-64" ? route.linkedSiteId : undefined;
      const linkedSiteX = integer(route.linkedSiteX);
      const linkedSiteZ = integer(route.linkedSiteZ);
      const linkedPoint = linkedSiteId !== undefined && linkedSiteX !== undefined && linkedSiteZ !== undefined && withinHorizontalWorld(linkedSiteX, linkedSiteZ)
        ? { linkedSiteX, linkedSiteZ }
        : {};
      const seed = typeof route.seed === "string" ? signedSeed(route.seed) ?? undefined : undefined;
      const edition = route.edition === "Java" || route.edition === "Bedrock" ? route.edition : undefined;
      const versionLabel = route.versionLabel === "1.21.11" || route.versionLabel === "26.3" ? route.versionLabel : undefined;
      const kind = acceptedRouteKind(route.kind);
      const dimension = acceptedDimension(route.dimension);
      const proposedY = integer(route.proposedY);
      const proposedFits = proposedY !== undefined && (dimension ? withinVerticalWorld(proposedY, dimension) : withinAnyVerticalWorld(proposedY));
      const linkedProjectId = typeof route.linkedProjectId === "string" && route.linkedProjectId.length > 0 ? route.linkedProjectId : undefined;
      const storedPlacement = route.linkedProjectPlacementY;
      const parsedPlacement = integer(storedPlacement);
      const linkedPlacement = storedPlacement === null || storedPlacement === undefined
        ? null
        : parsedPlacement !== undefined && withinAnyVerticalWorld(parsedPlacement) ? parsedPlacement : undefined;
      const projectLink = linkedProjectId && linkedPlacement !== undefined
        ? { linkedProjectId, linkedProjectPlacementY: linkedPlacement }
        : {};
      return [{
        id: route.id,
        name: route.name,
        fromX,
        fromZ,
        toX,
        toZ,
        ...(waypointX === undefined ? {} : { waypointX, waypointZ }),
        ...(linkedSiteId === undefined ? {} : { linkedSiteId }),
        ...linkedPoint,
        ...(seed ? { seed } : {}),
        ...(edition ? { edition } : {}),
        ...(versionLabel ? { versionLabel } : {}),
        ...(kind ? { kind } : {}),
        ...(dimension ? { dimension } : {}),
        ...(proposedFits ? { proposedY } : {}),
        ...projectLink,
        origin: "simulated" as const,
      }];
    });
  } catch {
    return [];
  }
}

/** A saved route keeps its length when the version changes. A missing version is not a difference. */
export function routeVersionNote(saved: WorkspaceVersion | undefined, current: WorkspaceVersion): string | null {
  if (!saved || saved === current) return null;
  return "This route was saved for a different version. The length was not recalculated.";
}

/** A saved route keeps its length when the edition changes. A missing edition is not a difference. */
export function routeEditionNote(saved: WorkspaceEdition | undefined, current: WorkspaceEdition): string | null {
  if (!saved || saved === current) return null;
  return "This route was saved for a different edition. The length was not recalculated.";
}

/** A saved route keeps its length when the seed changes. */
export function routeSeedNote(savedSeed: string | undefined, currentSeed: string | null): string | null {
  if (!savedSeed || !currentSeed || savedSeed === currentSeed) return null;
  return "This route was saved for a different seed. The length was not recalculated.";
}

export function writeRoutes(storage: Storage, routes: readonly SimulatedRoute[]): void {
  storage.setItem(storageKey, JSON.stringify(routes));
}

/** Removes every saved route from this browser. They were not built routes. */
export function clearRoutes(storage: Storage): void {
  storage.removeItem(storageKey);
}

/** Replaces one saved route. An unknown id leaves the list unchanged. */
export function replaceRoute(routes: readonly SimulatedRoute[], next: SimulatedRoute): SimulatedRoute[] {
  if (!routes.some((route) => route.id === next.id)) return [...routes];
  return routes.map((route) => (route.id === next.id ? next : route));
}
