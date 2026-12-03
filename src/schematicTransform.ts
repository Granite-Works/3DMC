import { defaultHandPlacement, type HandPlacement } from "./foundation";

/** A hand-written transform. There is no schematic file behind it. */
export type SchematicTransform = {
  turns: number;
  placement: HandPlacement;
  countUnknownAir: boolean;
  mirrored: boolean;
};

const storageKey = "3dmc.schematic-transform.v1";

export function defaultSchematicTransform(): SchematicTransform {
  return { turns: 0, placement: { ...defaultHandPlacement }, countUnknownAir: false, mirrored: false };
}

function quarterTurns(value: unknown): number | null {
  return value === 0 || value === 1 || value === 2 || value === 3 ? value : null;
}

function coordinate(value: unknown): number | null {
  return typeof value === "number" && Number.isInteger(value) ? value : null;
}

export type TransformRead = { transform: SchematicTransform; discarded: boolean };

/** A missing record is not malformed. Invalid JSON or coordinates are discarded. */
export function readSchematicTransformRecord(storage: Storage): TransformRead {
  const fallback = { transform: defaultSchematicTransform(), discarded: false };
  try {
    const raw = storage.getItem(storageKey);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as {
      turns?: unknown;
      countUnknownAir?: unknown;
      mirrored?: unknown;
      placement?: { x?: unknown; y?: unknown; z?: unknown };
    };
    const turns = quarterTurns(parsed.turns);
    const x = coordinate(parsed.placement?.x);
    const y = coordinate(parsed.placement?.y);
    const z = coordinate(parsed.placement?.z);
    if (turns === null || x === null || y === null || z === null) {
      return { transform: defaultSchematicTransform(), discarded: true };
    }
    return {
      transform: {
        turns,
        placement: { x, y, z },
        countUnknownAir: parsed.countUnknownAir === true,
        mirrored: parsed.mirrored === true,
      },
      discarded: false,
    };
  } catch {
    return { transform: defaultSchematicTransform(), discarded: true };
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
