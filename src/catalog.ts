import biomes from "../3DMC-Cursor-Handover/3DMC-Cursor-Handover/assets-approved/biomes.json";
import structures from "../3DMC-Cursor-Handover/3DMC-Cursor-Handover/assets-approved/structures.json";
import variants from "../3DMC-Cursor-Handover/3DMC-Cursor-Handover/assets-approved/variants.json";

export type Dimension = "Overworld" | "Nether" | "End";

export type CatalogGroup = "Biomes" | "Structures and features" | "Structure variants";

export type CatalogEntry = {
  id: string;
  name: string;
  group: CatalogGroup;
  dimensions: Dimension[];
};

type BiomeRecord = { id: string; name: string; dimension: Dimension };
type StructureRecord = { id: string; name: string; category: string };
type VariantRecord = { id: string; name: string; parent: string };

const excludedIds = new Set(["buried-treasure"]);

const iconModules = import.meta.glob(
  "../3DMC-Cursor-Handover/3DMC-Cursor-Handover/assets-approved/{biomes,structures,variants,map}/*.svg",
  { eager: true, query: "?url", import: "default" },
);

const iconById = new Map<string, string>();
for (const [path, url] of Object.entries(iconModules)) {
  const id = path.split("/").pop()?.replace(/\.svg$/, "") ?? "";
  if (!id || excludedIds.has(id) || typeof url !== "string") continue;
  iconById.set(id, url);
}

/** Approved original artwork. Buried treasure has no icon in the application. */
export function catalogIcon(id: string): string | null {
  if (excludedIds.has(id)) return null;
  return iconById.get(id) ?? null;
}

const dimensions: Dimension[] = ["Overworld", "Nether", "End"];

function dimensionsForCategory(category: string): Dimension[] {
  if (category === "Additional world-generation features") return ["Overworld"];
  return dimensions.filter((dimension) => category.split("/").some((part) => part.trim() === dimension));
}

export function productionCatalog(): CatalogEntry[] {
  const structureDimensions = new Map(
    (structures as StructureRecord[])
      .filter((entry) => !excludedIds.has(entry.id))
      .map((entry) => [entry.id, dimensionsForCategory(entry.category)]),
  );
  const biomeEntries: CatalogEntry[] = (biomes as BiomeRecord[]).map((entry) => ({
    id: entry.id,
    name: entry.name,
    group: "Biomes",
    dimensions: [entry.dimension],
  }));
  const structureEntries: CatalogEntry[] = (structures as StructureRecord[])
    .filter((entry) => !excludedIds.has(entry.id))
    .map((entry) => ({
      id: entry.id,
      name: entry.name,
      group: "Structures and features",
      dimensions: structureDimensions.get(entry.id) ?? [],
    }));
  const variantEntries: CatalogEntry[] = (variants as VariantRecord[])
    .filter((entry) => !excludedIds.has(entry.id) && !excludedIds.has(entry.parent))
    .map((entry) => ({
      id: entry.id,
      name: entry.name,
      group: "Structure variants",
      dimensions: structureDimensions.get(entry.parent) ?? [],
    }));
  return [...biomeEntries, ...structureEntries, ...variantEntries];
}

export type CatalogMatch = {
  entry: CatalogEntry;
  matchReason: "Listed in this dimension" | "Name match" | "Identifier match";
};

/** A catalog hit has no world coordinate. */
export function searchCatalog(entries: CatalogEntry[], dimension: Dimension, query: string): CatalogMatch[] {
  const needle = query.trim().toLowerCase();
  const hits: CatalogMatch[] = [];
  for (const entry of entries) {
    if (!entry.dimensions.includes(dimension)) continue;
    if (needle.length === 0) hits.push({ entry, matchReason: "Listed in this dimension" });
    else if (entry.name.toLowerCase().includes(needle)) hits.push({ entry, matchReason: "Name match" });
    else if (entry.id.toLowerCase().includes(needle)) hits.push({ entry, matchReason: "Identifier match" });
  }
  return hits;
}

export function filterCatalog(entries: CatalogEntry[], dimension: Dimension, query: string): CatalogEntry[] {
  return searchCatalog(entries, dimension, query).map((hit) => hit.entry);
}

export const villageExamples = [
  { name: "Plains Village", id: "village-plains", x: 1248, y: 72 as number | null, z: -384, biome: "Plains" },
  { name: "Savanna Village", id: "village-savanna", x: -912, y: null, z: 640, biome: "Savanna" },
  { name: "Plains Village", id: "village-plains", x: 2864, y: null, z: 928, biome: "Plains" },
] as const;
