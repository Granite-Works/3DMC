/** The open planning tool. It is not a world. */
const storageKey = "3dmc.tool.v1";

const toolIds = ["explore", "markers", "measure", "build", "foundation", "infrastructure", "terraforming", "layers"] as const;

export type ToolId = (typeof toolIds)[number];

function toolId(value: unknown): ToolId {
  return toolIds.includes(value as ToolId) ? (value as ToolId) : "explore";
}

/** A missing or malformed record opens Explore. */
export function readSelectedTool(storage: Storage): ToolId {
  try {
    const raw = storage.getItem(storageKey);
    if (!raw) return "explore";
    const parsed = JSON.parse(raw) as { tool?: unknown };
    return toolId(parsed.tool);
  } catch {
    return "explore";
  }
}

export function writeSelectedTool(storage: Storage, tool: string): void {
  storage.setItem(storageKey, JSON.stringify({ tool: toolId(tool) }));
}
