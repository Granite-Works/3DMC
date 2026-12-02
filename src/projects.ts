import type { Dimension } from "./catalog";

/** Named local metadata. It does not contain a Minecraft world. */
export type LocalProject = {
  id: string;
  name: string;
  seed: string;
  dimension: Dimension;
  origin: "simulated";
};

const storageKey = "3dmc.projects.v1";

function dimension(value: unknown): Dimension | null {
  return value === "Overworld" || value === "Nether" || value === "End" ? value : null;
}

export function projectError(input: { name: string; seed: string }): string | null {
  if (input.name.trim().length === 0) return "Enter a project name.";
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
      return [{
        id: project.id,
        name: project.name,
        seed: project.seed,
        dimension: nextDimension,
        origin: "simulated" as const,
      }];
    });
  } catch {
    return [];
  }
}

export function saveProject(
  storage: Storage,
  input: { id: string; name: string; seed: string; dimension: Dimension },
): LocalProject[] {
  const error = projectError(input);
  if (error) throw new Error(error);
  const next = [...readProjects(storage), {
    id: input.id,
    name: input.name.trim(),
    seed: input.seed,
    dimension: input.dimension,
    origin: "simulated" as const,
  }];
  storage.setItem(storageKey, JSON.stringify(next));
  return next;
}

export function deleteProject(storage: Storage, id: string): LocalProject[] {
  const next = readProjects(storage).filter((project) => project.id !== id);
  storage.setItem(storageKey, JSON.stringify(next));
  return next;
}
