import { chunkLabel } from "./measure";

export type SchematicCell = "solid" | "air" | "unknown";

export type CutFill = {
  cut: number;
  fill: number;
};

export type SchematicAccount = {
  lowestOccupiedLayer: number | null;
  occupied: number;
  airIgnored: number;
  unknown: number;
};

/** Minimum, maximum, and their difference. This is not a biome or slope class. */
export function terrainSpan(heights: readonly number[]): { minimum: number; maximum: number; variation: number } {
  if (heights.length === 0) return { minimum: 0, maximum: 0, variation: 0 };
  const minimum = Math.min(...heights);
  const maximum = Math.max(...heights);
  return { minimum, maximum, variation: maximum - minimum };
}

/** The elevation shown to a person is the first block the build occupies. */
export function firstPlacementY(supportingGroundY: number): number {
  return supportingGroundY + 1;
}

/** Supporting ground is the block directly under the first placement block. */
export function supportingGroundY(firstPlacementY: number): number {
  return firstPlacementY - 1;
}

export function specificationFootprint(): number[] {
  return [64, 65, 66, 67, 68].flatMap((height) => Array.from({ length: 10 }, () => height));
}

/** Five heights, each repeated across a width of ten. Slope is not derived from the span. */
export const specificationFootprintSize = { width: 10, depth: 5 } as const;

export function footprintSentence(size: { width: number; depth: number }): string {
  return `Footprint width ${size.width}, depth ${size.depth}. ${size.width * size.depth} columns. Slope is not classified.`;
}

/** Cut and fill use supporting-ground heights. Air is not an input. */
export function terrainCutFill(columnGroundHeights: readonly number[], desiredGroundY: number): CutFill {
  let cut = 0;
  let fill = 0;
  for (const height of columnGroundHeights) {
    cut += Math.max(0, height - desiredGroundY);
    fill += Math.max(0, desiredGroundY - height);
  }
  return { cut, fill };
}

export function terrainCutFillForPlacement(
  columnGroundHeights: readonly number[],
  firstPlacementBlockY: number,
): CutFill {
  return terrainCutFill(columnGroundHeights, supportingGroundY(firstPlacementBlockY));
}

/**
 * Chooses the supporting ground Y with the smallest cut plus fill.
 * Cut and fill stay separate. A tie keeps the lower ground and is reported.
 */
/** A blank limit allows every total. A set limit rejects a larger cut plus fill. */
export function withinCutFillLimit(volumes: CutFill, maximumTotal: number | null): boolean {
  if (maximumTotal === null) return true;
  return volumes.cut + volumes.fill <= maximumTotal;
}

export function recommendGroundY(columnGroundHeights: readonly number[]): { groundY: number; tie: boolean } {
  const lowest = Math.min(...columnGroundHeights);
  const highest = Math.max(...columnGroundHeights);
  let groundY = lowest;
  let bestTotal = Number.POSITIVE_INFINITY;
  let tie = false;
  for (let candidate = lowest; candidate <= highest; candidate += 1) {
    const volumes = terrainCutFill(columnGroundHeights, candidate);
    const total = volumes.cut + volumes.fill;
    if (total < bestTotal) {
      groundY = candidate;
      bestTotal = total;
      tie = false;
    } else if (total === bestTotal) {
      tie = true;
    }
  }
  return { groundY, tie };
}

/**
 * Layers are ordered from the bottom. Occupied means solid.
 * Air is ignored. Unknown stays unknown and does not become cut or fill.
 */
export function accountSchematic(layersFromBottom: readonly (readonly SchematicCell[])[]): SchematicAccount {
  let lowestOccupiedLayer: number | null = null;
  let occupied = 0;
  let airIgnored = 0;
  let unknown = 0;
  layersFromBottom.forEach((layer, index) => {
    for (const cell of layer) {
      if (cell === "solid") {
        occupied += 1;
        if (lowestOccupiedLayer === null) lowestOccupiedLayer = index;
      } else if (cell === "air") airIgnored += 1;
      else unknown += 1;
    }
  });
  return { lowestOccupiedLayer, occupied, airIgnored, unknown };
}

export function rotateQuarterTurn(layer: readonly (readonly SchematicCell[])[]): SchematicCell[][] {
  const height = layer.length;
  const width = layer[0]?.length ?? 0;
  const turned: SchematicCell[][] = Array.from({ length: width }, () => Array.from({ length: height }, () => "air" as SchematicCell));
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      turned[x][height - 1 - y] = layer[y][x];
    }
  }
  return turned;
}

export function mirrorHorizontal(layer: readonly (readonly SchematicCell[])[]): SchematicCell[][] {
  return layer.map((row) => [...row].reverse());
}

export type HandFacing = "north" | "east" | "south" | "west";

const handFacings = ["north", "east", "south", "west"] as const;

/** A horizontal mirror flips east and west. North and south stay. */
export function mirrorFacing(facing: HandFacing): HandFacing {
  if (facing === "east") return "west";
  if (facing === "west") return "east";
  return facing;
}

/** The written facing is east. Mirror is applied first, then clockwise quarter turns. */
export function turnedFacing(turns: number, mirrored: boolean): HandFacing {
  const start = mirrored ? mirrorFacing("east") : "east";
  const count = ((turns % 4) + 4) % 4;
  return handFacings[(handFacings.indexOf(start) + count) % 4];
}

export function facingSentence(turns: number, mirrored: boolean): string {
  return `Hand-written facing: ${turnedFacing(turns, mirrored)}. Not a block state from a file.`;
}

export type HandHinge = "left" | "right";

/** The written hinge is left. A mirror flips it. Quarter turns do not. */
export function hingeSide(turns: number, mirrored: boolean): HandHinge {
  const quarter = ((turns % 4) + 4) % 4;
  const side: HandHinge = mirrored ? "right" : "left";
  return quarter >= 0 ? side : side;
}

export function hingeSentence(turns: number, mirrored: boolean): string {
  return `Hand-written hinge: ${hingeSide(turns, mirrored)}. A quarter turn does not change it. Not a block state from a file.`;
}

export type HandHalf = "bottom" | "top";

/** The written half stays. A mirror and a quarter turn do not move it. */
export function preservedHalf(half: HandHalf): HandHalf {
  return half === "top" ? "top" : "bottom";
}

export function halfSentence(half: HandHalf): string {
  return `Hand-written half: ${preservedHalf(half)}. A mirror and a quarter turn do not change it. Not a block state from a file.`;
}

/** Waterlogged stays as written. A mirror and a quarter turn do not change it. */
export function preservedWaterlogged(waterlogged: boolean): boolean {
  return waterlogged === true;
}

export function waterloggedSentence(waterlogged: boolean): string {
  return `Hand-written waterlogged: ${preservedWaterlogged(waterlogged) ? "true" : "false"}. A mirror and a quarter turn do not change it. Not a block state from a file.`;
}

/** Applies the requested number of quarter turns. Zero leaves the layer as written. */
export function quarterTurnedLayer(layer: readonly (readonly SchematicCell[])[], turns: number): SchematicCell[][] {
  let current = layer.map((row) => [...row]);
  const count = ((turns % 4) + 4) % 4;
  for (let step = 0; step < count; step += 1) current = rotateQuarterTurn(current);
  return current;
}

export type HandPlacement = { x: number; y: number; z: number };

export const defaultHandPlacement: HandPlacement = { x: 0, y: 0, z: 0 };

/** Integer placement of the hand-written layer. It is not a parsed schematic. */
export function placementSentence(place: HandPlacement): string {
  return `Hand-written placement X ${place.x}, Y ${place.y}, Z ${place.z}. ${chunkLabel(place.x, place.z)} Not a schematic file.`;
}

export type HandRegion = { id: string; x: number; y: number; z: number };

/** Region main is the origin. Region wing is 16 blocks west and 32 blocks along Z. */
export const handWrittenRegions: readonly HandRegion[] = [
  { id: "main", x: 0, y: 0, z: 0 },
  { id: "wing", x: -16, y: 0, z: 32 },
];

/** Placement moves both regions. Their offset stays the one written above. */
export function placeRegions(origin: HandPlacement, regions: readonly HandRegion[] = handWrittenRegions): HandRegion[] {
  return regions.map((region) => ({
    id: region.id,
    x: origin.x + region.x,
    y: origin.y + region.y,
    z: origin.z + region.z,
  }));
}

export function regionOffsetSentence(regions: readonly HandRegion[] = handWrittenRegions): string {
  const main = regions.find((region) => region.id === "main");
  const wing = regions.find((region) => region.id === "wing");
  if (!main || !wing) return "Region offset is unknown. Not a schematic file.";
  return `Region wing is X ${wing.x - main.x}, Y ${wing.y - main.y}, Z ${wing.z - main.z} from region main. Placement does not change that offset. Not a schematic file.`;
}

/** The fixture recommendation as a placement the user can accept or replace. */
export function suggestedPlacement(): HandPlacement {
  const recommendation = recommendGroundY(specificationFootprint());
  return { x: 0, y: firstPlacementY(recommendation.groundY), z: 0 };
}

export function suggestionSentence(current: HandPlacement): string {
  const suggested = suggestedPlacement();
  const same = current.x === suggested.x && current.y === suggested.y && current.z === suggested.z;
  const state = same
    ? "The current placement matches that suggestion."
    : "The current placement overrides that suggestion.";
  return `Suggested placement X ${suggested.x}, Y ${suggested.y}, Z ${suggested.z}. ${state} Not a schematic file.`;
}

/** The original span, or the cut and fill at the recommended ground. The map is unchanged. */
export function virtualEarthworkSentence(showingAfter: boolean): string {
  const footprint = specificationFootprint();
  if (!showingAfter) {
    const span = terrainSpan(footprint);
    return `Original fixture. Ground from ${span.minimum} to ${span.maximum}. The map was not changed.`;
  }
  const recommendation = recommendGroundY(footprint);
  const volumes = terrainCutFill(footprint, recommendation.groundY);
  return `Virtual change at ground Y ${recommendation.groundY}. Cut ${volumes.cut}. Fill ${volumes.fill}. The map was not changed.`;
}

export function regionPositionSentence(origin: HandPlacement, regions: readonly HandRegion[] = handWrittenRegions): string {
  const placed = placeRegions(origin, regions)
    .map((region) => `Region ${region.id} at X ${region.x}, Y ${region.y}, Z ${region.z}`)
    .join(". ");
  return `Hand-written regions. ${placed}. Not a schematic file.`;
}

export const handWrittenCellLimit = 8;

/** A layer over the limit is not loaded. This does not parse a file. */
export function layerLimitSentence(cellCount: number, limit = handWrittenCellLimit): string {
  if (cellCount > limit) {
    return `A ${cellCount}-cell layer is over the limit of ${limit}. It was not loaded. Not a schematic file.`;
  }
  return `Hand-written layer has ${cellCount} cells. The limit is ${limit}. This layer is within the limit. Not a schematic file.`;
}

export function turnedLayerSentence(layer: readonly (readonly SchematicCell[])[], turns: number): string {
  const label = Math.abs(turns) === 1 ? "quarter turn" : "quarter turns";
  const shown = quarterTurnedLayer(layer, turns).map((row) => row.join(" ")).join(" / ");
  return `Layer after ${turns} ${label}: ${shown}. Not a schematic file.`;
}

/** World coordinates of the turned hand-written cells. Placement moves them. */
export function turnedCellSentence(
  layer: readonly (readonly SchematicCell[])[],
  turns: number,
  origin: HandPlacement = defaultHandPlacement,
): string {
  const turned = quarterTurnedLayer(layer, turns);
  const cells = turned.flatMap((row, z) => row.map((cell, x) => (
    `${cell} at X ${origin.x + x}, Y ${origin.y}, Z ${origin.z + z}`
  )));
  return `Turned cells. ${cells.join(". ")}. Not a schematic file.`;
}

export type BasementClearance = {
  explicit: number;
  unknown: number;
  definedByChoice: boolean;
};

/**
 * Explicit air is interior clearance. Unknown air stays unknown unless the user counts it.
 * Neither choice flattens the footprint to the lowest cell.
 */
export function basementClearance(cells: readonly SchematicCell[], countUnknown: boolean): BasementClearance {
  let explicit = 0;
  let unknown = 0;
  for (const cell of cells) {
    if (cell === "air") explicit += 1;
    else if (cell === "unknown") {
      if (countUnknown) explicit += 1;
      else unknown += 1;
    }
  }
  return { explicit, unknown, definedByChoice: countUnknown };
}

export function basementSentence(account: BasementClearance): string {
  const choice = account.definedByChoice
    ? "Counted by an explicit choice."
    : "A quarter turn does not change that.";
  return `Explicit clearance ${account.explicit}. Unknown air ${account.unknown}. ${choice} The footprint was not flattened. Not a schematic file.`;
}

/** Air in a bridge or floating gap is not soil that must be filled. Unknown stays unknown. */
export function bridgeGap(layer: readonly SchematicCell[]): { requiredFill: number; unknown: number } {
  let unknown = 0;
  for (const cell of layer) {
    if (cell === "unknown") unknown += 1;
  }
  return { requiredFill: 0, unknown };
}

/** Air in the hand-written gap is not required fill. Unknown stays unknown. */
export function bridgeGapSentence(layer: readonly SchematicCell[] = ["solid", "air", "solid", "unknown"]): string {
  const gap = bridgeGap(layer);
  return `Hand-written gap. Required fill ${gap.requiredFill}. Unknown ${gap.unknown}. Air is not soil. Not a built route.`;
}

export type ConstraintEvidence = "match" | "miss" | "unknown";

/** Unknown and a miss both stay unresolved. Unknown is not a verified match. */
export function unresolvedConstraints(
  items: readonly { id: string; evidence: ConstraintEvidence }[],
): string[] {
  return items.filter((item) => item.evidence !== "match").map((item) => item.id);
}

/** Every requested column must be evaluated. A center column does not cover an edge. */
export function coversFullFootprint(evaluated: readonly boolean[]): boolean {
  return evaluated.length > 0 && evaluated.every(Boolean);
}

function rotateBooleanQuarter(layer: readonly (readonly boolean[])[]): boolean[][] {
  const height = layer.length;
  const width = layer[0]?.length ?? 0;
  const turned = Array.from({ length: width }, () => Array.from({ length: height }, () => false));
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      turned[x][height - 1 - y] = layer[y][x];
    }
  }
  return turned;
}

/**
 * The requested rectangle includes its boundary. A quarter turn still requires every cell.
 * A center cell does not stand in for the edge.
 */
export function orientedFootprintCovered(
  evaluated: readonly (readonly boolean[])[],
  quarterTurns: number,
): boolean {
  if (evaluated.length === 0 || (evaluated[0]?.length ?? 0) === 0) return false;
  const width = evaluated[0].length;
  if (!evaluated.every((row) => row.length === width)) return false;
  let current = evaluated.map((row) => [...row]);
  const turns = ((quarterTurns % 4) + 4) % 4;
  for (let step = 0; step < turns; step += 1) {
    current = rotateBooleanQuarter(current);
  }
  return current.every((row) => row.every(Boolean));
}

export type SurfaceClass = "ground" | "water" | "vegetation" | "structure" | "unknown";

/** Ground is the only class that counts as terrain. The others stay labelled. */
export function groundSeparation(kind: SurfaceClass): { countsAsGround: boolean; label: string } {
  switch (kind) {
    case "ground":
      return { countsAsGround: true, label: "Ground." };
    case "water":
      return { countsAsGround: false, label: "Water. Not ground." };
    case "vegetation":
      return { countsAsGround: false, label: "Vegetation. Not ground." };
    case "structure":
      return { countsAsGround: false, label: "Structure. Not ground." };
    case "unknown":
      return { countsAsGround: false, label: "Unknown. Not counted as ground." };
  }
}

export const surfaceClassFixture: readonly SurfaceClass[] = ["ground", "water", "vegetation", "structure", "unknown"];

/** One column may carry more than one label. Ground is still the only terrain class. */
export const mixedColumn: readonly SurfaceClass[] = ["water", "vegetation"];

export function mixedColumnSentence(classes: readonly SurfaceClass[] = mixedColumn): string {
  const ground = classes.some((kind) => groundSeparation(kind).countsAsGround);
  const groundNote = ground ? "Ground is included." : "Neither is ground.";
  return `One column is ${classes.join(" and ")}. Both stay labelled. ${groundNote} Not a world profile.`;
}

export type SurfaceInterference = { water: number; vegetation: number; structure: number; unknown: number };

/** Water, vegetation, structures, and unknown are counted apart from ground. */
export function surfaceInterference(kinds: readonly SurfaceClass[]): SurfaceInterference {
  const counts: SurfaceInterference = { water: 0, vegetation: 0, structure: 0, unknown: 0 };
  for (const kind of kinds) {
    if (kind === "water") counts.water += 1;
    else if (kind === "vegetation") counts.vegetation += 1;
    else if (kind === "structure") counts.structure += 1;
    else if (kind === "unknown") counts.unknown += 1;
  }
  return counts;
}

export function interferenceSentence(counts: SurfaceInterference, note: string): string {
  return `Water interference ${counts.water}. Tree removal ${counts.vegetation}. Existing structures ${counts.structure}. Unknown ${counts.unknown}. ${note}`;
}

export type CollisionCounts = {
  terrain: number;
  vegetation: number;
  liquid: number;
  structure: number;
  intentionalAir: number;
  unknown: number;
};

export type PlacementCell = {
  block: SchematicCell;
  surface: SurfaceClass;
};

/**
 * A solid cell meets the surface under it. Air is an intentional gap, not a collision.
 * Unknown stays unknown and is not counted as terrain.
 */
export function placementCollision(cells: readonly PlacementCell[]): CollisionCounts {
  const counts: CollisionCounts = {
    terrain: 0,
    vegetation: 0,
    liquid: 0,
    structure: 0,
    intentionalAir: 0,
    unknown: 0,
  };
  for (const cell of cells) {
    if (cell.block === "air") {
      counts.intentionalAir += 1;
      continue;
    }
    if (cell.block === "unknown" || cell.surface === "unknown") {
      counts.unknown += 1;
      continue;
    }
    switch (cell.surface) {
      case "ground":
        counts.terrain += 1;
        break;
      case "vegetation":
        counts.vegetation += 1;
        break;
      case "water":
        counts.liquid += 1;
        break;
      case "structure":
        counts.structure += 1;
        break;
      default:
        break;
    }
  }
  return counts;
}

/** One of each supported meeting. Not a parsed schematic. */
export const collisionFixture: readonly PlacementCell[] = [
  { block: "solid", surface: "ground" },
  { block: "solid", surface: "vegetation" },
  { block: "solid", surface: "water" },
  { block: "solid", surface: "structure" },
  { block: "air", surface: "ground" },
  { block: "solid", surface: "unknown" },
];

export function collisionSentence(counts: CollisionCounts): string {
  return `Terrain ${counts.terrain}. Vegetation ${counts.vegetation}. Liquid ${counts.liquid}. Structure ${counts.structure}. Intentional air ${counts.intentionalAir}. Unknown ${counts.unknown}. Not a schematic file.`;
}
