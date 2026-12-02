import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { App } from "./App";

afterEach(() => cleanup());

describe("exploration shell", () => {
  it("labels the map as simulated and keeps the seed as text", () => {
    render(<App />);
    expect(screen.getAllByText("Demo terrain · no live seed")).toHaveLength(2);
    expect(screen.getByText("Simulated picture. This is not a generated Minecraft world.")).toBeTruthy();
    const seed = screen.getByLabelText("Seed");
    expect(seed).toHaveProperty("value", "847291630");
    expect(seed.getAttribute("inputmode")).toBe("decimal");
    expect(screen.getByText("Data origin: simulated. Not a validated world.")).toBeTruthy();
  });

  it("offers six themes without an account", () => {
    render(<App />);
    expect(screen.queryByRole("button", { name: "Light · Living Atlas V2" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Workspace settings" }));
    expect(screen.getByRole("button", { name: "Light · Living Atlas V2" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Dark · Creative Explorer V1" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Worldcraft V2" })).toBeTruthy();
    expect(screen.queryByRole("button", { name: /sign in/i })).toBeNull();
  });

  it("rejects coordinates that are not integers and leaves the map simulated", () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText("X"), { target: { value: "1.5" } });
    fireEvent.change(screen.getByLabelText("Z"), { target: { value: "4" } });
    fireEvent.click(screen.getByRole("button", { name: "Go" }));
    expect(screen.getByRole("status").textContent).toBe("Enter valid integer X and Z coordinates.");
    expect(screen.getByText("Simulated picture. This is not a generated Minecraft world.")).toBeTruthy();
  });

  it("overrides the synthetic foundation elevation and restores the recommendation", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Foundation" }));
    expect(screen.getByText("Synthetic fixture. Fifty solid columns. Not a generated Minecraft world.")).toBeTruthy();
    expect(screen.getByText("Using the recommendation.")).toBeTruthy();
    expect(screen.getByText("Applied placement Y").nextElementSibling?.textContent).toBe("67");
    expect(screen.getByText("Supporting ground Y").nextElementSibling?.textContent).toBe("66");
    expect(screen.getByText("Cut").nextElementSibling?.textContent).toBe("30");
    expect(screen.getByText("Fill").nextElementSibling?.textContent).toBe("30");

    fireEvent.change(screen.getByLabelText("First placement block Y"), { target: { value: "65" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply elevation" }));
    expect(screen.getByText("Manual override.")).toBeTruthy();
    expect(screen.getByText("Applied placement Y").nextElementSibling?.textContent).toBe("65");
    expect(screen.getByText("Supporting ground Y").nextElementSibling?.textContent).toBe("64");
    expect(screen.getByText("Cut").nextElementSibling?.textContent).toBe("100");
    expect(screen.getByText("Fill").nextElementSibling?.textContent).toBe("0");

    fireEvent.change(screen.getByLabelText("First placement block Y"), { target: { value: "high" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply elevation" }));
    expect(screen.getByRole("status").textContent).toBe("Enter an integer first-placement Y.");
    expect(screen.getByText("Cut").nextElementSibling?.textContent).toBe("100");

    fireEvent.click(screen.getByRole("button", { name: "Restore recommendation" }));
    expect(screen.getByText("Using the recommendation.")).toBeTruthy();
    expect(screen.getByText("Applied placement Y").nextElementSibling?.textContent).toBe("67");
    expect(screen.getByText("Cut").nextElementSibling?.textContent).toBe("30");
    expect(screen.getByText("Fill").nextElementSibling?.textContent).toBe("30");
    expect(screen.getByText("Simulated picture. This is not a generated Minecraft world.")).toBeTruthy();
  });

  it("drops example villages when the dimension changes", () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText("Dimension"), { target: { value: "Nether" } });
    expect(screen.queryByText("Example structure")).toBeNull();
    expect(screen.getAllByText("Catalog entry · location unknown").length).toBeGreaterThan(0);
    expect(screen.getByText("Coordinates not resolved")).toBeTruthy();
  });

  it("does not offer buried treasure in search", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Village" }));
    fireEvent.change(screen.getByPlaceholderText("Name or describe…"), { target: { value: "buried" } });
    expect(screen.getByText("No matching catalog entries in this dimension.")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Buried Treasure" })).toBeNull();
  });
});
