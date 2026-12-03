/** Rank by cut plus fill, shown separately. No suitability percentage. */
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
