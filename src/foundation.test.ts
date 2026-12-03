import { describe, expect, it } from "vitest";
import {
  accountSchematic,
  bridgeGap,
  bridgeGapSentence,
  coversFullFootprint,
  orientedFootprintCovered,
  firstPlacementY,
  mirrorHorizontal,
  recommendGroundY,
  rotateQuarterTurn,
  specificationFootprint,
  specificationFootprintSize,
  footprintSentence,
  layerLimitSentence,
  terrainSpan,
  supportingGroundY,
  terrainCutFill,
  terrainCutFillForPlacement,
  withinCutFillLimit,
  unresolvedConstraints,
  groundSeparation,
  mixedColumnSentence,
  surfaceClassFixture,
  surfaceInterference,
  interferenceSentence,
  collisionFixture,
  collisionSentence,
  placementCollision,
  basementClearance,
  basementSentence,
  facingSentence,
  hingeSentence,
  halfSentence,
  waterloggedSentence,
  quarterTurnedLayer,
  turnedFacing,
  turnedCellSentence,
  turnedLayerSentence,
  defaultHandPlacement,
  handWrittenRegions,
  placeRegions,
  placementSentence,
  regionOffsetSentence,
  regionPositionSentence,
  suggestedPlacement,
  suggestionSentence,
  virtualEarthworkSentence,
} from "./foundation";

describe("foundation elevation", () => {
  const footprint = specificationFootprint();

  it("counts a solid meeting separately from air and unknown", () => {
    expect(placementCollision(collisionFixture)).toEqual({
      terrain: 1,
      vegetation: 1,
      liquid: 1,
      structure: 1,
      intentionalAir: 1,
      unknown: 1,
    });
    expect(placementCollision([{ block: "unknown", surface: "ground" }])).toEqual({
      terrain: 0,
      vegetation: 0,
      liquid: 0,
      structure: 0,
      intentionalAir: 0,
      unknown: 1,
    });
    expect(collisionSentence(placementCollision(collisionFixture))).toBe(
      "Terrain 1. Vegetation 1. Liquid 1. Structure 1. Intentional air 1. Unknown 1. Not a schematic file.",
    );
  });

  it("counts water, vegetation, and structures apart from ground", () => {
    expect(surfaceInterference(surfaceClassFixture)).toEqual({ water: 1, vegetation: 1, structure: 1, unknown: 1 });
    expect(surfaceInterference(Array.from({ length: 50 }, () => "ground" as const))).toEqual({ water: 0, vegetation: 0, structure: 0, unknown: 0 });
    expect(interferenceSentence({ water: 0, vegetation: 0, structure: 0, unknown: 0 }, "The fifty columns are ground.")).toBe(
      "Water interference 0. Tree removal 0. Existing structures 0. Unknown 0. The fifty columns are ground.",
    );
    expect(interferenceSentence(surfaceInterference(surfaceClassFixture), "That labelled sample is not the footprint.")).toBe(
      "Water interference 1. Tree removal 1. Existing structures 1. Unknown 1. That labelled sample is not the footprint.",
    );
  });

  it("reports the fixture span without assigning a terrain class", () => {
    expect(terrainSpan(footprint)).toEqual({ minimum: 64, maximum: 68, variation: 4 });
    expect(terrainSpan([])).toEqual({ minimum: 0, maximum: 0, variation: 0 });
  });

  it("uses the specification footprint of fifty columns", () => {
    expect(footprint).toHaveLength(50);
    expect(footprint.slice(0, 10).every((height) => height === 64)).toBe(true);
    expect(footprint.slice(40).every((height) => height === 68)).toBe(true);
    expect(specificationFootprintSize).toEqual({ width: 10, depth: 5 });
    expect(specificationFootprintSize.width * specificationFootprintSize.depth).toBe(footprint.length);
    expect(footprintSentence(specificationFootprintSize)).toBe(
      "Footprint width 10, depth 5. 50 columns. Slope is not classified.",
    );
  });

  it("matches the specified cut and fill for supporting ground", () => {
    expect(terrainCutFill(footprint, 64)).toEqual({ cut: 100, fill: 0 });
    expect(terrainCutFill(footprint, 65)).toEqual({ cut: 60, fill: 10 });
    expect(terrainCutFill(footprint, 66)).toEqual({ cut: 30, fill: 30 });
    expect(terrainCutFill(footprint, 67)).toEqual({ cut: 10, fill: 60 });
    expect(terrainCutFill(footprint, 68)).toEqual({ cut: 0, fill: 100 });
  });

  it("recommends the unique minimum cut plus fill and records a tie", () => {
    expect(recommendGroundY(footprint)).toEqual({ groundY: 66, tie: false });
    expect(recommendGroundY([0, 2])).toEqual({ groundY: 0, tie: true });
  });

  it("rejects a recommendation whose cut plus fill exceeds a set limit", () => {
    expect(withinCutFillLimit({ cut: 30, fill: 30 }, null)).toBe(true);
    expect(withinCutFillLimit({ cut: 30, fill: 30 }, 60)).toBe(true);
    expect(withinCutFillLimit({ cut: 30, fill: 30 }, 59)).toBe(false);
  });

  it("shows the first placement block and converts it back to ground", () => {
    expect(firstPlacementY(66)).toBe(67);
    expect(supportingGroundY(67)).toBe(66);
    expect(terrainCutFillForPlacement(footprint, 67)).toEqual(terrainCutFill(footprint, 66));
  });

  it("does not turn air or unknown cells into excavation", () => {
    const account = accountSchematic([
      ["air", "unknown"],
      ["solid", "air"],
      ["air", "solid"],
    ]);
    expect(account.lowestOccupiedLayer).toBe(1);
    expect(account.occupied).toBe(2);
    expect(account.airIgnored).toBe(3);
    expect(account.unknown).toBe(1);
  });

  it("rotates and mirrors a layer without dropping cells", () => {
    const layer = [
      ["solid", "air"],
      ["unknown", "air"],
    ] as const;
    expect(rotateQuarterTurn(layer)).toEqual([
      ["unknown", "solid"],
      ["air", "air"],
    ]);
    expect(quarterTurnedLayer(layer, 0)).toEqual([
      ["solid", "air"],
      ["unknown", "air"],
    ]);
    expect(quarterTurnedLayer(layer, 1)).toEqual(rotateQuarterTurn(layer));
    expect(turnedLayerSentence(layer, 0)).toBe(
      "Layer after 0 quarter turns: solid air / unknown air. Not a schematic file.",
    );
    expect(turnedLayerSentence(layer, 1)).toBe(
      "Layer after 1 quarter turn: unknown solid / air air. Not a schematic file.",
    );
    expect(turnedCellSentence(layer, 0)).toBe(
      "Turned cells. solid at X 0, Y 0, Z 0. air at X 1, Y 0, Z 0. unknown at X 0, Y 0, Z 1. air at X 1, Y 0, Z 1. Not a schematic file.",
    );
    expect(turnedCellSentence(mirrorHorizontal(layer), 0)).toBe(
      "Turned cells. air at X 0, Y 0, Z 0. solid at X 1, Y 0, Z 0. air at X 0, Y 0, Z 1. unknown at X 1, Y 0, Z 1. Not a schematic file.",
    );
    expect(turnedCellSentence(layer, 1, { x: 16, y: 5, z: -1 })).toBe(
      "Turned cells. unknown at X 16, Y 5, Z -1. solid at X 17, Y 5, Z -1. air at X 16, Y 5, Z 0. air at X 17, Y 5, Z 0. Not a schematic file.",
    );
    expect(turnedCellSentence(layer, 2)).toBe(
      "Turned cells. air at X 0, Y 0, Z 0. unknown at X 1, Y 0, Z 0. air at X 0, Y 0, Z 1. solid at X 1, Y 0, Z 1. Not a schematic file.",
    );
    expect(turnedCellSentence(layer, 3)).toBe(
      "Turned cells. air at X 0, Y 0, Z 0. air at X 1, Y 0, Z 0. solid at X 0, Y 0, Z 1. unknown at X 1, Y 0, Z 1. Not a schematic file.",
    );
    expect(turnedFacing(2, false)).toBe("west");
    expect(turnedFacing(3, false)).toBe("north");
    expect(placementSentence(defaultHandPlacement)).toBe(
      "Hand-written placement X 0, Y 0, Z 0. Chunk 0, 0. Not a generated chunk. Not a schematic file.",
    );
    expect(placementSentence({ x: 16, y: 5, z: -1 })).toBe(
      "Hand-written placement X 16, Y 5, Z -1. Chunk 1, -1. Not a generated chunk. Not a schematic file.",
    );
    expect(mirrorHorizontal(layer)).toEqual([
      ["air", "solid"],
      ["air", "unknown"],
    ]);
  });

  it("keeps a four-cell layer and refuses a nine-cell layer", () => {
    expect(layerLimitSentence(4)).toBe(
      "Hand-written layer has 4 cells. The limit is 8. This layer is within the limit. Not a schematic file.",
    );
    expect(layerLimitSentence(9)).toBe(
      "A 9-cell layer is over the limit of 8. It was not loaded. Not a schematic file.",
    );
  });

  it("uses the lowest solid layer rather than the empty bottom of the box", () => {
    const account = accountSchematic([["air", "air"], ["air", "solid"]]);
    expect(account.lowestOccupiedLayer).toBe(1);
  });

  it("turns a hand-written facing and flips east and west", () => {
    expect(turnedFacing(0, false)).toBe("east");
    expect(turnedFacing(1, false)).toBe("south");
    expect(turnedFacing(0, true)).toBe("west");
    expect(turnedFacing(1, true)).toBe("north");
    expect(halfSentence("bottom")).toBe(
      "Hand-written half: bottom. A mirror and a quarter turn do not change it. Not a block state from a file.",
    );
    expect(halfSentence("top")).toBe(
      "Hand-written half: top. A mirror and a quarter turn do not change it. Not a block state from a file.",
    );
    expect(waterloggedSentence(false)).toBe(
      "Hand-written waterlogged: false. A mirror and a quarter turn do not change it. Not a block state from a file.",
    );
    expect(waterloggedSentence(true)).toBe(
      "Hand-written waterlogged: true. A mirror and a quarter turn do not change it. Not a block state from a file.",
    );
    expect(facingSentence(1, true)).toBe("Hand-written facing: north. Not a block state from a file.");
    expect(hingeSentence(0, false)).toBe(
      "Hand-written hinge: left. A quarter turn does not change it. Not a block state from a file.",
    );
    expect(hingeSentence(1, false)).toBe(hingeSentence(0, false));
    expect(hingeSentence(1, true)).toBe(
      "Hand-written hinge: right. A quarter turn does not change it. Not a block state from a file.",
    );
  });

  it("keeps a negative region offset when the placement moves", () => {
    const offset = "Region wing is X -16, Y 0, Z 32 from region main. Placement does not change that offset. Not a schematic file.";
    expect(regionOffsetSentence()).toBe(offset);
    expect(regionOffsetSentence(placeRegions({ x: 16, y: 5, z: -1 }))).toBe(offset);
    expect(regionPositionSentence(defaultHandPlacement)).toBe(
      "Hand-written regions. Region main at X 0, Y 0, Z 0. Region wing at X -16, Y 0, Z 32. Not a schematic file.",
    );
    expect(regionPositionSentence({ x: 16, y: 5, z: -1 })).toBe(
      "Hand-written regions. Region main at X 16, Y 5, Z -1. Region wing at X 0, Y 5, Z 31. Not a schematic file.",
    );
    expect(handWrittenRegions[1]?.x).toBe(-16);
    expect(regionOffsetSentence([])).toBe("Region offset is unknown. Not a schematic file.");
  });

  it("suggests the fixture placement and lets another placement override it", () => {
    expect(suggestedPlacement()).toEqual({ x: 0, y: 67, z: 0 });
    expect(suggestionSentence(defaultHandPlacement)).toBe(
      "Suggested placement X 0, Y 67, Z 0. The current placement overrides that suggestion. Not a schematic file.",
    );
    expect(suggestionSentence(suggestedPlacement())).toBe(
      "Suggested placement X 0, Y 67, Z 0. The current placement matches that suggestion. Not a schematic file.",
    );
  });

  it("shows the original fixture and a reversible virtual change", () => {
    expect(virtualEarthworkSentence(false)).toBe(
      "Original fixture. Ground from 64 to 68. The map was not changed.",
    );
    expect(virtualEarthworkSentence(true)).toBe(
      "Virtual change at ground Y 66. Cut 30. Fill 30. The map was not changed.",
    );
  });

  it("counts explicit basement air and leaves unknown air unknown", () => {
    const layer = [
      ["solid", "air"],
      ["unknown", "air"],
    ] as const;
    const cells = layer.flat();
    expect(basementClearance(cells, false)).toEqual({ explicit: 2, unknown: 1, definedByChoice: false });
    expect(basementClearance(rotateQuarterTurn(layer).flat(), false)).toEqual(basementClearance(cells, false));
    expect(basementClearance(mirrorHorizontal(layer).flat(), false)).toEqual(basementClearance(cells, false));
    expect(basementClearance(cells, true)).toEqual({ explicit: 3, unknown: 0, definedByChoice: true });
    expect(basementSentence(basementClearance(cells, false))).toBe(
      "Explicit clearance 2. Unknown air 1. A quarter turn does not change that. The footprint was not flattened. Not a schematic file.",
    );
  });

  it("does not fill the air gap in a bridge", () => {
    expect(bridgeGap(["solid", "air", "solid", "unknown"])).toEqual({ requiredFill: 0, unknown: 1 });
    expect(bridgeGapSentence()).toBe("Hand-written gap. Required fill 0. Unknown 1. Air is not soil. Not a built route.");
  });

  it("keeps an unknown constraint unresolved and requires every footprint column", () => {
    expect(unresolvedConstraints([
      { id: "biome", evidence: "match" },
      { id: "clearance", evidence: "unknown" },
      { id: "water", evidence: "miss" },
    ])).toEqual(["clearance", "water"]);
    expect(coversFullFootprint([true, true, true])).toBe(true);
    expect(coversFullFootprint([true, false, true])).toBe(false);
  });

  it("requires the full footprint boundary after a quarter turn", () => {
    const full = [
      [true, true, true],
      [true, true, true],
    ];
    const centerOnly = [
      [false, false, false],
      [false, true, false],
      [false, false, false],
    ];
    expect(orientedFootprintCovered(full, 0)).toBe(true);
    expect(orientedFootprintCovered(full, 1)).toBe(true);
    expect(orientedFootprintCovered(centerOnly, 0)).toBe(false);
    expect(orientedFootprintCovered(centerOnly, 1)).toBe(false);
    expect(orientedFootprintCovered([[true, false], [true, true]], 3)).toBe(false);
  });

  it("counts only ground as ground", () => {
    expect(surfaceClassFixture.map((kind) => groundSeparation(kind).label)).toEqual([
      "Ground.",
      "Water. Not ground.",
      "Vegetation. Not ground.",
      "Structure. Not ground.",
      "Unknown. Not counted as ground.",
    ]);
    expect(surfaceClassFixture.filter((kind) => groundSeparation(kind).countsAsGround)).toEqual(["ground"]);
    expect(mixedColumnSentence()).toBe(
      "One column is water and vegetation. Both stay labelled. Neither is ground. Not a world profile.",
    );
  });
});
