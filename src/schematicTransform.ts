import { defaultHandPlacement, preservedHalf, preservedWaterlogged, type HandHalf, type HandPlacement } from "./foundation";
import { withinAnyVerticalWorld, withinHorizontalWorld } from "./worldBounds";

/** A hand-written transform. There is no schematic file behind it. */
export type SchematicTransform = {
  turns: number;
  placement: HandPlacement;
  countUnknownAir: boolean;
  mirrored: boolean;
  half: HandHalf;
  waterlogged: boolean;
};

const storageKey = "3dmc.schematic-transform.v1";

export function defaultSchematicTransform(): SchematicTransform {
  return { turns: 0, placement: { ...defaultHandPlacement }, countUnknownAir: false, mirrored: false, half: "bottom", waterlogged: false };
}

function quarterTurns(value: unknown): number | null {
  return value === 0 || value === 1 || value === 2 || value === 3 ? value : null;
}

function coordinate(value: unknown): number | null {
  return typeof value === "number" && Number.isInteger(value) ? value : null;
}

export type TransformRead = { transform: SchematicTransform; discarded: boolean; outside: boolean };

export const outsidePlacement = "A saved placement outside the world was discarded. The schematic file is still missing.";

/** A missing record is not malformed. Invalid JSON or coordinates are discarded. */
export function readSchematicTransformRecord(storage: Storage): TransformRead {
  const fallback = { transform: defaultSchematicTransform(), discarded: false, outside: false };
  try {
    const raw = storage.getItem(storageKey);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as {
      turns?: unknown;
      countUnknownAir?: unknown;
      mirrored?: unknown;
      half?: unknown;
      waterlogged?: unknown;
      placement?: { x?: unknown; y?: unknown; z?: unknown };
    };
    const turns = quarterTurns(parsed.turns);
    const x = coordinate(parsed.placement?.x);
    const y = coordinate(parsed.placement?.y);
    const z = coordinate(parsed.placement?.z);
    if (turns === null || x === null || y === null || z === null) {
      return { transform: defaultSchematicTransform(), discarded: true, outside: false };
    }
    if (!withinHorizontalWorld(x, z) || !withinAnyVerticalWorld(y)) {
      return { transform: defaultSchematicTransform(), discarded: false, outside: true };
    }
    return {
      transform: {
        turns,
        placement: { x, y, z },
        countUnknownAir: parsed.countUnknownAir === true,
        mirrored: parsed.mirrored === true,
        half: preservedHalf(parsed.half === "top" ? "top" : "bottom"),
        waterlogged: preservedWaterlogged(parsed.waterlogged === true),
      },
      discarded: false,
      outside: false,
    };
  } catch {
    return { transform: defaultSchematicTransform(), discarded: true, outside: false };
  }
}

export function readSchematicTransform(storage: Storage): SchematicTransform {
  return readSchematicTransformRecord(storage).transform;
}

export function writeSchematicTransform(storage: Storage, transform: SchematicTransform): void {
  storage.setItem(storageKey, JSON.stringify(transform));
}

export const missingSchematicFile = "Schematic file missing. The saved transform is not a preview.";

export const discardedTransform = "A malformed transform was discarded. The schematic file is still missing.";
