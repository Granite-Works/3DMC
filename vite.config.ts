import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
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

function experimentalTerrain(): Plugin {
  const root = path.dirname(fileURLToPath(import.meta.url));
  const runner = path.join(root, "prototypes", "generation", "deepslate-probe", "dist", "deepslate-probe", "column.js");
  const cache = path.join(root, "tests", "fixtures", "reference-worlds", "disposable", "java-26.3", "datapack-cache");
  return {
    name: "experimental-terrain",
    configureServer(server) {
      server.middlewares.use("/api/experimental-terrain", (req: IncomingMessage, res: ServerResponse) => {
        const address = req.socket.remoteAddress ?? "";
        const local = address === "127.0.0.1" || address === "::1" || address === "::ffff:127.0.0.1";
        if (!local || req.method !== "POST") {
          res.statusCode = local ? 405 : 403;
          res.end(JSON.stringify({ message: "The experimental terrain sampler is local only." }));
          return;
        }
        const chunks: Buffer[] = [];
        req.on("data", (chunk: Buffer) => {
          chunks.push(chunk);
          if (chunks.reduce((total, part) => total + part.length, 0) > 32768) req.destroy();
        });
        req.on("end", () => {
          let body: { seed?: unknown; columns?: { x?: unknown; z?: unknown; biome?: unknown }[] };
          try {
            body = JSON.parse(Buffer.concat(chunks).toString("utf8")) as typeof body;
          } catch {
            res.statusCode = 422;
            res.end(JSON.stringify({ message: "The experimental terrain request was not readable." }));
            return;
          }
          const seed = typeof body.seed === "string" && /^-?\d+$/.test(body.seed) ? body.seed : null;
          const columns = Array.isArray(body.columns) ? body.columns.slice(0, 16) : [];
          const lines = columns.flatMap((column) => {
            if (typeof column.x !== "string" || typeof column.z !== "string" || typeof column.biome !== "string") return [];
            if (!/^-?\d+$/.test(column.x) || !/^-?\d+$/.test(column.z)) return [];
            if (!/^(?:none|minecraft:[a-z0-9_./-]+)$/.test(column.biome)) return [];
            return [`${column.x} ${column.z} ${column.biome}`];
          });
          if (!seed || lines.length === 0) {
            res.statusCode = 422;
            res.end(JSON.stringify({ message: "The experimental terrain request was rejected." }));
            return;
          }
          const child = spawn(process.execPath, [runner, cache, seed, "26.3"], { windowsHide: true });
          let stdout = "";
          let stderr = "";
          const timer = setTimeout(() => child.kill(), 20000);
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
            res.end(JSON.stringify({ message: "The experimental column sampler is not compiled." }));
          });
          child.on("close", (code) => {
            clearTimeout(timer);
            if (res.writableEnded) return;
            if (code !== 0) {
              res.statusCode = 422;
              res.end(JSON.stringify({ message: stderr.trim() || "The experimental column sampler rejected the sample." }));
              return;
            }
            res.setHeader("content-type", "text/plain; charset=utf-8");
            res.end(stdout);
          });
          child.stdin.end(lines.join("\n"));
        });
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
  plugins: [excludeBuriedTreasure(), localBiomeAdapter(), experimentalTerrain(), react()],
  test: {
    environment: "happy-dom",
    exclude: ["**/node_modules/**", "**/dist/**", "prototypes/**"],
  },
});
