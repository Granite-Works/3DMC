/** Which side panels are collapsed. It is not a graphics setting. */
export type PanelLayout = {
  toolsClosed: boolean;
  searchClosed: boolean;
};

const storageKey = "3dmc.panels.v1";

export function defaultPanelLayout(): PanelLayout {
  return { toolsClosed: false, searchClosed: false };
}

/** A missing or malformed record leaves both panels open. */
export function readPanelLayout(storage: Storage): PanelLayout {
  try {
    const raw = storage.getItem(storageKey);
    if (!raw) return defaultPanelLayout();
    const parsed = JSON.parse(raw) as { toolsClosed?: unknown; searchClosed?: unknown };
    return {
      toolsClosed: parsed.toolsClosed === true,
      searchClosed: parsed.searchClosed === true,
    };
  } catch {
    return defaultPanelLayout();
  }
}

export function writePanelLayout(storage: Storage, layout: PanelLayout): void {
  storage.setItem(storageKey, JSON.stringify({
    toolsClosed: layout.toolsClosed === true,
    searchClosed: layout.searchClosed === true,
  }));
}
