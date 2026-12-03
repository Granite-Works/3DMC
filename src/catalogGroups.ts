/** Which catalog groups the search list shows. Hiding a group does not delete entries. */
import type { CatalogGroup } from "./catalog";

export const catalogGroups = ["Biomes", "Structures and features", "Structure variants"] as const satisfies readonly CatalogGroup[];

const storageKey = "3dmc.catalog-groups.v1";

export function readHiddenGroups(storage: Storage): CatalogGroup[] {
  try {
    const raw = storage.getItem(storageKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return catalogGroups.filter((group) => parsed.includes(group));
  } catch {
    return [];
  }
}

export function writeHiddenGroups(storage: Storage, hidden: readonly CatalogGroup[]): void {
  const known = catalogGroups.filter((group) => hidden.includes(group));
  storage.setItem(storageKey, JSON.stringify(known));
}
