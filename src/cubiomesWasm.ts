/** Browser Cubiomes sample. Falls back to the local adapter when the wasm build is absent. */

export type CubiomesModule = {
  ccall: (name: string, returnType: string, argTypes: string[], args: unknown[]) => string | null;
};

let probe: Promise<CubiomesModule | null> | null = null;

export function resetCubiomesModuleForTests(): void {
  probe = null;
}

export function useCubiomesModuleForTests(module: CubiomesModule | null): void {
  probe = Promise.resolve(module);
}

export function loadCubiomesModule(): Promise<CubiomesModule | null> {
  probe ??= detectCubiomes();
  return probe;
}

async function detectCubiomes(): Promise<CubiomesModule | null> {
  try {
    const response = await fetch("/wasm/cubiomes.wasm", { method: "HEAD" });
    if (!response.ok) return null;
    const loadGlue = new Function("return import('/wasm/cubiomes.js')") as () => Promise<{ default?: () => Promise<CubiomesModule> }>;
    const imported = await loadGlue();
    if (typeof imported.default !== "function") return null;
    return await imported.default();
  } catch {
    return null;
  }
}

export async function sampleCubiomesText(query: string, module?: CubiomesModule | null): Promise<string | null> {
  const resolved = module === undefined ? await loadCubiomesModule() : module;
  if (!resolved) return null;
  const params = new URLSearchParams(query.includes("?") ? query.slice(query.indexOf("?") + 1) : query);
  const { biomeGridArguments } = await import("./biomeGrid");
  const parsed = biomeGridArguments(params);
  if ("error" in parsed) return null;
  const args = parsed.args;
  const text = resolved.ccall(
    "cubiomes_sample",
    "string",
    ["string", "string", "string", "number", "number", "number", "number", "number", "number"],
    [args[0], args[1], args[2], Number(args[3]), Number(args[4]), Number(args[5]), Number(args[6]), Number(args[7]), args[8] === "ground" ? 1 : 0],
  );
  return typeof text === "string" && text.length > 0 ? text : null;
}
