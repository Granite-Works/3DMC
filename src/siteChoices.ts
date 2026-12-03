import { acceptedAvoid } from "./sites";

/** The site list controls a person set. They are not a world search. */
export type SiteChoices = {
  limit: number | null;
  avoided: string[];
  preferredId: string | null;
  requireClassifiedSlope: boolean;
};

const storageKey = "3dmc.site-choices.v1";

export function defaultSiteChoices(): SiteChoices {
  return { limit: null, avoided: [], preferredId: null, requireClassifiedSlope: false };
}

function preferred(value: unknown): string | null {
  return value === "ground-66" || value === "ground-64" ? value : null;
}

function limit(value: unknown): number | null {
  return typeof value === "number" && Number.isInteger(value) && value >= 0 ? value : null;
}

/** A missing or malformed record leaves the fixture list unchanged. */
export function readSiteChoices(storage: Storage): SiteChoices {
  try {
    const raw = storage.getItem(storageKey);
    if (!raw) return defaultSiteChoices();
    const parsed = JSON.parse(raw) as {
      limit?: unknown;
      avoided?: unknown;
      preferredId?: unknown;
      requireClassifiedSlope?: unknown;
    };
    const avoided = Array.isArray(parsed.avoided)
      ? acceptedAvoid(parsed.avoided.filter((id): id is string => typeof id === "string"))
      : [];
    return {
      limit: limit(parsed.limit),
      avoided,
      preferredId: preferred(parsed.preferredId),
      requireClassifiedSlope: parsed.requireClassifiedSlope === true,
    };
  } catch {
    return defaultSiteChoices();
  }
}

export function writeSiteChoices(storage: Storage, choices: SiteChoices): void {
  storage.setItem(storageKey, JSON.stringify({
    limit: limit(choices.limit),
    avoided: acceptedAvoid(choices.avoided),
    preferredId: preferred(choices.preferredId),
    requireClassifiedSlope: choices.requireClassifiedSlope === true,
  }));
}
