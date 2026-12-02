/** Rank by cut plus fill, shown separately. No suitability percentage. */
export type SiteMeasure = {
  id: string;
  cut: number;
  fill: number;
};

export type RankedSite = SiteMeasure & {
  total: number;
  reason: string;
};

export function rankSites(sites: readonly SiteMeasure[]): RankedSite[] {
  return sites
    .map((site) => ({
      ...site,
      total: site.cut + site.fill,
      reason: `cut ${site.cut}, fill ${site.fill}`,
    }))
    .sort((left, right) => left.total - right.total || left.id.localeCompare(right.id));
}
