import { signedSeed } from "./biomeGrid";
import { ZOOM_STEP_COUNT } from "./experimentalTerrain";
import type { Dimension } from "./catalog";
import { defaultThemeId, themes, type ThemeId } from "./themes";
import { clampHorizontal } from "./worldBounds";

export type WorkspaceEdition = "Java" | "Bedrock";
export type WorkspaceVersion = "1.21.11" | "26.3";

/** Guest workspace metadata. No terrain, structure, or account payload. */
export type WorkspaceRecord = {
  themeId: ThemeId;
  seed: string;
  edition: WorkspaceEdition;
  versionLabel: WorkspaceVersion;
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
    edition: "Java",
    versionLabel: "26.3",
    dimension: "Overworld",
    viewX: 0,
    viewZ: 0,
    zoom: 1,
  };
}

function themeId(value: unknown): ThemeId {
  return themes.some((theme) => theme.id === value) ? (value as ThemeId) : defaultThemeId;
}

function edition(value: unknown): WorkspaceEdition {
  return value === "Bedrock" ? "Bedrock" : "Java";
}

function versionLabel(value: unknown): WorkspaceVersion {
  return value === "1.21.11" ? "1.21.11" : "26.3";
}

function dimension(value: unknown): Dimension {
  return value === "Nether" || value === "End" ? value : "Overworld";
}

function integer(value: unknown): number {
  return typeof value === "number" && Number.isInteger(value) ? value : 0;
}

function zoom(value: unknown): number {
  if (typeof value !== "number" || !Number.isInteger(value) || value < 1) return 1;
  return value > ZOOM_STEP_COUNT ? ZOOM_STEP_COUNT : value;
}

export function readWorkspace(storage: Storage): WorkspaceRecord {
  try {
    const raw = storage.getItem(storageKey);
    if (!raw) return emptyWorkspace();
    const parsed = JSON.parse(raw) as Partial<WorkspaceRecord>;
    if (typeof parsed.seed !== "string") return emptyWorkspace();
    return {
      themeId: themeId(parsed.themeId),
      seed: signedSeed(parsed.seed) ?? emptyWorkspace().seed,
      edition: edition(parsed.edition),
      versionLabel: versionLabel(parsed.versionLabel),
      dimension: dimension(parsed.dimension),
      viewX: clampHorizontal(integer(parsed.viewX)),
      viewZ: clampHorizontal(integer(parsed.viewZ)),
      zoom: zoom(parsed.zoom),
    };
  } catch {
    return emptyWorkspace();
  }
}

/** The current view only. It has no terrain. */
export function viewMetadata(view: { x: number; z: number; seed: string; dimension: Dimension }): string {
  return JSON.stringify({
    x: view.x,
    z: view.z,
    ...(view.seed ? { seed: view.seed } : {}),
    dimension: view.dimension,
    origin: "simulated",
  });
}

export function writeWorkspace(storage: Storage, record: WorkspaceRecord): void {
  storage.setItem(storageKey, JSON.stringify(record));
}
