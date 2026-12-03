import type { ConstraintEvidence } from "./foundation";
import type { SearchMode } from "./searchScope";

/** A saved hand-written search. It is not a world search. */
export type PlanningFixture = {
  searchMode: SearchMode;
  evidence: ConstraintEvidence;
  cells: boolean[][];
};

const storageKey = "3dmc.planning-fixture.v1";

export function defaultPlanningCells(): boolean[][] {
  return [
    [true, true, true],
    [true, false, true],
    [true, true, true],
  ];
}

export function defaultPlanningFixture(): PlanningFixture {
  return { searchMode: "fixed", evidence: "unknown", cells: defaultPlanningCells() };
}

function cells(value: unknown): boolean[][] | null {
  if (!Array.isArray(value) || value.length !== 3) return null;
  const rows = value.map((row) => {
    if (!Array.isArray(row) || row.length !== 3 || !row.every((cell) => typeof cell === "boolean")) return null;
    return [...row];
  });
  if (rows.some((row) => row === null)) return null;
  return rows as boolean[][];
}

/** A missing or malformed record leaves the fixture at its written start. */
export function readPlanningFixture(storage: Storage): PlanningFixture {
  const fallback = defaultPlanningFixture();
  try {
    const raw = storage.getItem(storageKey);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as { searchMode?: unknown; evidence?: unknown; cells?: unknown };
    return {
      searchMode: parsed.searchMode === "viewport" ? "viewport" : "fixed",
      evidence: parsed.evidence === "match" ? "match" : "unknown",
      cells: cells(parsed.cells) ?? defaultPlanningCells(),
    };
  } catch {
    return fallback;
  }
}

export function writePlanningFixture(storage: Storage, fixture: PlanningFixture): void {
  storage.setItem(storageKey, JSON.stringify({
    searchMode: fixture.searchMode === "viewport" ? "viewport" : "fixed",
    evidence: fixture.evidence === "match" ? "match" : "unknown",
    cells: cells(fixture.cells) ?? defaultPlanningCells(),
  }));
}
