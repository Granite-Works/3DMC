/** Interface overlay settings. These are not graphics presets or a world layer. */
export type OverlayOpacity = 50 | 75 | 100;

export type LayerSettings = {
  coordinates: boolean;
  markers: boolean;
  opacity: OverlayOpacity;
};

const storageKey = "3dmc.layers.v1";

export function defaultLayers(): LayerSettings {
  return { coordinates: true, markers: true, opacity: 100 };
}

function opacity(value: unknown): OverlayOpacity {
  return value === 50 || value === 75 || value === 100 ? value : 100;
}

export function readLayers(storage: Storage): LayerSettings {
  try {
    const raw = storage.getItem(storageKey);
    if (!raw) return defaultLayers();
    const parsed = JSON.parse(raw) as Partial<LayerSettings>;
    return {
      coordinates: parsed.coordinates !== false,
      markers: parsed.markers !== false,
      opacity: opacity(parsed.opacity),
    };
  } catch {
    return defaultLayers();
  }
}

export function writeLayers(storage: Storage, settings: LayerSettings): void {
  storage.setItem(storageKey, JSON.stringify(settings));
}
