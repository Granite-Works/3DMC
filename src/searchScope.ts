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
