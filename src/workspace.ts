import type { Dimension } from "./catalog";
import { defaultThemeId, themes, type ThemeId } from "./themes";

/** Guest workspace metadata. No terrain, structure, or account payload. */
export type WorkspaceRecord = {
  themeId: ThemeId;
  seed: string;
  dimension: Dimension;
  viewX: number;
  viewZ: number;
  zoom: number;
};

const storageKey = "3dmc.workspace.v1";

export function emptyWorkspace(): WorkspaceRecord {
  return {
    themeId: defaultThemeId,
    seed: "847291630",
    dimension: "Overworld",
    viewX: 0,
    viewZ: 0,
    zoom: 1,
  };
}

function themeId(value: unknown): ThemeId {
  return themes.some((theme) => theme.id === value) ? (value as ThemeId) : defaultThemeId;
}

function dimension(value: unknown): Dimension {
  return value === "Nether" || value === "End" ? value : "Overworld";
}

function integer(value: unknown): number {
  return typeof value === "number" && Number.isInteger(value) ? value : 0;
}

function zoom(value: unknown): number {
  return value === 2 || value === 4 || value === 8 ? value : 1;
}

export function readWorkspace(storage: Storage): WorkspaceRecord {
  try {
    const raw = storage.getItem(storageKey);
    if (!raw) return emptyWorkspace();
    const parsed = JSON.parse(raw) as Partial<WorkspaceRecord>;
    if (typeof parsed.seed !== "string") return emptyWorkspace();
    return {
      themeId: themeId(parsed.themeId),
      seed: parsed.seed,
      dimension: dimension(parsed.dimension),
      viewX: integer(parsed.viewX),
      viewZ: integer(parsed.viewZ),
      zoom: zoom(parsed.zoom),
    };
  } catch {
    return emptyWorkspace();
  }
}

export function writeWorkspace(storage: Storage, record: WorkspaceRecord): void {
  storage.setItem(storageKey, JSON.stringify(record));
}
