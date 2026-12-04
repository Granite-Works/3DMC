import { signedSeed } from "./biomeGrid";
import { withinVerticalWorld } from "./worldBounds";
import type { Dimension } from "./catalog";
import type { WorkspaceEdition, WorkspaceVersion } from "./workspace";

/** Named local metadata. It does not contain a Minecraft world. */
export type LocalProject = {
  id: string;
  name: string;
  seed: string;
  dimension: Dimension;
  edition?: WorkspaceEdition;
  versionLabel?: WorkspaceVersion;
  origin: "simulated";
  /** Synthetic first-placement override. Absent means the fixture recommendation. */
  placementY?: number;
};

const storageKey = "3dmc.projects.v1";

function edition(value: unknown): WorkspaceEdition | undefined {
  return value === "Java" || value === "Bedrock" ? value : undefined;
}

function versionLabel(value: unknown): WorkspaceVersion | undefined {
  return value === "1.21.11" || value === "26.3" ? value : undefined;
}

function dimension(value: unknown): Dimension | null {
  return value === "Overworld" || value === "Nether" || value === "End" ? value : null;
}

function placementY(value: unknown, savedDimension: Dimension): number | undefined {
  if (typeof value !== "number" || !Number.isInteger(value) || !withinVerticalWorld(value, savedDimension)) return undefined;
  return value;
}

/** A linked project saved for another version is named. The saved record stays. */
export function linkedProjectVersionNote(
  record: { linkedProjectId?: string; versionLabel?: string },
  projects: readonly { id: string; versionLabel?: string }[],
  kept: "ends" | "distance" | "marker",
): string | null {
  if (!record.linkedProjectId || !record.versionLabel) return null;
  const project = projects.find((item) => item.id === record.linkedProjectId);
  if (!project?.versionLabel || project.versionLabel === record.versionLabel) return null;
  if (kept === "ends") return "Linked project version differs. The saved ends were not changed.";
  if (kept === "distance") return "Linked project version differs. The saved distance was not recalculated.";
  return "Linked project version differs. The marker was not moved.";
}

/** A linked project saved for another edition is named. The saved record stays. */
export function linkedProjectEditionNote(
  record: { linkedProjectId?: string; edition?: string },
  projects: readonly { id: string; edition?: string }[],
  kept: "ends" | "distance" | "marker",
): string | null {
  if (!record.linkedProjectId || !record.edition) return null;
  const project = projects.find((item) => item.id === record.linkedProjectId);
  if (!project?.edition || project.edition === record.edition) return null;
  if (kept === "ends") return "Linked project edition differs. The saved ends were not changed.";
  if (kept === "distance") return "Linked project edition differs. The saved distance was not recalculated.";
  return "Linked project edition differs. The marker was not moved.";
}

/** A linked project saved for another seed is named. The saved record stays. */
export function linkedProjectSeedNote(
  record: { linkedProjectId?: string; seed?: string },
  projects: readonly { id: string; seed: string }[],
  kept: "ends" | "distance" | "marker",
): string | null {
  if (!record.linkedProjectId || !record.seed) return null;
  const project = projects.find((item) => item.id === record.linkedProjectId);
  if (!project || project.seed === record.seed) return null;
  if (kept === "ends") return "Linked project seed differs. The saved ends were not changed.";
  if (kept === "distance") return "Linked project seed differs. The saved distance was not recalculated.";
  return "Linked project seed differs. The marker was not moved.";
}

/** A linked project in another dimension is named. The saved record stays. */
export function linkedProjectDimensionNote(
  record: { linkedProjectId?: string; dimension?: Dimension },
  projects: readonly { id: string; dimension: Dimension }[],
  kept: "ends" | "distance" | "marker",
): string | null {
  if (!record.linkedProjectId || !record.dimension) return null;
  const project = projects.find((item) => item.id === record.linkedProjectId);
  if (!project || project.dimension === record.dimension) return null;
  if (kept === "ends") return "Linked project dimension differs. The saved ends were not changed.";
  if (kept === "distance") return "Linked project dimension differs. The saved distance was not recalculated.";
  return "Linked project dimension differs. The marker was not moved.";
}

/** Saved projects that were not all saved for the same dimension say so. The projects stay. */
export function projectDimensionDifference(projects: readonly { dimension?: string }[]): string | null {
  if (projects.length < 2) return null;
  if (new Set(projects.map((project) => project.dimension ?? "")).size < 2) return null;
  return "The saved projects were not all saved for the same dimension. The projects were not changed.";
}

/** Saved projects that were not all saved for the same version say so. The projects stay. */
export function projectVersionDifference(projects: readonly { versionLabel?: string }[]): string | null {
  if (projects.length < 2) return null;
  if (new Set(projects.map((project) => project.versionLabel ?? "")).size < 2) return null;
  return "The saved projects were not all saved for the same version. The projects were not changed.";
}

/** Saved projects that are not all linked from a marker say so. The projects stay. */
export function projectMarkerLinkDifference(
  projects: readonly { id: string }[],
  markers: readonly { linkedProjectId?: string }[],
): string | null {
  if (projects.length < 2) return null;
  const keys = projects.map((project) =>
    markers.some((marker) => marker.linkedProjectId === project.id) ? "linked" : "open");
  if (new Set(keys).size < 2) return null;
  return "The saved projects are not all linked from a marker. The projects were not changed.";
}

/** A project that a marker links is named. The project stays. */
export function projectMarkerNote(
  project: { id: string },
  markers: readonly { linkedProjectId?: string }[],
): string | null {
  if (!markers.some((marker) => marker.linkedProjectId === project.id)) return null;
  return "This project is linked from a marker. The project was not changed.";
}

/** A project that no saved marker links is named. The project stays. */
export function projectMissingMarkerNote(
  project: { id: string },
  markers: readonly { linkedProjectId?: string }[],
): string | null {
  if (markers.length < 1) return null;
  if (markers.some((marker) => marker.linkedProjectId === project.id)) return null;
  return "This project is not linked from a saved marker. The project was not changed.";
}

/** Saved projects that are not all linked from the measurement say so. The projects stay. */
export function projectMeasureLinkDifference(
  projects: readonly { id: string }[],
  measure: { linkedProjectId?: string } | null,
): string | null {
  if (projects.length < 2 || !measure?.linkedProjectId) return null;
  const keys = projects.map((project) => project.id === measure.linkedProjectId ? "linked" : "open");
  if (new Set(keys).size < 2) return null;
  return "The saved projects are not all linked from the measurement. The projects were not changed.";
}

/** A project that is the measurement project is named. The project stays. */
export function projectMeasureNote(
  project: { id: string },
  measure: { linkedProjectId?: string } | null,
): string | null {
  if (!measure?.linkedProjectId || project.id !== measure.linkedProjectId) return null;
  return "This project is the measurement project. The project was not changed.";
}

/** A project that is not the measurement project is named. The project stays. */
export function projectMissingMeasureNote(
  project: { id: string },
  measure: { linkedProjectId?: string } | null,
): string | null {
  if (!measure?.linkedProjectId || project.id === measure.linkedProjectId) return null;
  return "This project is not the measurement project. The project was not changed.";
}

/** Saved projects that are not all linked from a route say so. The projects stay. */
export function projectRouteLinkDifference(
  projects: readonly { id: string }[],
  routes: readonly { linkedProjectId?: string }[],
): string | null {
  if (projects.length < 2) return null;
  const keys = projects.map((project) =>
    routes.some((route) => route.linkedProjectId === project.id) ? "linked" : "open");
  if (new Set(keys).size < 2) return null;
  return "The saved projects are not all linked from a route. The projects were not changed.";
}

/** A project that a route links is named. The project stays. */
export function projectRouteNote(
  project: { id: string },
  routes: readonly { linkedProjectId?: string }[],
): string | null {
  if (!routes.some((route) => route.linkedProjectId === project.id)) return null;
  return "This project is linked from a route. The project was not changed.";
}

/** A project that no saved route links is named. The project stays. */
export function projectMissingRouteNote(
  project: { id: string },
  routes: readonly { linkedProjectId?: string }[],
): string | null {
  if (routes.length < 1) return null;
  if (routes.some((route) => route.linkedProjectId === project.id)) return null;
  return "This project is not linked from a saved route. The project was not changed.";
}

/** Saved projects that were not all saved with the same placement say so. A missing placement is not a difference. */
export function projectPlacementDifference(
  projects: readonly { placementY?: number | null }[],
): string | null {
  const keys = projects
    .filter((project) => project.placementY != null)
    .map((project) => String(project.placementY));
  if (keys.length < 2) return null;
  if (new Set(keys).size < 2) return null;
  return "The saved projects were not all saved with the same placement. The projects were not changed.";
}

/** A saved project with no placement says so when another saved project has one. The project stays. */
export function missingProjectPlacementNote(
  project: { placementY?: number | null },
  projects: readonly { placementY?: number | null }[],
): string | null {
  if (project.placementY != null) return null;
  if (!projects.some((item) => item.placementY != null)) return null;
  return "No placement is saved. The project was not changed.";
}

/** A saved project with no placement says so when an elevation is applied. The projects stay. */
export function projectMissingWorkspacePlacementNote(
  projects: readonly { placementY?: number | null }[],
  appliedPlacement: number | null,
): string | null {
  if (appliedPlacement == null || projects.length < 1) return null;
  if (!projects.some((project) => project.placementY == null)) return null;
  return "A saved project has no placement. The projects were not changed.";
}

/** A saved project with no version says so when another saved project has one. The project stays. */
export function missingProjectVersionNote(
  project: { versionLabel?: string },
  projects: readonly { versionLabel?: string }[],
): string | null {
  if (project.versionLabel) return null;
  if (!projects.some((item) => item.versionLabel)) return null;
  return "No version is saved. The project was not changed.";
}

/** A saved project with no version says so when the workspace has a version. The projects stay. */
export function projectMissingWorkspaceVersionNote(
  projects: readonly { versionLabel?: string }[],
  currentVersion: string | null,
): string | null {
  if (!currentVersion || projects.length < 1) return null;
  if (!projects.some((project) => !project.versionLabel)) return null;
  return "A saved project has no version. The projects were not changed.";
}

/** A saved project with no edition says so when another saved project has one. The project stays. */
export function missingProjectEditionNote(
  project: { edition?: string },
  projects: readonly { edition?: string }[],
): string | null {
  if (project.edition) return null;
  if (!projects.some((item) => item.edition)) return null;
  return "No edition is saved. The project was not changed.";
}

/** A saved project with no edition says so when the workspace has an edition. The projects stay. */
export function projectMissingWorkspaceEditionNote(
  projects: readonly { edition?: string }[],
  currentEdition: string | null,
): string | null {
  if (!currentEdition || projects.length < 1) return null;
  if (!projects.some((project) => !project.edition)) return null;
  return "A saved project has no edition. The projects were not changed.";
}

/** Saved projects that were not all saved for the same edition say so. The projects stay. */
export function projectEditionDifference(projects: readonly { edition?: string }[]): string | null {
  if (projects.length < 2) return null;
  if (new Set(projects.map((project) => project.edition ?? "")).size < 2) return null;
  return "The saved projects were not all saved for the same edition. The projects were not changed.";
}

/** Saved projects that were not all saved for the same seed say so. The projects stay. */
export function projectSeedDifference(projects: readonly { seed?: string }[]): string | null {
  if (projects.length < 2) return null;
  if (new Set(projects.map((project) => project.seed ?? "")).size < 2) return null;
  return "The saved projects were not all saved for the same seed. The projects were not changed.";
}

/** The saved dimension is named when it differs. The project record stays. */
export function projectDimensionNote(saved: Dimension, current: Dimension): string | null {
  if (saved === current) return null;
  return "Saved dimension differs from the current dimension. The project was not changed.";
}

/** The saved edition is named when it differs. A missing edition is not a difference. */
export function projectEditionNote(saved: WorkspaceEdition | undefined, current: WorkspaceEdition): string | null {
  if (!saved || saved === current) return null;
  return "Saved edition differs from the current edition. The project was not changed.";
}

/** The saved version is named when it differs. A missing version is not a difference. */
export function projectVersionNote(saved: WorkspaceVersion | undefined, current: WorkspaceVersion): string | null {
  if (!saved || saved === current) return null;
  return "Saved version differs from the current version. The project was not changed.";
}

/** Name, seed, dimension, origin, edition, version, and an optional placement. Terrain is not included. */
export function projectMetadata(project: LocalProject): string {
  const record: {
    name: string;
    seed: string;
    dimension: Dimension;
    origin: "simulated";
    placementY?: number;
    edition?: WorkspaceEdition;
    versionLabel?: WorkspaceVersion;
  } = {
    name: project.name,
    seed: project.seed,
    dimension: project.dimension,
    origin: project.origin,
  };
  if (project.placementY !== undefined) record.placementY = project.placementY;
  if (project.edition) record.edition = project.edition;
  if (project.versionLabel) record.versionLabel = project.versionLabel;
  return JSON.stringify(record);
}

export const maximumStoredNameLength = 80;

/** A longer stored name is refused. The previous record stays. */
export function storedNameError(name: string): string | null {
  if (name.trim().length > maximumStoredNameLength) return "A name can be at most 80 characters.";
  return null;
}

export function projectError(input: { name: string; seed: string }): string | null {
  if (input.name.trim().length === 0) return "Enter a project name.";
  const nameError = storedNameError(input.name);
  if (nameError) return nameError;
  if (!signedSeed(input.seed.trim())) return "A project seed is a decimal string.";
  return null;
}

export function readProjects(storage: Storage): LocalProject[] {
  try {
    const raw = storage.getItem(storageKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.flatMap((item) => {
      if (!item || typeof item !== "object") return [];
      const project = item as Partial<LocalProject>;
      const nextDimension = dimension(project.dimension);
      if (typeof project.id !== "string" || typeof project.name !== "string" || typeof project.seed !== "string") return [];
      if (project.origin !== "simulated" || !nextDimension) return [];
      const seed = signedSeed(project.seed);
      if (!seed || projectError({ name: project.name, seed })) return [];
      const savedPlacement = placementY(project.placementY, nextDimension);
      const savedEdition = edition(project.edition);
      const savedVersion = versionLabel(project.versionLabel);
      return [{
        id: project.id,
        name: project.name,
        seed,
        dimension: nextDimension,
        ...(savedEdition ? { edition: savedEdition } : {}),
        ...(savedVersion ? { versionLabel: savedVersion } : {}),
        origin: "simulated" as const,
        ...(savedPlacement === undefined ? {} : { placementY: savedPlacement }),
      }];
    });
  } catch {
    return [];
  }
}

export function saveProject(
  storage: Storage,
  input: {
    id: string;
    name: string;
    seed: string;
    dimension: Dimension;
    edition?: WorkspaceEdition;
    versionLabel?: WorkspaceVersion;
    placementY?: number | null;
  },
): LocalProject[] {
  const error = projectError(input);
  if (error) throw new Error(error);
  if (input.placementY != null && (!Number.isInteger(input.placementY) || !withinVerticalWorld(input.placementY, input.dimension))) {
    throw new Error("A saved placement Y is an integer inside the vertical world.");
  }
  const next = [...readProjects(storage), {
    id: input.id,
    name: input.name.trim(),
    seed: signedSeed(input.seed.trim()) ?? input.seed,
    dimension: input.dimension,
    ...(input.edition ? { edition: input.edition } : {}),
    ...(input.versionLabel ? { versionLabel: input.versionLabel } : {}),
    origin: "simulated" as const,
    ...(input.placementY == null ? {} : { placementY: input.placementY }),
  }];
  storage.setItem(storageKey, JSON.stringify(next));
  return next;
}

export function deleteProject(storage: Storage, id: string): LocalProject[] {
  const next = readProjects(storage).filter((project) => project.id !== id);
  storage.setItem(storageKey, JSON.stringify(next));
  return next;
}

/** Replaces one project's placement. The name, seed, and dimension stay. An unknown id is unchanged. */
export function replaceProjectPlacement(storage: Storage, id: string, placementY: number | null): LocalProject[] {
  const current = readProjects(storage);
  const existing = current.find((project) => project.id === id);
  if (!existing) return current;
  if (placementY != null && (!Number.isInteger(placementY) || !withinVerticalWorld(placementY, existing.dimension))) {
    throw new Error("A saved placement Y is an integer inside the vertical world.");
  }
  const next = current.map((project) => {
    if (project.id !== id) return project;
    const rest = { ...project };
    delete rest.placementY;
    return placementY == null ? rest : { ...rest, placementY };
  });
  storage.setItem(storageKey, JSON.stringify(next));
  return next;
}

/** Changes one project name. The seed, dimension, and placement stay. An unknown id is unchanged. */
export function renameProject(storage: Storage, id: string, name: string): LocalProject[] {
  const current = readProjects(storage);
  const existing = current.find((project) => project.id === id);
  if (!existing) return current;
  const error = projectError({ name, seed: existing.seed });
  if (error) throw new Error(error);
  const next = current.map((project) => (project.id === id ? { ...project, name: name.trim() } : project));
  storage.setItem(storageKey, JSON.stringify(next));
  return next;
}
