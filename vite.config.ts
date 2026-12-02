import { readFileSync } from "node:fs";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vitest/config";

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

export default defineConfig({
  plugins: [excludeBuriedTreasure(), react()],
  test: {
    environment: "happy-dom",
    exclude: ["**/node_modules/**", "**/dist/**", "prototypes/**"],
  },
});
