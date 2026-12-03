import type { Dimension } from "./catalog";

/** Named local metadata. It does not contain a Minecraft world. */
export type LocalProject = {
  id: string;
  name: string;
  seed: string;
  dimension: Dimension;
  origin: "simulated";
  /** Synthetic first-placement override. Absent means the fixture recommendation. */
  placementY?: number;
};

const storageKey = "3dmc.projects.v1";

function dimension(value: unknown): Dimension | null {
  return value === "Overworld" || value === "Nether" || value === "End" ? value : null;
}

function placementY(value: unknown): number | undefined {
  return typeof value === "number" && Number.isInteger(value) ? value : undefined;
}

/** The saved dimension is named when it differs. The project record stays. */
export function projectDimensionNote(saved: Dimension, current: Dimension): string | null {
  if (saved === current) return null;
  return "Saved dimension differs from the current dimension. The project was not changed.";
}

/** Name, seed, dimension, origin, and an optional placement. Terrain is not included. */
export function projectMetadata(project: LocalProject): string {
  const record: { name: string; seed: string; dimension: Dimension; origin: "simulated"; placementY?: number } = {
    name: project.name,
    seed: project.seed,
    dimension: project.dimension,
    origin: project.origin,
  };
  if (project.placementY !== undefined) record.placementY = project.placementY;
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
  if (!/^-?\d+$/.test(input.seed)) return "A project seed is a decimal string.";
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
      if (projectError({ name: project.name, seed: project.seed })) return [];
      const savedPlacement = placementY(project.placementY);
      return [{
        id: project.id,
        name: project.name,
        seed: project.seed,
        dimension: nextDimension,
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
  input: { id: string; name: string; seed: string; dimension: Dimension; placementY?: number | null },
): LocalProject[] {
  const error = projectError(input);
  if (error) throw new Error(error);
  if (input.placementY != null && !Number.isInteger(input.placementY)) {
    throw new Error("A saved placement Y is an integer.");
  }
  const next = [...readProjects(storage), {
    id: input.id,
    name: input.name.trim(),
    seed: input.seed,
    dimension: input.dimension,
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
