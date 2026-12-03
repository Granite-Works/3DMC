/** Rank by cut plus fill, shown separately. No suitability percentage. */
import { specificationFootprint, terrainCutFill } from "./foundation";
import { chunkLabel, horizontalDistance } from "./measure";
import { withinHorizontalWorld } from "./worldBounds";

export type SiteMeasure = {
  id: string;
  cut: number;
  fill: number;
  x?: number;
  z?: number;
};

export type RankedSite = SiteMeasure & {
  total: number;
  reason: string;
};

export function rankSites(sites: readonly SiteMeasure[], maximumTotal: number | null = null): RankedSite[] {
  return sites
    .map((site) => ({
      ...site,
      total: site.cut + site.fill,
      reason: `cut ${site.cut}, fill ${site.fill}`,
    }))
    .filter((site) => maximumTotal === null || site.total <= maximumTotal)
    .sort((left, right) => left.total - right.total || left.id.localeCompare(right.id));
}

/** A preferred fixture site sorts first. The reason names the preference. There is no percentage. */
export function preferSite(sites: readonly RankedSite[], preferredId: string | null): RankedSite[] {
  const preferred = preferredId === "ground-66" || preferredId === "ground-64" ? preferredId : null;
  if (!preferred) return sites.map((site) => ({ ...site }));
  return [...sites]
    .sort((left, right) => {
      const leftRank = left.id === preferred ? 0 : 1;
      const rightRank = right.id === preferred ? 0 : 1;
      return leftRank - rightRank || left.total - right.total || left.id.localeCompare(right.id);
    })
    .map((site) => (site.id === preferred ? { ...site, reason: `${site.reason}, preferred` } : { ...site }));
}

/** Drops a later site that is closer than the minimum to one already kept. Sites without a position stay. */
export function separateSites(sites: readonly RankedSite[], minimumDistance: number): RankedSite[] {
  const kept: RankedSite[] = [];
  for (const site of sites) {
    const near = kept.some((other) => {
      if (site.x === undefined || site.z === undefined || other.x === undefined || other.z === undefined) return false;
      return Math.hypot(site.x - other.x, site.z - other.z) < minimumDistance;
    });
    if (!near) kept.push(site);
  }
  return kept;
}

/** The hand-written planning fixture. The nearby duplicate is removed by separateSites. */
export function planningSites(): SiteMeasure[] {
  return [
    { id: "ground-66", ...terrainCutFill(specificationFootprint(), 66), x: 0, z: 0 },
    { id: "ground-64", ...terrainCutFill(specificationFootprint(), 64), x: 80, z: 0 },
    { id: "ground-66-near", cut: 30, fill: 30, x: 4, z: 0 },
  ];
}

export type SitePoint = { x: number; z: number };

/** Session positions replace the fixture coordinates. The cut and fill stay. */
export function placeSites(overrides: Readonly<Record<string, SitePoint>> = {}): SiteMeasure[] {
  return planningSites().map((site) => {
    const moved = overrides[site.id];
    if (!moved || !Number.isInteger(moved.x) || !Number.isInteger(moved.z)) return site;
    return { ...site, x: moved.x, z: moved.z };
  });
}

/** The first two listed positions. Cut and fill are compared. There is no percentage. */
export function diversitySentence(sites: readonly RankedSite[]): string | null {
  const placed = sites.filter((site): site is RankedSite & { x: number; z: number } => (
    site.x !== undefined && site.z !== undefined
  ));
  const [first, second] = placed;
  if (!first || !second) return null;
  const apart = horizontalDistance(first.x, first.z, second.x, second.z);
  const work = first.cut === second.cut && first.fill === second.fill ? "Cut and fill match." : "Cut and fill differ.";
  return `${second.id} is ${apart} blocks from ${first.id}. ${work} No suitability percentage.`;
}

/** Why the fixture list is empty. The sentence does not change the limit or an avoid choice. */
export function emptySiteSentence(limitRemovedAll: boolean, bothAvoided: boolean, slopeRequired = false): string {
  const base = "No valid match on this fixture.";
  if (slopeRequired) {
    const also = bothAvoided && limitRemovedAll
      ? " The avoided sites and the total limit also removed every site."
      : bothAvoided
        ? " Both sites are also avoided."
        : limitRemovedAll
          ? " The total limit also removed every site."
          : "";
    return `${base} Classified slope is required and the slope is unknown.${also} This list does not drop that requirement.`;
  }
  if (bothAvoided && limitRemovedAll) {
    return `${base} The avoided sites and the total limit removed every site. This list does not change those choices.`;
  }
  if (bothAvoided) return `${base} Both sites are avoided. This list does not clear that choice.`;
  if (limitRemovedAll) return `${base} The total limit removed every site. This list does not raise that limit.`;
  return base;
}

/** Only the two fixture sites can be avoided. Any other id is ignored. */
export function acceptedAvoid(ids: readonly string[]): string[] {
  return ids.filter((id) => id === "ground-66" || id === "ground-64");
}

function listedSites(
  maximumTotal: number | null,
  overrides: Readonly<Record<string, SitePoint>> = {},
  avoided: readonly string[] = [],
  slopeRequired = false,
): RankedSite[] {
  if (slopeRequired) return [];
  const skip = new Set(acceptedAvoid(avoided));
  return separateSites(rankSites(placeSites(overrides), maximumTotal), 16).filter((site) => !skip.has(site.id));
}

const moveKey = "3dmc.site-moves.v1";

/** A moved fixture site stays at an integer position. Any other id is ignored. */
export function readSiteMoves(storage: Storage): Record<string, SitePoint> {
  try {
    const raw = storage.getItem(moveKey);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, { x?: unknown; z?: unknown }>;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const moves: Record<string, SitePoint> = {};
    for (const id of ["ground-66", "ground-64"] as const) {
      const point = parsed[id];
      if (typeof point?.x === "number" && typeof point?.z === "number" && withinHorizontalWorld(point.x, point.z)) {
        moves[id] = { x: point.x, z: point.z };
      }
    }
    return moves;
  } catch {
    return {};
  }
}

export function writeSiteMoves(storage: Storage, moves: Readonly<Record<string, SitePoint>>): void {
  const kept: Record<string, SitePoint> = {};
  for (const id of ["ground-66", "ground-64"] as const) {
    const point = moves[id];
    if (point && withinHorizontalWorld(point.x, point.z)) kept[id] = { x: point.x, z: point.z };
  }
  storage.setItem(moveKey, JSON.stringify(kept));
}

export function visibleSiteIds(
  maximumTotal: number | null,
  overrides: Readonly<Record<string, SitePoint>> = {},
  avoided: readonly string[] = [],
  slopeRequired = false,
): string[] {
  return listedSites(maximumTotal, overrides, avoided, slopeRequired).map((site) => site.id);
}

/** The chunk label for a site still in the separated list. A removed site has none. */
export function linkedSiteChunk(
  id: string | undefined,
  maximumTotal: number | null,
  overrides: Readonly<Record<string, SitePoint>> = {},
  avoided: readonly string[] = [],
  slopeRequired = false,
): string | null {
  if (!id) return null;
  const site = listedSites(maximumTotal, overrides, avoided, slopeRequired).find((item) => item.id === id);
  if (!site || site.x === undefined || site.z === undefined) return null;
  return `${site.id}. ${chunkLabel(site.x, site.z)}`;
}

/** Current coordinates of a site that is still listed. */
export function linkedSitePoint(
  id: string | undefined,
  maximumTotal: number | null,
  overrides: Readonly<Record<string, SitePoint>> = {},
  avoided: readonly string[] = [],
  slopeRequired = false,
): SitePoint | null {
  if (!id) return null;
  const site = listedSites(maximumTotal, overrides, avoided, slopeRequired).find((item) => item.id === id);
  if (!site || site.x === undefined || site.z === undefined) return null;
  return { x: site.x, z: site.z };
}
