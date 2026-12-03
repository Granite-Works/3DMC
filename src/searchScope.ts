export type SearchMode = "fixed" | "viewport";

/**
 * Fixed scope ignores cells that become visible later.
 * Viewport mode adds only cells that were not already evaluated.
 */
export function extendSearch(
  evaluated: readonly string[],
  visible: readonly string[],
  mode: SearchMode,
): { evaluated: string[]; added: string[] } {
  if (mode === "fixed") return { evaluated: [...evaluated], added: [] };
  const known = new Set(evaluated);
  const added = visible.filter((cell) => !known.has(cell));
  return { evaluated: [...evaluated, ...added], added };
}

/** Names the checked cells of a defined fixture area. It does not claim a world search. */
export function coverageSentence(evaluated: readonly string[], defined: readonly string[]): string {
  const checked = evaluated.length === 0 ? "none" : evaluated.join(", ");
  const missing = defined.filter((cell) => !evaluated.includes(cell));
  const state = missing.length === 0 ? "The defined area is covered." : "The defined area is incomplete.";
  return `Checked ${checked}. ${state} This is not a world search.`;
}
