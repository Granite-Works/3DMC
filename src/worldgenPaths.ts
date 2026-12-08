/** Static misode/mcmeta worldgen tables served from public/worldgen. */

export function worldgenManifestUrl(version: string): string {
  return `/worldgen/${version}/manifest.json`;
}

export function worldgenRecordUrl(version: string, relativePath: string): string {
  return `/worldgen/${version}/${relativePath}`;
}

export async function loadWorldgenRecords(
  version: string,
  fetchImpl: typeof fetch = fetch,
): Promise<Record<string, unknown>> {
  if (version !== "1.21.11" && version !== "26.3") throw new Error("The local worldgen data is unavailable.");
  const manifestResponse = await fetchImpl(worldgenManifestUrl(version));
  if (!manifestResponse.ok) throw new Error("The local worldgen data is unavailable.");
  const paths = await manifestResponse.json() as unknown;
  if (!Array.isArray(paths) || paths.some((entry) => typeof entry !== "string" || !entry.endsWith(".json") || entry.includes("..") || entry.startsWith("/"))) {
    throw new Error("The local worldgen data is unavailable.");
  }
  const records: Record<string, unknown> = {};
  let cursor = 0;
  const workers = Array.from({ length: Math.min(16, paths.length) }, async () => {
    while (cursor < paths.length) {
      const relativePath = paths[cursor];
      cursor += 1;
      if (typeof relativePath !== "string") continue;
      const response = await fetchImpl(worldgenRecordUrl(version, relativePath));
      if (!response.ok) throw new Error("The local worldgen data is unavailable.");
      records[relativePath] = await response.json();
    }
  });
  await Promise.all(workers);
  return records;
}
