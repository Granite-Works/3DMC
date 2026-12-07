import { spawn } from "node:child_process";
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { IncomingMessage, ServerResponse } from "node:http";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vitest/config";
import { biomeGridArguments } from "./src/biomeGrid.ts";

function excludeBuriedTreasure(): Plugin {
  return {
    name: "exclude-buried-treasure",
    enforce: "pre",
    load(id) {
      const file = id.split("?")[0] ?? id;
      if (!file.endsWith("structures.json")) return null;
      const records = JSON.parse(readFileSync(file, "utf8")) as { id?: string }[];
      return JSON.stringify(records.filter((record) => record.id !== "buried-treasure"));
    },
  };
}

function experimentalTerrainData(): Plugin {
  const root = path.dirname(fileURLToPath(import.meta.url));
  const cache = path.join(root, "tests", "fixtures", "reference-worlds", "disposable", "java-26.3", "datapack-cache", "data", "minecraft");
  let payload: string | null = null;
  return {
    name: "experimental-terrain-data",
    configureServer(server) {
      server.middlewares.use("/api/experimental-terrain-data", (req: IncomingMessage, res: ServerResponse) => {
        const address = req.socket.remoteAddress ?? "";
        const local = address === "127.0.0.1" || address === "::1" || address === "::ffff:127.0.0.1";
        if (!local || req.method !== "GET") {
          res.statusCode = local ? 405 : 403;
          res.end(JSON.stringify({ message: "The experimental worldgen data is local only." }));
          return;
        }
        try {
          if (!payload) {
            const records: Record<string, unknown> = {};
            const walk = (directory: string) => {
              for (const name of readdirSync(directory)) {
                const full = path.join(directory, name);
                if (statSync(full).isDirectory()) walk(full);
                else if (name.endsWith(".json")) {
                  records[path.relative(cache, full).replaceAll("\\", "/")] = JSON.parse(readFileSync(full, "utf8"));
                }
              }
            };
            walk(cache);
            payload = JSON.stringify(records);
          }
        } catch {
          res.statusCode = 503;
          res.end(JSON.stringify({ message: "The local worldgen data is unavailable." }));
          return;
        }
        res.setHeader("content-type", "application/json; charset=utf-8");
        res.end(payload);
      });
    },
  };
}

function localBiomeAdapter(): Plugin {
  const root = path.dirname(fileURLToPath(import.meta.url));
  const executable = path.join(root, "prototypes", "generation", "xpple-biome-probe", "biomegrid.exe");
  return {
    name: "local-biome-adapter",
    configureServer(server) {
      server.middlewares.use("/api/biome-grid", (req: IncomingMessage, res: ServerResponse) => {
        const address = req.socket.remoteAddress ?? "";
        const local = address === "127.0.0.1" || address === "::1" || address === "::ffff:127.0.0.1";
        if (!local) {
          res.statusCode = 403;
          res.end(JSON.stringify({ message: "The biome adapter is local only." }));
          return;
        }
        const query = new URL(req.url ?? "", "http://127.0.0.1").searchParams;
        const parsed = biomeGridArguments(query);
        if ("error" in parsed) {
          res.statusCode = 422;
          res.end(JSON.stringify({ message: parsed.error }));
          return;
        }
        const child = spawn(executable, parsed.args, { windowsHide: true });
        let stdout = "";
        let stderr = "";
        const timer = setTimeout(() => child.kill(), 8000);
        child.stdout.setEncoding("utf8");
        child.stderr.setEncoding("utf8");
        child.stdout.on("data", (chunk: string) => {
          stdout += chunk;
        });
        child.stderr.on("data", (chunk: string) => {
          stderr += chunk;
        });
        child.on("error", () => {
          clearTimeout(timer);
          res.statusCode = 503;
          res.end(JSON.stringify({ message: "The local biome adapter is not built." }));
        });
        child.on("close", (code) => {
          clearTimeout(timer);
          if (res.writableEnded) return;
          if (code !== 0) {
            res.statusCode = 422;
            res.end(JSON.stringify({ message: stderr.trim() || "The biome adapter rejected the sample." }));
            return;
          }
          res.setHeader("content-type", "text/plain; charset=utf-8");
          res.end(stdout);
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [
    {
      name: "browser-md5",
      enforce: "pre",
      resolveId(source) {
        if (source.replaceAll("\\", "/").endsWith("shims/md5.js")) {
          return path.resolve(path.dirname(fileURLToPath(import.meta.url)), "prototypes/generation/deepslate-probe/md5Browser.ts");
        }
        return null;
      },
    },
    excludeBuriedTreasure(),
    localBiomeAdapter(),
    experimentalTerrainData(),
    react(),
  ],
  test: {
    environment: "happy-dom",
    exclude: ["**/node_modules/**", "**/dist/**", "prototypes/**"],
  },
});
