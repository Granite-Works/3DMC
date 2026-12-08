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
    react(),
  ],
  test: {
    environment: "happy-dom",
    exclude: ["**/node_modules/**", "**/dist/**", "prototypes/**"],
  },
});
