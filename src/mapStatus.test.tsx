import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, expect, it, vi } from "vitest";
import { App } from "./App";
import { zoomStatusLabel } from "./experimentalTerrain";

beforeEach(() => {
  localStorage.clear();
  cleanup();
});

it("keeps startup status in the bottom bar and hides example coordinates", () => {
  render(<App />);
  expect(screen.getByText("Demo terrain · Simulated")).toBeTruthy();
  expect(screen.queryByText("Predicted biomes")).toBeNull();
  expect(screen.queryByText("Simulated picture. This is not a generated Minecraft world.")).toBeNull();
  expect(screen.queryByText("1248")).toBeNull();
  expect(screen.queryByText("-384")).toBeNull();
  expect(screen.getAllByText("Plains Village").length).toBeGreaterThan(0);
  expect(screen.getByText("Location unknown. Catalog entries have no coordinates.")).toBeTruthy();
  const map = screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" });
  expect((map.querySelector(".map-placeholder")?.textContent ?? "").trim()).toBe("");
});

it("uses one status pill for Java 1.21.11 and Java 26.3", async () => {
  vi.stubGlobal("fetch", vi.fn(async () => new Response([
    "origin=predicted accuracy=approximate elevation=unsupported water=unsupported vegetation=unsupported sample_y=64 scale=4",
    "x=0 z=0 biome=plains color=80b497",
  ].join("\n"), { status: 200 })));
  render(<App />);
  const version = screen.getByLabelText("Version") as HTMLSelectElement;
  expect(version.value).toBe("26.3");
  expect([...version.options].map((option) => option.value)).toEqual(["26.3", "1.21.11"]);
  fireEvent.change(version, { target: { value: "1.21.11" } });
  fireEvent.click(screen.getByRole("button", { name: "Generate" }));
  expect(await screen.findByText("Java 1.21.11 · Biomes Approximate · Water Unsupported")).toBeTruthy();
  expect(screen.getByText(zoomStatusLabel(1))).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
  expect(screen.queryByText(zoomStatusLabel(1))).toBeNull();
  expect(screen.getByText(zoomStatusLabel(2))).toBeTruthy();
  expect(screen.queryByText("Demo terrain · Simulated")).toBeNull();
  fireEvent.change(screen.getByLabelText("Version"), { target: { value: "26.3" } });
  expect(await screen.findByText("Java 26.3 · Predicted (Experimental)")).toBeTruthy();
  expect(screen.queryByText("Java 1.21.11 · Biomes Approximate · Water Unsupported")).toBeNull();
  const map = screen.getByRole("region", { name: "Predicted biome sample" });
  expect((map.querySelector(".map-placeholder")?.textContent ?? "").trim()).toBe("");
  vi.unstubAllGlobals();
});
