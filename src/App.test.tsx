import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "./App";
import { terrainViewFor } from "./terrainCoverage";

beforeEach(() => localStorage.clear());
afterEach(() => {
  cleanup();
  localStorage.clear();
});

const predictedSample = [
  "origin=predicted accuracy=approximate elevation=unsupported water=unsupported vegetation=unsupported sample_y=64 scale=4",
  "x=0 z=0 biome=plains color=8db360",
].join("\n");

describe("exploration shell", () => {
  it("says the picture stopped when the drawing context is lost", () => {
    render(<App />);
    const canvas = document.querySelector("canvas");
    if (!(canvas instanceof HTMLCanvasElement)) throw new Error("Map canvas is missing");
    act(() => {
      canvas.dispatchEvent(new Event("webglcontextlost"));
    });
    expect(screen.getByRole("status").textContent).toBe("The map picture stopped. Saved work stays in this browser.");
    fireEvent.click(screen.getByRole("button", { name: "Zoom out" }));
    fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
    expect(screen.getByRole("status").textContent).toBe("The map picture stopped. Saved work stays in this browser.");
    expect(screen.queryByText("Simulated zoom stays at 1×.")).toBeNull();
    expect(screen.getByText("Simulated zoom: 1×")).toBeTruthy();
    expect(screen.queryByText("Simulated zoom: 2×")).toBeNull();
    expect(screen.getByText("Simulated picture. This is not a generated Minecraft world.")).toBeTruthy();
    expect(localStorage.getItem("3dmc.markers.v1")).toBeNull();
  });

  it("labels the map as simulated and keeps the seed as text", () => {
    render(<App />);
    expect(screen.getAllByText("Demo terrain · no live seed")).toHaveLength(2);
    expect(screen.getByText("Simulated picture. This is not a generated Minecraft world.")).toBeTruthy();
    const seed = screen.getByLabelText("Seed");
    expect(seed).toHaveProperty("value", "847291630");
    expect(seed.getAttribute("inputmode")).toBe("decimal");
    expect(screen.getByText("Location unknown. Catalog entries have no coordinates.")).toBeTruthy();
  });

  it("shows the synthetic terraforming recommendation", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Terraforming" }));
    expect(screen.getByText("Synthetic fixture only. Not a world site.")).toBeTruthy();
    expect(screen.getByText("Recommended ground Y 66. Placement Y 67.")).toBeTruthy();
    expect(screen.getByText("Original fixture. Ground from 64 to 68. The map was not changed.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Show the virtual change" }));
    expect(screen.getByText("Virtual change at ground Y 66. Cut 30. Fill 30. The map was not changed.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Show the original fixture" }));
    expect(screen.getByText("Original fixture. Ground from 64 to 68. The map was not changed.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.earthwork-view.v1") ?? "{}").showingAfter).toBe(false);
    expect(screen.getByText("Simulated picture. This is not a generated Minecraft world.")).toBeTruthy();
  });

  it("restores a saved virtual earthwork readout", () => {
    window.localStorage.setItem("3dmc.earthwork-view.v1", JSON.stringify({ showingAfter: true }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Terraforming" }));
    expect(screen.getByText("Virtual change at ground Y 66. Cut 30. Fill 30. The map was not changed.")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Show the original fixture" })).toBeTruthy();
    expect(screen.getByText("Simulated picture. This is not a generated Minecraft world.")).toBeTruthy();
  });

  it("explains what can be tested locally", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Help" }));
    expect(screen.getByText("The map picture is a synthetic height fixture. It is not a generated Minecraft world.")).toBeTruthy();
    expect(screen.getByText("A collapsed tools sidebar and a collapsed search stay collapsed in this browser.")).toBeTruthy();
    expect(screen.getByText("A collapsed tools sidebar keeps each tool name.")).toBeTruthy();
    expect(screen.getByText("The open tool stays in this browser.")).toBeTruthy();
    expect(screen.getByText("The open tool stays pressed.")).toBeTruthy();
    expect(screen.getByText("A saved route and a measurement use horizontal length. Either can include one waypoint. Elevation is unknown. The chunk label follows the view and is not a generated chunk.")).toBeTruthy();
    expect(screen.getByText("Choosing Measure lets a right-click set the start and the next right-click set the end. Shift-right-click adds another waypoint. The distance stays horizontal.")).toBeTruthy();
    expect(screen.getByText("Choosing Infrastructure lets a right-click set the start and the next right-click set the end. The dialog asks for a road, a bridge, or a tunnel. The length stays horizontal.")).toBeTruthy();
    expect(screen.getByText("The measure line and the route line follow the chosen horizontal points. They are not a path through the world.")).toBeTruthy();
    expect(screen.getByText("A saved road, bridge, or tunnel keeps that kind on its line. The line being placed is dashed. The length stays horizontal.")).toBeTruthy();
    expect(screen.getByText("A saved measurement keeps a solid line. The line being placed stays dashed. The distance stays horizontal.")).toBeTruthy();
    expect(screen.getByText("A saved measurement and a saved route stay on the map when another tool is open. The line being placed stays in its tool.")).toBeTruthy();
    expect(screen.getByText("The map names a saved measurement and a saved route. Hiding view coordinates hides those numbers. The lines stay horizontal.")).toBeTruthy();
    expect(screen.getByText("The map names a saved route waypoint. Hiding view coordinates still says that a waypoint is saved. The length stays horizontal.")).toBeTruthy();
    expect(screen.getByText("The map names a saved measurement waypoint. Hiding view coordinates still says how many waypoints are saved. The distance stays horizontal.")).toBeTruthy();
    expect(screen.getByText("The map names the measurement or route being placed. The route uses the name in the field. While its dialog is open, the map uses the kind chosen there. That name stays in its tool. The line stays horizontal.")).toBeTruthy();
    expect(screen.getByText("The pin appears before the marker is saved. The map names that pin and its colour. Cancelling removes the pin.")).toBeTruthy();
    expect(screen.getByText("The map names a saved marker's colour. Hiding marker names hides that sentence.")).toBeTruthy();
    expect(screen.getByText("A measurement, a route, a marker, and a planning site name the chunk that contains those coordinates. Hiding view coordinates hides the view chunk.")).toBeTruthy();
    expect(screen.getByText("The view can move to a saved marker without moving the marker. A route names a linked site's chunk only while that site is listed.")).toBeTruthy();
    expect(screen.getByText("The view says when it is at a saved marker. Hiding marker names hides that sentence. A visible planning site can move the view, and that control goes away when the site leaves the list.")).toBeTruthy();
    expect(screen.getByText("Moving a linked planning site flags the route and keeps the saved ends.")).toBeTruthy();
    expect(screen.getByText("Unknown air in the hand-written basement stays unknown until it is explicitly counted. The footprint is not flattened.")).toBeTruthy();
    expect(screen.getByText("The hand-written layer shows its mirror. That mirror is not a schematic file.")).toBeTruthy();
    expect(screen.getByText("The quarter-turn control turns the hand-written layer. Zero leaves that layer as written.")).toBeTruthy();
    expect(screen.getByText("The hand-written placement uses integer coordinates. Reset restores quarter turns, the mirror, and that placement. The unknown-air choice, the half, and the waterlogged value stay.")).toBeTruthy();
    expect(screen.getByText("A hand-written half and waterlogged value stay through a mirror and a quarter turn. They are not block states from a file.")).toBeTruthy();
    expect(screen.getByText("A hand-written placement height stays inside the current dimension.")).toBeTruthy();
    expect(screen.getByText("A quarter turn lists each hand-written cell at its placement. It is not a file transform.")).toBeTruthy();
    expect(screen.getByText("A saved hand-written transform stays in this browser. The schematic file is missing, so that transform is not a preview.")).toBeTruthy();
    expect(screen.getByText("A malformed hand-written transform is discarded. The schematic file is still missing.")).toBeTruthy();
    expect(screen.getByText("A suggested placement can be used or replaced with other integer coordinates. It is not a schematic file.")).toBeTruthy();
    expect(screen.getByText("The terraforming readout can show the original fixture or a virtual change. The map is not changed.")).toBeTruthy();
    expect(screen.getByText("A virtual earthwork readout stays in this browser. The map is not changed.")).toBeTruthy();
    expect(screen.getByText("Avoiding a planning site removes it from the list. A linked route stays and says the site is not listed.")).toBeTruthy();
    expect(screen.getByText("Preferring ground-64 puts that site first. The preference is not a suitability percentage.")).toBeTruthy();
    expect(screen.getByText("An empty site list says why. It does not clear the limit or an avoid choice.")).toBeTruthy();
    expect(screen.getByText("A site limit, an avoid choice, and a preference stay in this browser.")).toBeTruthy();
    expect(screen.getByText("Requiring a classified slope removes the fixture sites because the slope is unknown.")).toBeTruthy();
    expect(screen.getByText("Moving a planning site stays in this browser until the fixture positions are restored.")).toBeTruthy();
    expect(screen.getByText("The hand-written facing turns with the layer and flips east and west when mirrored. It is not a block state from a file.")).toBeTruthy();
    expect(screen.getByText("A completed measurement stays in this browser. It is not a Minecraft path.")).toBeTruthy();
    expect(screen.getByText("The hand-written search says whether its defined area is covered. It is not a world search.")).toBeTruthy();
    expect(screen.getByText("A search mode, a clearance label, and covered cells stay in this browser. They are not a world search.")).toBeTruthy();
    expect(screen.getByText("A saved measurement names when the version differs. The distance is not recalculated.")).toBeTruthy();
    expect(screen.getByText("A saved measurement with no version says so when the workspace has a version. The distance is not recalculated.")).toBeTruthy();
    expect(screen.getByText("A saved measurement names when the edition differs. The distance is not recalculated.")).toBeTruthy();
    expect(screen.getByText("A saved measurement with no edition says so when the workspace has an edition. The distance is not recalculated.")).toBeTruthy();
    expect(screen.getByText("A saved measurement names when the seed differs. The distance is not recalculated.")).toBeTruthy();
    expect(screen.getByText("A saved measurement with no seed says so when the workspace has a seed. The distance is not recalculated.")).toBeTruthy();
    expect(screen.getByText("A saved measurement names when the dimension differs. The distance is not recalculated.")).toBeTruthy();
    expect(screen.getByText("A saved measurement with no dimension says so when the workspace has a dimension. The distance is not recalculated.")).toBeTruthy();
    expect(screen.getByText("A saved measurement with no waypoint says so. The distance is not recalculated.")).toBeTruthy();
    expect(screen.getByText("A saved measurement with a waypoint says so. The distance is not recalculated.")).toBeTruthy();
    expect(screen.getByText("A saved measurement can be cleared from this browser. It is not a Minecraft path.")).toBeTruthy();
    expect(screen.getByText("Copying a measurement copies its ends, waypoint, seed, dimension, edition, version, a proposed elevation when one is saved, and a linked project when one is saved. It does not copy terrain.")).toBeTruthy();
    expect(screen.getByText("A saved measurement can name a local project. A later placement change flags that measurement and leaves the saved distance.")).toBeTruthy();
    expect(screen.getByText("An applied elevation stays in this browser. Restoring the recommendation clears it.")).toBeTruthy();
    expect(screen.getByText("A saved marker names when the dimension differs. The coordinates are not moved.")).toBeTruthy();
    expect(screen.getByText("A saved marker names when the version differs. The coordinates are not moved.")).toBeTruthy();
    expect(screen.getByText("A saved marker names when the edition differs. The coordinates are not moved.")).toBeTruthy();
    expect(screen.getByText("A saved marker names when the seed differs. The coordinates are not moved.")).toBeTruthy();
    expect(screen.getByText("Copying a marker copies its name, coordinates, dimension, seed, edition, version, and a linked project when one is saved. It does not copy terrain.")).toBeTruthy();
    expect(screen.getByText("A saved marker can name a local project. A later placement change flags that marker and leaves its coordinates.")).toBeTruthy();
    expect(screen.getByText("A saved marker whose linked project is also linked from a route says so. The marker is not moved.")).toBeTruthy();
    expect(screen.getByText("A saved marker whose linked project is not linked from a saved route says so. The marker is not moved.")).toBeTruthy();
    expect(screen.getByText("A saved marker whose linked project is also linked from the measurement says so. The marker is not moved.")).toBeTruthy();
    expect(screen.getByText("A saved marker whose linked project is not the measurement project says so. The marker is not moved.")).toBeTruthy();
    expect(screen.getByText("Saved markers whose linked projects are not all the measurement project say so. The markers stay.")).toBeTruthy();
    expect(screen.getByText("Saved markers whose linked projects are not all linked from a route say so. The markers stay.")).toBeTruthy();
    expect(screen.getByText("A saved marker with no dimension says so when another saved marker has one. The marker was not moved.")).toBeTruthy();
    expect(screen.getByText("Saved markers with no dimension say so when the workspace has a dimension. The markers are not moved.")).toBeTruthy();
    expect(screen.getByText("A saved marker with no seed says so when another saved marker has one. The marker was not moved.")).toBeTruthy();
    expect(screen.getByText("Saved markers with no seed say so when the workspace has a seed. The markers are not moved.")).toBeTruthy();
    expect(screen.getByText("A saved marker with no version says so when another saved marker has one. The marker was not moved.")).toBeTruthy();
    expect(screen.getByText("Saved markers with no version say so when the workspace has a version. The markers are not moved.")).toBeTruthy();
    expect(screen.getByText("A saved marker with no edition says so when another saved marker has one. The marker was not moved.")).toBeTruthy();
    expect(screen.getByText("Saved markers with no edition say so when the workspace has an edition. The markers are not moved.")).toBeTruthy();
    expect(screen.getByText("A saved marker linked to a project with no placement says so when another saved marker has one. The marker was not moved.")).toBeTruthy();
    expect(screen.getByText("Saved markers with no project placement say so when an elevation is applied. The markers are not moved.")).toBeTruthy();
    expect(screen.getByText("Saved markers that are not at a listed site say so when a site is listed. The markers are not moved.")).toBeTruthy();
    expect(screen.getByText("Saved markers that are at a listed site say so when a site is listed. The markers are not moved.")).toBeTruthy();
    expect(screen.getByText("A listed site that no saved marker uses says so when a marker is saved. The markers are not moved.")).toBeTruthy();
    expect(screen.getByText("A listed site that a saved marker uses says so when a marker is saved. The markers are not moved.")).toBeTruthy();
    expect(screen.getByText("A saved marker at a saved route end is named. The marker is not moved.")).toBeTruthy();
    expect(screen.getByText("A saved marker at a saved waypoint is named. The marker is not moved.")).toBeTruthy();
    expect(screen.getByText("A saved marker at a saved site point is named. The marker is not moved.")).toBeTruthy();
    expect(screen.getByText("A saved marker with no linked project says so when another saved marker has one. The marker was not moved.")).toBeTruthy();
    expect(screen.getByText("Saved markers with no linked project say so when a local project exists. The markers are not moved.")).toBeTruthy();
    expect(screen.getByText("Saved markers that are not all at the same coordinates say so. The markers were not moved.")).toBeTruthy();
    expect(screen.getByText("Saved markers that are not all at a route end say so. The markers stay.")).toBeTruthy();
    expect(screen.getByText("Saved markers that are not all at a waypoint say so. The markers stay.")).toBeTruthy();
    expect(screen.getByText("Saved markers that are not all at a site point say so. The markers stay.")).toBeTruthy();
    expect(screen.getByText("Saved markers that were not all saved for the same dimension say so. The markers were not moved.")).toBeTruthy();
    expect(screen.getByText("Saved markers whose linked projects were saved with different placements say so. The markers were not moved.")).toBeTruthy();
    expect(screen.getByText("Saved markers that were not all saved for the same version say so. The markers were not moved.")).toBeTruthy();
    expect(screen.getByText("Saved markers that were not all saved for the same edition say so. The markers were not moved.")).toBeTruthy();
    expect(screen.getByText("Saved markers that were not all saved for the same seed say so. The markers were not moved.")).toBeTruthy();
    expect(screen.getByText("A linked project in another dimension is named. The saved route, measurement, and marker stay.")).toBeTruthy();
    expect(screen.getByText("A linked project saved for another seed is named. The saved route, measurement, and marker stay.")).toBeTruthy();
    expect(screen.getByText("A linked project saved for another edition is named. The saved route, measurement, and marker stay.")).toBeTruthy();
    expect(screen.getByText("A linked project saved for another version is named. The saved route, measurement, and marker stay.")).toBeTruthy();
    expect(screen.getByText("Saved routes that do not all use the same ends say so. The lengths stay horizontal.")).toBeTruthy();
    expect(screen.getByText("Saved routes with different seeds say so. The lengths stay horizontal.")).toBeTruthy();
    expect(screen.getByText("Saved routes with different dimensions say so. The lengths stay horizontal.")).toBeTruthy();
    expect(screen.getByText("Saved routes with different editions say so. The lengths stay horizontal.")).toBeTruthy();
    expect(screen.getByText("Saved routes with different versions say so. The lengths stay horizontal.")).toBeTruthy();
    expect(screen.getByText("Saved routes with different kinds say so. A kind is not a built route, and the length stays horizontal.")).toBeTruthy();
    expect(screen.getByText("When more than one saved route shares the shortest horizontal length, each of those routes is named. That tie is not a preference.")).toBeTruthy();
    expect(screen.getByText("Saved routes that do not all include a waypoint say so. Different waypoints say so. The lengths stay horizontal.")).toBeTruthy();
    expect(screen.getByText("Saved routes whose waypoints are not all on an end say so. The lengths stay horizontal.")).toBeTruthy();
    expect(screen.getByText("Saved routes that do not all name a proposed elevation say so. Different proposed elevations say so. Ground elevation stays unknown, and the lengths stay horizontal.")).toBeTruthy();
    expect(screen.getByText("Deleting a local account leaves the outbox in this browser. Nothing is sent.")).toBeTruthy();
    expect(screen.getByText("A local outbox message can be removed from this browser. Nothing is sent.")).toBeTruthy();
    expect(screen.getByText("A repeated outbox subject is numbered on its remove control. The saved subject stays. Nothing is sent.")).toBeTruthy();
    expect(screen.getByText("Saving the workspace keeps the edition and version choice. Bedrock still does not generate a world.")).toBeTruthy();
    expect(screen.getByText("Saving the workspace keeps a decimal seed. Another seed is not saved.")).toBeTruthy();
    expect(screen.getByText("Saved routes can be cleared from this browser. They are not built routes.")).toBeTruthy();
    expect(screen.getByText("Saved markers can be cleared from this browser. They are not generated locations.")).toBeTruthy();
    expect(screen.getByText("Site choices can be restored. The view is not moved, and it is not a world search.")).toBeTruthy();
    expect(screen.getByText("Go and placement stay inside the horizontal world. A coordinate past that edge is not used.")).toBeTruthy();
    expect(screen.getByText("Copying the view copies its coordinates, seed, and dimension. It does not copy terrain.")).toBeTruthy();
    expect(screen.getByText("A saved marker, route, measurement, or moved site outside the horizontal world is not kept.")).toBeTruthy();
    expect(screen.getByText("A saved seed that is not a decimal string is not used. The rest of the workspace stays.")).toBeTruthy();
    expect(screen.getByText("A measurement with the same ends says so. The distance stays.")).toBeTruthy();
    expect(screen.getByText("A project seed must be a decimal string inside the seed range. Another seed is not saved.")).toBeTruthy();
    expect(screen.getByText("Zoom stops at 1× and 8×. It does not keep going.")).toBeTruthy();
    expect(screen.getByText("Go to spawn stays put when the view is already at 0, 0.")).toBeTruthy();
    expect(screen.getByText("Enter chooses the first catalog match. No match leaves the selection unchanged.")).toBeTruthy();
    expect(screen.getByText("The density sample does not place snow or ice.")).toBeTruthy();
    expect(screen.getByText("The density sample does not place snowy trees.")).toBeTruthy();
    expect(screen.getByText("A snowy plains cell names freeze_top_layer and trees_snowy as placements that were not run. Any other biome leaves those names off the map.")).toBeTruthy();
    expect(screen.getByText("A snowy plains cell also names the missing temperature modifier. A frozen ocean cell names the frozen modifier and that the density sample does not return ice. Any other biome leaves that note off the map.")).toBeTruthy();
    expect(screen.getByText("The marker dialog adds that cell note to the pin's biome. A plains pin stays predicted and approximate. The pin is not saved until the marker is.")).toBeTruthy();
    expect(screen.getByText("A saved marker in one of those cells is named on the map with that note. The pin being placed is named the same way. Hiding saved markers hides both. The saved marker stays where it is.")).toBeTruthy();
    expect(screen.getByText("A saved measurement or route point in one of those cells is named with that note. The line being placed uses the same note. The distance and the length stay horizontal.")).toBeTruthy();
    expect(screen.getByText("A listed site inside one of those cells is named with that note. A site outside the cell stays off the sentence. The site is not moved.")).toBeTruthy();
    expect(screen.getByText("If the map picture stops, saved work stays in this browser. Reload the page to draw it again. Zoom and pan wait for that reload. The zoom step stays until that reload. The status keeps that notice until the reload. The picture is not a generated world.")).toBeTruthy();
    expect(screen.getByText("A beach or river cell names whether the selected version's surface rule covers that biome. The sampler stays unchanged. Any other biome leaves that note off the map.")).toBeTruthy();
    expect(screen.getByText("The status names approximate ground Y when that sample covers the view column. A column outside the sample stays unknown. Hiding view coordinates hides the number. It is not a validated surface.")).toBeTruthy();
    expect(screen.getByText("A density sample can name ground Y at a measured end. A column outside the sample stays unknown. Hiding view coordinates hides the number. The distance stays horizontal.")).toBeTruthy();
    expect(screen.getByText("A density sample can name ground Y at a route end. A column outside the sample stays unknown. Hiding view coordinates hides the number. The length stays horizontal.")).toBeTruthy();
    expect(screen.getByText("A density sample can name ground Y at a marker when that sample covers the marker column. The pin being placed uses the same rule. Hiding view coordinates hides the number, and hiding marker names hides the map sentence. The marker stays where it was saved.")).toBeTruthy();
    expect(screen.getByText("A density sample can name ground Y at a waypoint when that sample covers the waypoint column. A column outside the sample stays unnamed. Hiding view coordinates hides the number. The distance and the length stay horizontal.")).toBeTruthy();
    expect(screen.getByText("The map names approximate ground at a saved measurement or a saved route when the sample covers that column. A column outside the sample stays off that sentence. Hiding view coordinates hides the number. The saved line is not recalculated.")).toBeTruthy();
    expect(screen.getByText("The map names approximate ground on the line being placed when the sample covers that column. A column outside the sample stays off that sentence. The line stays horizontal.")).toBeTruthy();
    expect(screen.getByText("When the view sits inside a sampled cell but not on the sampled column, the status names that cell sample and says it is not this column. Hiding view coordinates hides those numbers.")).toBeTruthy();
    expect(screen.getByText("When the view is the sampled column, the picture still uses that sample for every column in the cell. The status does not give those other columns a ground Y.")).toBeTruthy();
    expect(screen.getByText("A saved marker inside a sampled cell but not on the sampled column is named with that cell sample. The sentence says it is not that marker. Hiding marker names hides it, and hiding view coordinates hides the numbers. The marker stays.")).toBeTruthy();
    expect(screen.getByText("A saved measurement or route point inside a sampled cell but not on the sampled column is named with that cell sample. The line being placed uses the same rule. Hiding view coordinates hides the numbers. The distance and the length stay horizontal.")).toBeTruthy();
    expect(screen.getByText("The pin being placed inside a sampled cell but not on the sampled column is named with that cell sample. The sentence says it is not that marker. Hiding marker names hides it. The pin is not saved until the marker is.")).toBeTruthy();
    expect(screen.getByText("A hand-written gap does not count air as required fill. Unknown stays unknown.")).toBeTruthy();
    expect(screen.getByText("The two listed sites say how far apart they are and whether cut and fill differ.")).toBeTruthy();
    expect(screen.getByText("A saved route names when the version differs. The length is not recalculated.")).toBeTruthy();
    expect(screen.getByText("A saved route names when the edition differs. The length is not recalculated.")).toBeTruthy();
    expect(screen.getByText("A saved route names when the seed differs. The length is not recalculated.")).toBeTruthy();
    expect(screen.getByText("Two hand-written regions keep a fixed offset, including a negative coordinate. That offset is not read from a schematic file.")).toBeTruthy();
    expect(screen.getByText("A hand-written bridge names its horizontal span. Clearance stays unknown. It is not a built route.")).toBeTruthy();
    expect(screen.getByText("A hand-written tunnel names its horizontal length. Excavation stays unknown. It is not a built route.")).toBeTruthy();
    expect(screen.getByText("A hand-written rail accepts a straight step and one turn. A diagonal step is not a connection. It is not a placed rail.")).toBeTruthy();
    expect(screen.getByText("Two saved routes say which is longer by horizontal length. That difference is not a construction cost.")).toBeTruthy();
    expect(screen.getByText("Two saved routes of the same horizontal length say so. That is not a construction cost.")).toBeTruthy();
    expect(screen.getByText("A repeated route name is numbered on its controls. The saved name stays.")).toBeTruthy();
    expect(screen.getByText("A repeated route name is numbered on its length summary. The saved name stays.")).toBeTruthy();
    expect(screen.getByText("A repeated route name is numbered in the length comparison. The saved name stays.")).toBeTruthy();
    expect(screen.getByText("A saved route that includes one waypoint says so on its length summary. The length stays horizontal.")).toBeTruthy();
    expect(screen.getByText("A saved route that uses the measured ends is named. The distance is not recalculated.")).toBeTruthy();
    expect(screen.getByText("A saved route that uses the measured waypoint is named. The distance is not recalculated.")).toBeTruthy();
    expect(screen.getByText("A saved route with an end at the measured waypoint is named. The distance is not recalculated.")).toBeTruthy();
    expect(screen.getByText("A saved route with a waypoint at a measured end is named. The distance is not recalculated.")).toBeTruthy();
    expect(screen.getByText("A saved site point at the measured waypoint is named. The site point is not moved.")).toBeTruthy();
    expect(screen.getByText("A saved marker at a measured end is named. The marker is not moved.")).toBeTruthy();
    expect(screen.getByText("A saved marker at the measured waypoint is named. The marker is not moved.")).toBeTruthy();
    expect(screen.getByText("A saved site point at a measured end is named. The site point is not moved.")).toBeTruthy();
    expect(screen.getByText("A saved measurement that includes one waypoint says so beside its distance. The distance stays horizontal.")).toBeTruthy();
    expect(screen.getByText("A saved waypoint at a measured end is named. The distance is not recalculated.")).toBeTruthy();
    expect(screen.getByText("A saved measurement whose ends are the same point and whose waypoint leaves that point says so. The distance is not recalculated.")).toBeTruthy();
    expect(screen.getByText("Saved routes with different saved site points say so. The lengths stay horizontal.")).toBeTruthy();
    expect(screen.getByText("Saved routes whose site points are not all on an end say so. The lengths stay horizontal.")).toBeTruthy();
    expect(screen.getByText("Saved routes whose site points are not all at the waypoint say so. The lengths stay horizontal.")).toBeTruthy();
    expect(screen.getByText("A saved site point at a route end is named. The site point is not moved.")).toBeTruthy();
    expect(screen.getByText("A saved site point at a waypoint is named. The site point is not moved.")).toBeTruthy();
    expect(screen.getByText("A saved waypoint at a route end is named. The length is not recalculated.")).toBeTruthy();
    expect(screen.getByText("A saved route whose ends are the same point and whose waypoint leaves that point says so. The length is not recalculated.")).toBeTruthy();
    expect(screen.getByText("A saved route whose proposed elevation differs from its linked project placement says so. The route is not changed.")).toBeTruthy();
    expect(screen.getByText("A saved route whose proposed elevation matches its linked project placement says so. The route is not changed.")).toBeTruthy();
    expect(screen.getByText("A saved route whose linked project is also linked from a marker says so. The route is not changed.")).toBeTruthy();
    expect(screen.getByText("A saved route whose linked project is not linked from a saved marker says so. The route is not changed.")).toBeTruthy();
    expect(screen.getByText("A saved route whose linked project is also linked from the measurement says so. The route is not changed.")).toBeTruthy();
    expect(screen.getByText("A saved route whose linked project is not the measurement project says so. The route is not changed.")).toBeTruthy();
    expect(screen.getByText("Saved routes whose linked projects are not all the measurement project say so. The lengths stay horizontal.")).toBeTruthy();
    expect(screen.getByText("Saved routes whose linked projects are not all linked from a marker say so. The lengths stay horizontal.")).toBeTruthy();
    expect(screen.getByText("Saved routes whose proposed elevations are not all the same as their linked project placements say so. The lengths stay horizontal.")).toBeTruthy();
    expect(screen.getByText("Saved routes linked to different sites say so. The lengths stay horizontal.")).toBeTruthy();
    expect(screen.getByText("A saved route with a linked site and no saved point says so when another saved route has a point. The ends stay.")).toBeTruthy();
    expect(screen.getByText("A saved route with no linked site says so when another saved route has one. The ends stay.")).toBeTruthy();
    expect(screen.getByText("Saved routes with no linked site say so when a site is listed. The routes are not changed.")).toBeTruthy();
    expect(screen.getByText("Saved routes with no site point say so when a site is listed. The routes are not changed.")).toBeTruthy();
    expect(screen.getByText("Saved routes that name an unlisted site say so when a site is listed. The routes are not changed.")).toBeTruthy();
    expect(screen.getByText("Saved routes whose site point differs from the listed site say so when a site is listed. The routes are not changed.")).toBeTruthy();
    expect(screen.getByText("Saved routes whose site point matches the listed site say so when a site is listed. The routes are not changed.")).toBeTruthy();
    expect(screen.getByText("Saved routes with an end off a listed site say so when a site is listed. The routes are not changed.")).toBeTruthy();
    expect(screen.getByText("Saved routes with an end at a listed site say so when a site is listed. The routes are not changed.")).toBeTruthy();
    expect(screen.getByText("Saved routes with a waypoint off a listed site say so when a site is listed. The routes are not changed.")).toBeTruthy();
    expect(screen.getByText("Saved routes with a waypoint at a listed site say so when a site is listed. The routes are not changed.")).toBeTruthy();
    expect(screen.getByText("A listed site that no saved route names says so when a route is saved. The routes are not changed.")).toBeTruthy();
    expect(screen.getByText("A listed site that a saved route names says so when a route is saved. The routes are not changed.")).toBeTruthy();
    expect(screen.getByText("A listed site that no saved route end uses says so when a route is saved. The routes are not changed.")).toBeTruthy();
    expect(screen.getByText("A listed site that a saved route end uses says so when a route is saved. The routes are not changed.")).toBeTruthy();
    expect(screen.getByText("A listed site that no saved waypoint uses says so when a route is saved. The routes are not changed.")).toBeTruthy();
    expect(screen.getByText("A listed site that a saved waypoint uses says so when a route is saved. The routes are not changed.")).toBeTruthy();
    expect(screen.getByText("Saved routes with no waypoint say so when a route is saved. The routes are not changed.")).toBeTruthy();
    expect(screen.getByText("Saved routes with a waypoint say so when a route is saved. The routes are not changed.")).toBeTruthy();
    expect(screen.getByText("Saved routes with no kind say so when a route is saved. The routes are not changed.")).toBeTruthy();
    expect(screen.getByText("Saved routes with a kind say so when a route is saved. The routes are not changed.")).toBeTruthy();
    expect(screen.getByText("Saved routes with no proposed elevation say so when a route is saved. The routes are not changed.")).toBeTruthy();
    expect(screen.getByText("A saved route with no proposed elevation says so when another saved route has one. The length stays horizontal.")).toBeTruthy();
    expect(screen.getByText("A saved route with no waypoint says so when another saved route has one. The ends stay.")).toBeTruthy();
    expect(screen.getByText("A saved route with no kind says so when another saved route has one. The ends stay.")).toBeTruthy();
    expect(screen.getByText("A saved route with no dimension says so when another saved route has one. The ends stay.")).toBeTruthy();
    expect(screen.getByText("Saved routes with no dimension say so when the workspace has a dimension. The routes are not changed.")).toBeTruthy();
    expect(screen.getByText("A saved route with no seed says so when another saved route has one. The ends stay.")).toBeTruthy();
    expect(screen.getByText("Saved routes with no seed say so when the workspace has a seed. The routes are not changed.")).toBeTruthy();
    expect(screen.getByText("A saved route with no version says so when another saved route has one. The ends stay.")).toBeTruthy();
    expect(screen.getByText("Saved routes with no version say so when the workspace has a version. The routes are not changed.")).toBeTruthy();
    expect(screen.getByText("A saved route with no edition says so when another saved route has one. The ends stay.")).toBeTruthy();
    expect(screen.getByText("Saved routes with no edition say so when the workspace has an edition. The routes are not changed.")).toBeTruthy();
    expect(screen.getByText("A saved route linked to a project with no placement says so when another saved route has one. The ends stay.")).toBeTruthy();
    expect(screen.getByText("Saved routes with no project placement say so when an elevation is applied. The routes are not changed.")).toBeTruthy();
    expect(screen.getByText("A saved route with no linked project says so when another saved route has one. The ends stay. The projects are not changed.")).toBeTruthy();
    expect(screen.getByText("Saved routes with no linked project say so when a local project exists. The routes are not changed.")).toBeTruthy();
    expect(screen.getByText("Saved routes whose linked projects were saved with different placements say so. The lengths stay horizontal. The projects are not changed.")).toBeTruthy();
    expect(screen.getByText("Saved routes linked to different projects say so. The lengths stay horizontal. The projects are not changed.")).toBeTruthy();
    expect(screen.getByText("A repeated marker name is numbered on its controls. The saved name stays.")).toBeTruthy();
    expect(screen.getByText("A repeated project name is numbered on its controls. The saved name stays.")).toBeTruthy();
    expect(screen.getByText("Saved projects that were not all saved for the same dimension say so. The projects were not changed.")).toBeTruthy();
    expect(screen.getByText("Saved projects saved with different placements say so. The projects were not changed.")).toBeTruthy();
    expect(screen.getByText("Saved projects that are not all linked from a marker say so. The projects stay.")).toBeTruthy();
    expect(screen.getByText("Saved projects that are not all linked from the measurement say so. The projects stay.")).toBeTruthy();
    expect(screen.getByText("A saved project that is the measurement project says so. The project is not changed.")).toBeTruthy();
    expect(screen.getByText("A saved project that is not the measurement project says so. The project is not changed.")).toBeTruthy();
    expect(screen.getByText("A saved project that is linked from a route says so. The project is not changed.")).toBeTruthy();
    expect(screen.getByText("A saved project that is not linked from a saved route says so. The project is not changed.")).toBeTruthy();
    expect(screen.getByText("A saved project that is linked from a marker says so. The project is not changed.")).toBeTruthy();
    expect(screen.getByText("A saved project that is not linked from a saved marker says so. The project is not changed.")).toBeTruthy();
    expect(screen.getByText("Saved projects that are not all linked from a route say so. The projects stay.")).toBeTruthy();
    expect(screen.getByText("Saved projects that were not all saved for the same version say so. The projects were not changed.")).toBeTruthy();
    expect(screen.getByText("A saved project with no placement says so when another saved project has one. The project was not changed.")).toBeTruthy();
    expect(screen.getByText("Saved projects with no placement say so when an elevation is applied. The projects are not changed.")).toBeTruthy();
    expect(screen.getByText("A saved project with no version says so when another saved project has one. The project was not changed.")).toBeTruthy();
    expect(screen.getByText("Saved projects with no version say so when the workspace has a version. The projects are not changed.")).toBeTruthy();
    expect(screen.getByText("A saved project with no edition says so when another saved project has one. The project was not changed.")).toBeTruthy();
    expect(screen.getByText("Saved projects with no edition say so when the workspace has an edition. The projects are not changed.")).toBeTruthy();
    expect(screen.getByText("Saved projects that were not all saved for the same edition say so. The projects were not changed.")).toBeTruthy();
    expect(screen.getByText("Saved projects that were not all saved for the same seed say so. The projects were not changed.")).toBeTruthy();
    expect(screen.getByText("More than two saved routes name how many were compared. When every length matches, all of them are counted.")).toBeTruthy();
    expect(screen.getByText("Fewer than two saved routes still leave construction effort and scenic value unknown.")).toBeTruthy();
    expect(screen.getByText("A saved route can name a proposed elevation. Ground elevation stays unknown.")).toBeTruthy();
    expect(screen.getByText("A hand-written bridge can name a proposed clearance. It is not a measured clearance.")).toBeTruthy();
    expect(screen.getByText("A hand-written tunnel can name a proposed excavation. It is not a measured excavation.")).toBeTruthy();
    expect(screen.getByText("A saved measurement can name a proposed elevation. Ground elevation stays unknown.")).toBeTruthy();
    expect(screen.getByText("A saved measurement whose proposed elevation differs from its linked project placement says so. The distance is not recalculated.")).toBeTruthy();
    expect(screen.getByText("A saved measurement whose proposed elevation matches its linked project placement says so. The distance is not recalculated.")).toBeTruthy();
    expect(screen.getByText("A saved measurement whose linked project is also linked from a marker says so. The distance is not recalculated.")).toBeTruthy();
    expect(screen.getByText("A saved measurement whose linked project is not linked from a saved route says so. The distance is not recalculated.")).toBeTruthy();
    expect(screen.getByText("A saved measurement whose linked project is not linked from a saved marker says so. The distance is not recalculated.")).toBeTruthy();
    expect(screen.getByText("A saved measurement with no linked project says so when a local project exists. The distance is not recalculated.")).toBeTruthy();
    expect(screen.getByText("A saved measurement with no project placement says so when an elevation is applied. The distance is not recalculated.")).toBeTruthy();
    expect(screen.getByText("A saved measurement with an end off a listed site says so when a site is listed. The distance is not recalculated.")).toBeTruthy();
    expect(screen.getByText("A saved measurement with an end at a listed site says so when a site is listed. The distance is not recalculated.")).toBeTruthy();
    expect(screen.getByText("A listed site that no measured end uses says so when a measurement is saved. The distance is not recalculated.")).toBeTruthy();
    expect(screen.getByText("A listed site that a measured end uses says so when a measurement is saved. The distance is not recalculated.")).toBeTruthy();
    expect(screen.getByText("A listed site that no measured waypoint uses says so when a measurement is saved. The distance is not recalculated.")).toBeTruthy();
    expect(screen.getByText("A listed site that a measured waypoint uses says so when a measurement is saved. The distance is not recalculated.")).toBeTruthy();
    expect(screen.getByText("A saved measurement with a waypoint off a listed site says so when a site is listed. The distance is not recalculated.")).toBeTruthy();
    expect(screen.getByText("A saved measurement with a waypoint at a listed site says so when a site is listed. The distance is not recalculated.")).toBeTruthy();
    expect(screen.getByText("A cut plus fill limit stays in this browser. Clearing it shows the recommendation again.")).toBeTruthy();
    expect(screen.getByText("One labelled column can be water and vegetation together. Neither label becomes ground.")).toBeTruthy();
    expect(screen.getByText("Unknown surface is counted apart from water, trees, and structures.")).toBeTruthy();
    expect(screen.getByText("Copying a local project copies its name, seed, dimension, placement, edition, and version. It does not copy terrain.")).toBeTruthy();
    expect(screen.getByText("A local project names when its edition differs. Opening it does not generate a world.")).toBeTruthy();
    expect(screen.getByText("A local project names when its version differs. Opening it does not generate a world.")).toBeTruthy();
    expect(screen.getByText("The hand-written layer states its cell count and a limit. A larger layer is not loaded. It is not a schematic file.")).toBeTruthy();
    expect(screen.getByText("A stored name can be at most 80 characters. A longer name is not saved.")).toBeTruthy();
    expect(screen.getByText("The hand-written hinge starts on the left. A mirror flips it, and a quarter turn does not. It is not a block state from a file.")).toBeTruthy();
    expect(screen.getByText("A display name uses that same 80-character limit. A longer name does not create an account.")).toBeTruthy();
    expect(screen.getByText("A saved route can name a road, a bridge, or a tunnel. That label does not change the length.")).toBeTruthy();
    expect(screen.getByText("A saved route names when the dimension differs. The length is not recalculated.")).toBeTruthy();
    expect(screen.getByText("Copying a route copies its name, ends, kind, seed, dimension, edition, version, a waypoint when one is saved, a proposed elevation when one is saved, a linked project when one is saved, and a linked site when one is saved. It does not copy terrain.")).toBeTruthy();
    expect(screen.getByText("A saved route can name a local project. A later placement change flags that route and leaves the saved ends.")).toBeTruthy();
    expect(screen.getByText("A fictional address can be at most 80 characters. A longer address does not create an account.")).toBeTruthy();
    expect(screen.getByText("A local project names when its dimension differs. The project is not changed.")).toBeTruthy();
    expect(screen.getByText("A local outbox message can be at most 80 characters. A longer message is not kept.")).toBeTruthy();
    expect(screen.getByText("Public sharing and outbound mail are not connected.")).toBeTruthy();
  });

  it("shows a simulated span for infrastructure", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("Simulated span. Not a built route.")).toBeTruthy();
    expect(screen.getByText("Proposed elevation is unknown. Ground elevation is unknown.")).toBeTruthy();
    expect(screen.getByText("From 0, 0 to the simulated view: 0")).toBeTruthy();
    expect(screen.getByText("Construction effort and scenic value are unknown.")).toBeTruthy();
    expect(screen.getByText("Hand-written bridge from 0, 0 to 16, 0. Span 16. Clearance is unknown. Not a built route.")).toBeTruthy();
    expect(screen.getByText("Hand-written tunnel from 0, 0 to 8, 0. Length 8. Excavation is unknown. Not a built route.")).toBeTruthy();
    expect(screen.getByText("Hand-written rails. 0, 0 to 1, 0 is straight. 0, 0 then 1, 0 then 1, 1 is one turn. 0, 0 to 1, 1 is not a rail connection. Not a placed rail.")).toBeTruthy();
  });

  it("names a proposed bridge clearance without changing the span", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.change(screen.getByLabelText("Proposed clearance"), { target: { value: "4" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply clearance" }));
    expect(screen.getByText("Hand-written bridge from 0, 0 to 16, 0. Span 16. Proposed clearance 4. Not a measured clearance. Not a built route.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.bridge-clearance.v1") ?? "{}").clearance).toBe(4);
    fireEvent.change(screen.getByLabelText("Proposed clearance"), { target: { value: "-1" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply clearance" }));
    expect(screen.getByRole("status").textContent).toBe("Enter a whole proposed clearance or leave it blank.");
    expect(screen.getByText("Hand-written bridge from 0, 0 to 16, 0. Span 16. Proposed clearance 4. Not a measured clearance. Not a built route.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Proposed clearance"), { target: { value: "" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply clearance" }));
    expect(screen.getByText("Hand-written bridge from 0, 0 to 16, 0. Span 16. Clearance is unknown. Not a built route.")).toBeTruthy();
  });

  it("names a proposed tunnel excavation without changing the length", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.change(screen.getByLabelText("Proposed excavation"), { target: { value: "3" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply excavation" }));
    expect(screen.getByText("Hand-written tunnel from 0, 0 to 8, 0. Length 8. Proposed excavation 3. Not a measured excavation. Not a built route.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.tunnel-excavation.v1") ?? "{}").excavation).toBe(3);
    fireEvent.change(screen.getByLabelText("Proposed excavation"), { target: { value: "-1" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply excavation" }));
    expect(screen.getByRole("status").textContent).toBe("Enter a whole proposed excavation or leave it blank.");
    expect(screen.getByText("Hand-written tunnel from 0, 0 to 8, 0. Length 8. Proposed excavation 3. Not a measured excavation. Not a built route.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Proposed excavation"), { target: { value: "" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply excavation" }));
    expect(screen.getByText("Hand-written tunnel from 0, 0 to 8, 0. Length 8. Excavation is unknown. Not a built route.")).toBeTruthy();
  });

  it("saves a proposed elevation without changing the route length", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.change(screen.getByLabelText("Route proposed Y"), { target: { value: "200" } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByText("Path: length 3. Proposed Y 200. Ground elevation is unknown.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Dimension"), { target: { value: "Nether" } });
    expect(screen.getByText("The saved proposed elevation is outside this dimension. The length was not recalculated.")).toBeTruthy();
    expect(screen.getByText("Path: length 3. Proposed Y 200. Ground elevation is unknown.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Dimension"), { target: { value: "Overworld" } });
    fireEvent.change(screen.getByLabelText("Route proposed Y"), { target: { value: "400" } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByRole("status").textContent).toBe("That height is outside the vertical world.");
    expect(screen.getByText("Path: length 3. Proposed Y 200. Ground elevation is unknown.")).toBeTruthy();
  });

  it("saves a horizontal route and does not rank effort or scenery", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByText("Path: length 3. Elevation unknown.")).toBeTruthy();
    expect(screen.getByText("From chunk 0, 0 to chunk 0, 0. Not a generated chunk.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Route name"), { target: { value: "Bent" } });
    fireEvent.change(screen.getByLabelText("Route waypoint X"), { target: { value: "0" } });
    fireEvent.change(screen.getByLabelText("Route waypoint Z"), { target: { value: "4" } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByText("Bent: length 9. Includes one waypoint. Elevation unknown.")).toBeTruthy();
    expect(screen.getByText("From chunk 0, 0 to chunk 0, 0. Through chunk 0, 0. Not a generated chunk.")).toBeTruthy();
    expect(screen.getByText("Shortest horizontal length: Path. Construction effort and scenic value are unknown.")).toBeTruthy();
    expect(screen.getByText("Bent is 6 blocks longer than Path. That difference is horizontal length only. The saved routes do not all include a waypoint. Construction effort is unknown.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Seed"), { target: { value: "1" } });
    expect(screen.getAllByText("This route was saved for a different seed. The length was not recalculated.")).toHaveLength(2);
    expect(screen.getByText("Path: length 3. Elevation unknown.")).toBeTruthy();
    expect(screen.getByText("Bent: length 9. Includes one waypoint. Elevation unknown.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Seed"), { target: { value: "847291630" } });
    expect(screen.queryAllByText("This route was saved for a different seed. The length was not recalculated.")).toHaveLength(0);
    fireEvent.change(screen.getByLabelText("Edition"), { target: { value: "Bedrock" } });
    expect(screen.getAllByText("This route was saved for a different edition. The length was not recalculated.")).toHaveLength(2);
    expect(screen.getByText("Path: length 3. Elevation unknown.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Edition"), { target: { value: "Java" } });
    expect(screen.queryAllByText("This route was saved for a different edition. The length was not recalculated.")).toHaveLength(0);
    fireEvent.change(screen.getByLabelText("Version"), { target: { value: "26.3" } });
    expect(screen.getAllByText("This route was saved for a different version. The length was not recalculated.")).toHaveLength(2);
    expect(screen.getByText("Path: length 3. Elevation unknown.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Version"), { target: { value: "1.21.11" } });
    expect(screen.queryAllByText("This route was saved for a different version. The length was not recalculated.")).toHaveLength(0);
    fireEvent.click(screen.getByRole("button", { name: "Delete Path" }));
    expect(screen.queryByText("Shortest horizontal length: Path. Construction effort and scenic value are unknown.")).toBeNull();
    expect(screen.queryByText("Bent is 6 blocks longer than Path. That difference is horizontal length only. The saved routes do not all include a waypoint. Construction effort is unknown.")).toBeNull();
    expect(screen.getByText("Construction effort and scenic value are unknown.")).toBeTruthy();
  });

  it("says when two saved routes have the same horizontal length", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    fireEvent.change(screen.getByLabelText("Route name"), { target: { value: "Also" } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByText("Path: length 3. Elevation unknown.")).toBeTruthy();
    expect(screen.getByText("Also: length 3. Elevation unknown.")).toBeTruthy();
    expect(screen.getByText("Shortest horizontal length: Also and Path. That tie is not a preference. Construction effort and scenic value are unknown.")).toBeTruthy();
    expect(screen.getByText("Path and Also have the same horizontal length. Construction effort is unknown.")).toBeTruthy();
  });

  it("names different seeds in a horizontal length comparison", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    fireEvent.change(screen.getByLabelText("Seed"), { target: { value: "1" } });
    fireEvent.change(screen.getByLabelText("Route name"), { target: { value: "Also" } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByText("Path and Also have the same horizontal length. The saved seeds differ. Construction effort is unknown.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]")).toEqual([
      expect.objectContaining({ name: "Path", seed: "847291630", toX: 3 }),
      expect.objectContaining({ name: "Also", seed: "1", toX: 3 }),
    ]);
  });

  it("names different dimensions in a horizontal length comparison", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    fireEvent.change(screen.getByLabelText("Dimension"), { target: { value: "Nether" } });
    fireEvent.change(screen.getByLabelText("Route name"), { target: { value: "Also" } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByText("Path and Also have the same horizontal length. The saved dimensions differ. Construction effort is unknown.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]")).toEqual([
      expect.objectContaining({ name: "Path", dimension: "Overworld", toX: 3 }),
      expect.objectContaining({ name: "Also", dimension: "Nether", toX: 3 }),
    ]);
  });

  it("names different editions in a horizontal length comparison", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    fireEvent.change(screen.getByLabelText("Edition"), { target: { value: "Bedrock" } });
    fireEvent.change(screen.getByLabelText("Route name"), { target: { value: "Also" } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByText("Path and Also have the same horizontal length. The saved editions differ. Construction effort is unknown.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]")).toEqual([
      expect.objectContaining({ name: "Path", edition: "Java", toX: 3 }),
      expect.objectContaining({ name: "Also", edition: "Bedrock", toX: 3 }),
    ]);
  });

  it("names different versions in a horizontal length comparison", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    fireEvent.change(screen.getByLabelText("Version"), { target: { value: "26.3" } });
    fireEvent.change(screen.getByLabelText("Route name"), { target: { value: "Also" } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByText("Path and Also have the same horizontal length. The saved versions differ. Construction effort is unknown.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]")).toEqual([
      expect.objectContaining({ name: "Path", versionLabel: "1.21.11", toX: 3 }),
      expect.objectContaining({ name: "Also", versionLabel: "26.3", toX: 3 }),
    ]);
  });

  it("names different kinds in a horizontal length comparison", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.change(screen.getByLabelText("Route kind"), { target: { value: "road" } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    fireEvent.change(screen.getByLabelText("Route name"), { target: { value: "Also" } });
    fireEvent.change(screen.getByLabelText("Route kind"), { target: { value: "bridge" } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByText("Path and Also have the same horizontal length. The saved kinds differ. Construction effort is unknown.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]")).toEqual([
      expect.objectContaining({ name: "Path", kind: "road", toX: 3 }),
      expect.objectContaining({ name: "Also", kind: "bridge", toX: 3 }),
    ]);
  });

  it("names different proposed elevations in a horizontal length comparison", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.change(screen.getByLabelText("Route proposed Y"), { target: { value: "70" } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    fireEvent.change(screen.getByLabelText("Route name"), { target: { value: "Also" } });
    fireEvent.change(screen.getByLabelText("Route proposed Y"), { target: { value: "80" } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByText("Path and Also have the same horizontal length. The saved proposed elevations differ. Ground elevation stays unknown. Construction effort is unknown.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]")).toEqual([
      expect.objectContaining({ name: "Path", proposedY: 70, toX: 3 }),
      expect.objectContaining({ name: "Also", proposedY: 80, toX: 3 }),
    ]);
  });

  it("numbers a repeated route name on its length summary", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByText("Path 1: length 3. Elevation unknown.")).toBeTruthy();
    expect(screen.getByText("Path 2: length 3. Elevation unknown.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]")).toEqual([
      expect.objectContaining({ name: "Path", toX: 3 }),
      expect.objectContaining({ name: "Path", toX: 3 }),
    ]);
  });

  it("numbers a repeated route name in the length comparison", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByText("Path 2 and Path 1 have the same horizontal length. Construction effort is unknown.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]")).toEqual([
      expect.objectContaining({ name: "Path", toX: 3 }),
      expect.objectContaining({ name: "Path", toX: 3 }),
    ]);
  });

  it("names different linked sites in a horizontal length comparison", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.change(screen.getByLabelText("Linked site"), { target: { value: "ground-66" } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    fireEvent.change(screen.getByLabelText("Route name"), { target: { value: "Also" } });
    fireEvent.change(screen.getByLabelText("Linked site"), { target: { value: "" } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByText("Path and Also have the same horizontal length. The saved linked sites differ. Construction effort is unknown.")).toBeTruthy();
    expect(screen.getByText("No linked site is saved. The saved ends stay.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]")).toEqual([
      expect.objectContaining({ name: "Path", linkedSiteId: "ground-66", toX: 3 }),
      expect.objectContaining({ name: "Also", toX: 3 }),
    ]);
  });

  it("names different linked projects in a horizontal length comparison", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    fireEvent.change(screen.getByLabelText("Project name"), { target: { value: "Lookout" } });
    fireEvent.click(screen.getByRole("button", { name: "Save local project" }));
    const projectId = (JSON.parse(localStorage.getItem("3dmc.projects.v1") ?? "[]") as { id: string }[])[0]?.id ?? "";
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.change(screen.getByLabelText("Linked project"), { target: { value: projectId } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    fireEvent.change(screen.getByLabelText("Route name"), { target: { value: "Also" } });
    fireEvent.change(screen.getByLabelText("Linked project"), { target: { value: "" } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByText("Path and Also have the same horizontal length. The saved linked projects differ. Construction effort is unknown.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { name: string; linkedProjectId?: string }[];
    expect(stored.find((route) => route.name === "Path")?.linkedProjectId).toBe(projectId);
    expect(stored.find((route) => route.name === "Also")?.linkedProjectId).toBeUndefined();
    expect(screen.getByText("No linked project is saved. The saved ends stay.")).toBeTruthy();
    expect(screen.getByText("A saved route has no linked project. The routes were not changed.")).toBeTruthy();
  });

  it("names a saved route with no linked project when a local project exists", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated",
    }]));
    localStorage.setItem("3dmc.projects.v1", JSON.stringify([
      { id: "p", name: "Lookout", seed: "847291630", dimension: "Overworld", origin: "simulated" },
    ]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("A saved route has no linked project. The routes were not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { linkedProjectId?: string; toX: number }[];
    expect(stored[0]?.linkedProjectId).toBeUndefined();
    expect(stored[0]?.toX).toBe(3);
  });

  it("names a saved route with no edition when the workspace has an edition", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("A saved route has no edition. The routes were not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { edition?: string; toX: number }[];
    expect(stored[0]?.edition).toBeUndefined();
    expect(stored[0]?.toX).toBe(3);
  });

  it("names a saved route with no version when the workspace has a version", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("A saved route has no version. The routes were not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { versionLabel?: string; toX: number }[];
    expect(stored[0]?.versionLabel).toBeUndefined();
    expect(stored[0]?.toX).toBe(3);
  });

  it("names a saved route with no dimension when the workspace has a dimension", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("A saved route has no dimension. The routes were not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { dimension?: string; toX: number }[];
    expect(stored[0]?.dimension).toBeUndefined();
    expect(stored[0]?.toX).toBe(3);
  });

  it("names a saved route with no seed when the workspace has a seed", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated",
    }]));
    render(<App />);
    fireEvent.change(screen.getByLabelText("Seed"), { target: { value: "1" } });
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("A saved route has no seed. The routes were not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { seed?: string; toX: number }[];
    expect(stored[0]?.seed).toBeUndefined();
    expect(stored[0]?.toX).toBe(3);
  });

  it("names a saved route with no project placement when an elevation is applied", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated",
      linkedProjectId: "p", linkedProjectPlacementY: null,
    }]));
    localStorage.setItem("3dmc.placement-override.v1", JSON.stringify({ placementY: 70 }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("A saved route has no project placement. The routes were not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { toX: number; linkedProjectId?: string; linkedProjectPlacementY?: number | null }[];
    expect(stored[0]?.toX).toBe(3);
    expect(stored[0]?.linkedProjectId).toBe("p");
    expect(stored[0]?.linkedProjectPlacementY).toBeNull();
  });

  it("names a saved route with no linked site when a site is listed", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("A saved route has no linked site. The routes were not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { toX: number; linkedSiteId?: string }[];
    expect(stored[0]?.toX).toBe(3);
    expect(stored[0]?.linkedSiteId).toBeUndefined();
  });

  it("names a saved route with no site point when a site is listed", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated",
      linkedSiteId: "ground-66",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("A saved route has no site point. The routes were not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { toX: number; linkedSiteId?: string; linkedSiteX?: number }[];
    expect(stored[0]?.toX).toBe(3);
    expect(stored[0]?.linkedSiteId).toBe("ground-66");
    expect(stored[0]?.linkedSiteX).toBeUndefined();
  });

  it("names a saved route whose site is not listed when another site is listed", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated",
      linkedSiteId: "ground-66",
    }]));
    localStorage.setItem("3dmc.site-choices.v1", JSON.stringify({
      limit: null, avoided: ["ground-66"], preferredId: null, requireClassifiedSlope: false,
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("A saved route names a site that is not listed. The routes were not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { toX: number; linkedSiteId?: string }[];
    expect(stored[0]?.toX).toBe(3);
    expect(stored[0]?.linkedSiteId).toBe("ground-66");
  });

  it("names a saved route whose site point differs from the listed site", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated",
      linkedSiteId: "ground-66", linkedSiteX: 4, linkedSiteZ: 0,
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("A saved route has a moved site. The routes were not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { toX: number; linkedSiteX?: number; linkedSiteZ?: number }[];
    expect(stored[0]?.toX).toBe(3);
    expect(stored[0]?.linkedSiteX).toBe(4);
    expect(stored[0]?.linkedSiteZ).toBe(0);
  });

  it("names a saved route whose site point matches the listed site", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated",
      linkedSiteId: "ground-66", linkedSiteX: 0, linkedSiteZ: 0,
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("A saved route matches the listed site. The routes were not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { toX: number; linkedSiteX?: number; linkedSiteZ?: number }[];
    expect(stored[0]?.toX).toBe(3);
    expect(stored[0]?.linkedSiteX).toBe(0);
    expect(stored[0]?.linkedSiteZ).toBe(0);
  });

  it("names a saved route with an end that is not at a listed site", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("A saved route has an end that is not at a listed site. The routes were not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { toX: number; toZ: number }[];
    expect(stored[0]?.toX).toBe(3);
    expect(stored[0]?.toZ).toBe(0);
  });

  it("names a saved route with an end at a listed site", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("A saved route has an end at a listed site. The routes were not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { fromX: number; toX: number }[];
    expect(stored[0]?.fromX).toBe(0);
    expect(stored[0]?.toX).toBe(3);
  });

  it("names a saved route with a waypoint that is not at a listed site", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated",
      waypointX: 4, waypointZ: 0,
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("A saved route has a waypoint that is not at a listed site. The routes were not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { toX: number; waypointX?: number; waypointZ?: number }[];
    expect(stored[0]?.toX).toBe(3);
    expect(stored[0]?.waypointX).toBe(4);
    expect(stored[0]?.waypointZ).toBe(0);
  });

  it("names a saved route with a waypoint at a listed site", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated",
      waypointX: 0, waypointZ: 0,
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("A saved route has a waypoint at a listed site. The routes were not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { toX: number; waypointX?: number; waypointZ?: number }[];
    expect(stored[0]?.toX).toBe(3);
    expect(stored[0]?.waypointX).toBe(0);
    expect(stored[0]?.waypointZ).toBe(0);
  });

  it("names a listed site that no saved route links", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated",
      linkedSiteId: "ground-66",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("A listed site is not linked from a saved route. The routes were not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { toX: number; linkedSiteId?: string }[];
    expect(stored[0]?.toX).toBe(3);
    expect(stored[0]?.linkedSiteId).toBe("ground-66");
  });

  it("names a listed site that a saved route links", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated",
      linkedSiteId: "ground-66",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("A listed site is linked from a saved route. The routes were not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { toX: number; linkedSiteId?: string }[];
    expect(stored[0]?.toX).toBe(3);
    expect(stored[0]?.linkedSiteId).toBe("ground-66");
  });

  it("names a listed site that no saved route end uses", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("A listed site is not at a saved route end. The routes were not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { toX: number; toZ: number }[];
    expect(stored[0]?.toX).toBe(3);
    expect(stored[0]?.toZ).toBe(0);
  });

  it("names a listed site that a saved route end uses", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("A listed site is at a saved route end. The routes were not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { fromX: number; toX: number }[];
    expect(stored[0]?.fromX).toBe(0);
    expect(stored[0]?.toX).toBe(3);
  });

  it("names a listed site that no saved waypoint uses", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("A listed site is not at a saved waypoint. The routes were not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { toX: number; waypointX?: number }[];
    expect(stored[0]?.toX).toBe(3);
    expect(stored[0]?.waypointX).toBeUndefined();
  });

  it("names a listed site that a saved waypoint uses", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated",
      waypointX: 0, waypointZ: 0,
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("A listed site is at a saved waypoint. The routes were not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { toX: number; waypointX?: number; waypointZ?: number }[];
    expect(stored[0]?.toX).toBe(3);
    expect(stored[0]?.waypointX).toBe(0);
    expect(stored[0]?.waypointZ).toBe(0);
  });

  it("names a saved route with no waypoint", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("A saved route has no waypoint. The routes were not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { toX: number; waypointX?: number }[];
    expect(stored[0]?.toX).toBe(3);
    expect(stored[0]?.waypointX).toBeUndefined();
  });

  it("names a saved route with a waypoint", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated",
      waypointX: 1, waypointZ: 0,
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("A saved route has a waypoint. The routes were not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { toX: number; waypointX?: number; waypointZ?: number }[];
    expect(stored[0]?.toX).toBe(3);
    expect(stored[0]?.waypointX).toBe(1);
    expect(stored[0]?.waypointZ).toBe(0);
  });

  it("names a saved route with no kind", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("A saved route has no kind. The routes were not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { toX: number; kind?: string }[];
    expect(stored[0]?.toX).toBe(3);
    expect(stored[0]?.kind).toBeUndefined();
  });

  it("names a saved route with a kind", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated", kind: "road",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("A saved route has a kind. The routes were not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { toX: number; kind?: string }[];
    expect(stored[0]?.toX).toBe(3);
    expect(stored[0]?.kind).toBe("road");
  });

  it("names a saved route with no proposed elevation", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("A saved route has no proposed elevation. The routes were not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { toX: number; proposedY?: number }[];
    expect(stored[0]?.toX).toBe(3);
    expect(stored[0]?.proposedY).toBeUndefined();
  });

  it("names a saved route with no edition when another route has one", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "old",
      name: "Path",
      fromX: 0,
      fromZ: 0,
      toX: 3,
      toZ: 0,
      origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.change(screen.getByLabelText("Route name"), { target: { value: "Also" } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByText("No edition is saved. The saved ends stay.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { name: string; edition?: string; toX: number }[];
    expect(stored.map((route) => route.name)).toEqual(["Path", "Also"]);
    expect(stored[0]?.edition).toBeUndefined();
    expect(stored[0]?.toX).toBe(3);
    expect(stored[1]?.edition).toBe("Java");
    expect(stored[1]?.toX).toBe(3);
  });

  it("names a saved route with no version when another route has one", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "old",
      name: "Path",
      fromX: 0,
      fromZ: 0,
      toX: 3,
      toZ: 0,
      origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.change(screen.getByLabelText("Route name"), { target: { value: "Also" } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByText("No version is saved. The saved ends stay.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { name: string; versionLabel?: string; toX: number }[];
    expect(stored.map((route) => route.name)).toEqual(["Path", "Also"]);
    expect(stored[0]?.versionLabel).toBeUndefined();
    expect(stored[0]?.toX).toBe(3);
    expect(stored[1]?.versionLabel).toBe("1.21.11");
    expect(stored[1]?.toX).toBe(3);
  });

  it("names a saved route with no seed when another route has one", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "old",
      name: "Path",
      fromX: 0,
      fromZ: 0,
      toX: 3,
      toZ: 0,
      origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.change(screen.getByLabelText("Route name"), { target: { value: "Also" } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByText("No seed is saved. The saved ends stay.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { name: string; seed?: string; toX: number }[];
    expect(stored.map((route) => route.name)).toEqual(["Path", "Also"]);
    expect(stored[0]?.seed).toBeUndefined();
    expect(stored[0]?.toX).toBe(3);
    expect(stored[1]?.seed).toBe("847291630");
    expect(stored[1]?.toX).toBe(3);
  });

  it("names a saved route with no dimension when another route has one", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "old",
      name: "Path",
      fromX: 0,
      fromZ: 0,
      toX: 3,
      toZ: 0,
      origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.change(screen.getByLabelText("Route name"), { target: { value: "Also" } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByText("No dimension is saved. The saved ends stay.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { name: string; dimension?: string; toX: number }[];
    expect(stored.map((route) => route.name)).toEqual(["Path", "Also"]);
    expect(stored[0]?.dimension).toBeUndefined();
    expect(stored[0]?.toX).toBe(3);
    expect(stored[1]?.dimension).toBe("Overworld");
    expect(stored[1]?.toX).toBe(3);
  });

  it("names a saved route with no kind when another route has one", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "old",
      name: "Path",
      fromX: 0,
      fromZ: 0,
      toX: 3,
      toZ: 0,
      origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.change(screen.getByLabelText("Route name"), { target: { value: "Also" } });
    fireEvent.change(screen.getByLabelText("Route kind"), { target: { value: "bridge" } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByText("No kind is saved. The saved ends stay.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { name: string; kind?: string; toX: number }[];
    expect(stored.map((route) => route.name)).toEqual(["Path", "Also"]);
    expect(stored[0]?.kind).toBeUndefined();
    expect(stored[0]?.toX).toBe(3);
    expect(stored[1]?.kind).toBe("bridge");
    expect(stored[1]?.toX).toBe(3);
  });

  it("names a saved route with no waypoint when another route has one", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "old",
      name: "Path",
      fromX: 0,
      fromZ: 0,
      toX: 3,
      toZ: 0,
      origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.change(screen.getByLabelText("Route name"), { target: { value: "Also" } });
    fireEvent.change(screen.getByLabelText("Route waypoint X"), { target: { value: "0" } });
    fireEvent.change(screen.getByLabelText("Route waypoint Z"), { target: { value: "4" } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByText("No waypoint is saved. The saved ends stay.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { name: string; waypointX?: number; toX: number }[];
    expect(stored.map((route) => route.name)).toEqual(["Path", "Also"]);
    expect(stored[0]?.waypointX).toBeUndefined();
    expect(stored[0]?.toX).toBe(3);
    expect(stored[1]?.waypointX).toBe(0);
    expect(stored[1]?.toX).toBe(3);
  });

  it("names a saved route with no proposed elevation when another route has one", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "old",
      name: "Path",
      fromX: 0,
      fromZ: 0,
      toX: 3,
      toZ: 0,
      origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.change(screen.getByLabelText("Route name"), { target: { value: "Also" } });
    fireEvent.change(screen.getByLabelText("Route proposed Y"), { target: { value: "70" } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByText("No proposed elevation is saved. The saved ends stay. Ground elevation stays unknown.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { name: string; proposedY?: number; toX: number }[];
    expect(stored.map((route) => route.name)).toEqual(["Path", "Also"]);
    expect(stored[0]?.proposedY).toBeUndefined();
    expect(stored[0]?.toX).toBe(3);
    expect(stored[1]?.proposedY).toBe(70);
    expect(stored[1]?.toX).toBe(3);
  });

  it("names a saved route with a linked site and no saved point when another route has a point", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "old",
      name: "Path",
      fromX: 0,
      fromZ: 0,
      toX: 3,
      toZ: 0,
      origin: "simulated",
      linkedSiteId: "ground-66",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.change(screen.getByLabelText("Route name"), { target: { value: "Also" } });
    fireEvent.change(screen.getByLabelText("Linked site"), { target: { value: "ground-66" } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByText("No linked site point is saved. The saved ends stay.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { name: string; linkedSiteId?: string; linkedSiteX?: number; toX: number }[];
    expect(stored.map((route) => route.name)).toEqual(["Path", "Also"]);
    expect(stored[0]?.linkedSiteId).toBe("ground-66");
    expect(stored[0]?.linkedSiteX).toBeUndefined();
    expect(stored[0]?.toX).toBe(3);
    expect(stored[1]?.linkedSiteX).toBe(0);
    expect(stored[1]?.toX).toBe(3);
  });

  it("names different saved site points in a horizontal length comparison", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([
      { id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated", linkedSiteId: "ground-66", linkedSiteX: 0, linkedSiteZ: 0 },
      { id: "b", name: "Also", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated", linkedSiteId: "ground-66", linkedSiteX: 1, linkedSiteZ: 0 },
    ]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("Path and Also have the same horizontal length. The saved linked site points differ. The saved site points are not all on an end. Construction effort is unknown.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]")).toEqual([
      expect.objectContaining({ name: "Path", linkedSiteX: 0, toX: 3 }),
      expect.objectContaining({ name: "Also", linkedSiteX: 1, toX: 3 }),
    ]);
  });

  it("names different linked project placements in a horizontal length comparison", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([
      { id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated", linkedProjectId: "p1", linkedProjectPlacementY: 70 },
      { id: "b", name: "Also", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated", linkedProjectId: "p1", linkedProjectPlacementY: null },
    ]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("Path and Also have the same horizontal length. The saved linked project placements differ. Construction effort is unknown.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { name: string; linkedProjectPlacementY: number | null; toX: number }[];
    expect(stored.map((route) => route.name)).toEqual(["Path", "Also"]);
    expect(stored[0]?.linkedProjectPlacementY).toBe(70);
    expect(stored[1]?.linkedProjectPlacementY).toBeNull();
    expect(stored.every((route) => route.toX === 3)).toBe(true);
  });

  it("names saved routes that do not all use the same ends", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([
      { id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated" },
      { id: "b", name: "Also", fromX: 1, fromZ: 0, toX: 4, toZ: 0, origin: "simulated" },
    ]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("Path and Also have the same horizontal length. The saved ends differ. Construction effort is unknown.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { name: string; fromX: number; toX: number }[];
    expect(stored.map((route) => route.name)).toEqual(["Path", "Also"]);
    expect(stored[0]?.fromX).toBe(0);
    expect(stored[1]?.fromX).toBe(1);
    expect(stored[0]?.toX).toBe(3);
    expect(stored[1]?.toX).toBe(4);
  });

  it("names a saved route that uses the measured ends", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a",
      name: "Path",
      fromX: 0,
      fromZ: 0,
      toX: 3,
      toZ: 0,
      origin: "simulated",
    }]));
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({ fromX: 0, fromZ: 0, toX: 3, toZ: 0 }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("Path uses these ends. The distance was not recalculated.")).toBeTruthy();
    expect(screen.getByText("Distance 3")).toBeTruthy();
    const routes = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { name: string; toX: number }[];
    const measure = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as { toX: number };
    expect(routes.map((route) => route.name)).toEqual(["Path"]);
    expect(routes[0]?.toX).toBe(3);
    expect(measure.toX).toBe(3);
  });

  it("names a saved marker at the measured waypoint", () => {
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([{
      id: "m",
      name: "Camp",
      x: 0,
      z: 4,
      origin: "simulated",
    }]));
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 3, toZ: 0, waypointX: 0, waypointZ: 4,
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("Camp is at the measured waypoint. The marker was not moved.")).toBeTruthy();
    expect(screen.getByText("Distance 9. Includes one waypoint.")).toBeTruthy();
    const storedMarkers = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { x: number; z: number }[];
    const measure = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as { waypointZ: number };
    expect(storedMarkers[0]?.z).toBe(4);
    expect(measure.waypointZ).toBe(4);
  });

  it("names a saved route that uses the measured waypoint", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a",
      name: "Path",
      fromX: 0,
      fromZ: 0,
      toX: 3,
      toZ: 0,
      waypointX: 0,
      waypointZ: 4,
      origin: "simulated",
    }]));
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 3, toZ: 0, waypointX: 0, waypointZ: 4,
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("Path uses this waypoint. The distance was not recalculated.")).toBeTruthy();
    expect(screen.getByText("Distance 9. Includes one waypoint.")).toBeTruthy();
    const storedRoutes = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { waypointZ: number }[];
    const measure = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as { waypointZ: number };
    expect(storedRoutes[0]?.waypointZ).toBe(4);
    expect(measure.waypointZ).toBe(4);
  });

  it("names a saved site point at the measured waypoint", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a",
      name: "Path",
      fromX: 0,
      fromZ: 0,
      toX: 3,
      toZ: 0,
      linkedSiteId: "ground-66",
      linkedSiteX: 0,
      linkedSiteZ: 4,
      origin: "simulated",
    }]));
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 3, toZ: 0, waypointX: 0, waypointZ: 4,
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("Path has a saved site point at the measured waypoint. The site point was not moved.")).toBeTruthy();
    expect(screen.getByText("Distance 9. Includes one waypoint.")).toBeTruthy();
    const storedRoutes = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { linkedSiteZ: number }[];
    const measure = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as { waypointZ: number };
    expect(storedRoutes[0]?.linkedSiteZ).toBe(4);
    expect(measure.waypointZ).toBe(4);
  });

  it("names a saved route end at the measured waypoint", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a",
      name: "Path",
      fromX: 0,
      fromZ: 0,
      toX: 3,
      toZ: 0,
      origin: "simulated",
    }]));
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 1, fromZ: 0, toX: 4, toZ: 0, waypointX: 0, waypointZ: 0,
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("Path has an end at the measured waypoint. The distance was not recalculated.")).toBeTruthy();
    expect(screen.getByText("Distance 5. Includes one waypoint.")).toBeTruthy();
    const storedRoutes = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { fromX: number }[];
    const measure = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as { waypointX: number; toX: number };
    expect(storedRoutes[0]?.fromX).toBe(0);
    expect(measure.waypointX).toBe(0);
    expect(measure.toX).toBe(4);
  });

  it("names a saved route waypoint at a measured end", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a",
      name: "Path",
      fromX: 0,
      fromZ: 0,
      toX: 3,
      toZ: 0,
      waypointX: 0,
      waypointZ: 4,
      origin: "simulated",
    }]));
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({ fromX: 0, fromZ: 4, toX: 0, toZ: 0 }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("Path has a waypoint at a measured end. The distance was not recalculated.")).toBeTruthy();
    expect(screen.getByText("Distance 4")).toBeTruthy();
    const storedRoutes = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { waypointZ: number }[];
    const measure = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as { fromZ: number };
    expect(storedRoutes[0]?.waypointZ).toBe(4);
    expect(measure.fromZ).toBe(4);
  });

  it("names a saved site point at a measured end", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a",
      name: "Path",
      fromX: 0,
      fromZ: 0,
      toX: 3,
      toZ: 0,
      linkedSiteId: "ground-66",
      linkedSiteX: 0,
      linkedSiteZ: 0,
      origin: "simulated",
    }]));
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({ fromX: 0, fromZ: 0, toX: 3, toZ: 0 }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("Path has a saved site point at a measured end. The site point was not moved.")).toBeTruthy();
    expect(screen.getByText("Distance 3")).toBeTruthy();
    const storedRoutes = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { linkedSiteX: number; linkedSiteZ: number }[];
    const measure = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as { toX: number };
    expect(storedRoutes[0]?.linkedSiteX).toBe(0);
    expect(storedRoutes[0]?.linkedSiteZ).toBe(0);
    expect(measure.toX).toBe(3);
  });

  it("names a measured elevation that differs from the linked project placement", () => {
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 3, toZ: 0, proposedY: 80,
      linkedProjectId: "p", linkedProjectPlacementY: 70,
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("The saved proposed elevation differs from the linked project placement. The distance was not recalculated.")).toBeTruthy();
    expect(screen.getByText("Distance 3")).toBeTruthy();
    const measure = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as { proposedY: number; linkedProjectPlacementY: number };
    expect(measure.proposedY).toBe(80);
    expect(measure.linkedProjectPlacementY).toBe(70);
  });

  it("names a measured elevation that matches the linked project placement", () => {
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 3, toZ: 0, proposedY: 70,
      linkedProjectId: "p", linkedProjectPlacementY: 70,
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("The saved proposed elevation matches the linked project placement. The distance was not recalculated.")).toBeTruthy();
    expect(screen.getByText("Distance 3")).toBeTruthy();
    const measure = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as { proposedY: number; linkedProjectPlacementY: number };
    expect(measure.proposedY).toBe(70);
    expect(measure.linkedProjectPlacementY).toBe(70);
  });

  it("names a saved waypoint at a measured end", () => {
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 3, toZ: 0, waypointX: 0, waypointZ: 0,
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("The saved waypoint is at an end. The distance was not recalculated.")).toBeTruthy();
    expect(screen.getByText("Distance 3. Includes one waypoint.")).toBeTruthy();
    const measure = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as { waypointX: number; toX: number };
    expect(measure.waypointX).toBe(0);
    expect(measure.toX).toBe(3);
  });

  it("names a measurement whose ends match and whose waypoint leaves that point", () => {
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 0, toZ: 0, waypointX: 1, waypointZ: 0,
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("The ends are the same point. The waypoint leaves that point. The distance was not recalculated.")).toBeTruthy();
    expect(screen.getByText("Distance 2. Includes one waypoint.")).toBeTruthy();
    expect(screen.queryByText("The ends are the same point. This is not a path.")).toBeNull();
    const measure = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as { toX: number; waypointX: number };
    expect(measure.toX).toBe(0);
    expect(measure.waypointX).toBe(1);
  });

  it("names a saved marker at a saved route end", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a",
      name: "Path",
      fromX: 0,
      fromZ: 0,
      toX: 3,
      toZ: 0,
      origin: "simulated",
    }]));
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([{
      id: "m",
      name: "Camp",
      x: 0,
      z: 0,
      origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    expect(screen.getByText("Camp is at a saved route end. The marker was not moved.")).toBeTruthy();
    const markers = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { x: number; z: number }[];
    const routes = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { toX: number }[];
    expect(markers[0]?.x).toBe(0);
    expect(markers[0]?.z).toBe(0);
    expect(routes[0]?.toX).toBe(3);
  });

  it("names a saved marker at a saved waypoint", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a",
      name: "Path",
      fromX: 0,
      fromZ: 0,
      toX: 3,
      toZ: 0,
      waypointX: 0,
      waypointZ: 4,
      origin: "simulated",
    }]));
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([{
      id: "m",
      name: "Camp",
      x: 0,
      z: 4,
      origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    expect(screen.getByText("Camp is at a saved waypoint. The marker was not moved.")).toBeTruthy();
    const storedMarkers = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { x: number; z: number }[];
    const storedRoutes = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { waypointZ: number }[];
    expect(storedMarkers[0]?.x).toBe(0);
    expect(storedMarkers[0]?.z).toBe(4);
    expect(storedRoutes[0]?.waypointZ).toBe(4);
  });

  it("names a saved marker at a saved site point", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a",
      name: "Path",
      fromX: 0,
      fromZ: 0,
      toX: 3,
      toZ: 0,
      linkedSiteId: "ground-66",
      linkedSiteX: 1,
      linkedSiteZ: 2,
      origin: "simulated",
    }]));
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([{
      id: "m",
      name: "Camp",
      x: 1,
      z: 2,
      origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    expect(screen.getByText("Camp is at a saved site point. The marker was not moved.")).toBeTruthy();
    const storedMarkers = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { x: number; z: number }[];
    const storedRoutes = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { linkedSiteX: number; linkedSiteZ: number }[];
    expect(storedMarkers[0]?.x).toBe(1);
    expect(storedMarkers[0]?.z).toBe(2);
    expect(storedRoutes[0]?.linkedSiteX).toBe(1);
    expect(storedRoutes[0]?.linkedSiteZ).toBe(2);
  });

  it("names a saved site point at a route end", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a",
      name: "Path",
      fromX: 0,
      fromZ: 0,
      toX: 3,
      toZ: 0,
      linkedSiteId: "ground-66",
      linkedSiteX: 3,
      linkedSiteZ: 0,
      origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("The saved site point is at an end. The site point was not moved.")).toBeTruthy();
    const storedRoutes = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { linkedSiteX: number; toX: number }[];
    expect(storedRoutes[0]?.linkedSiteX).toBe(3);
    expect(storedRoutes[0]?.toX).toBe(3);
  });

  it("names a saved site point at a waypoint", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a",
      name: "Path",
      fromX: 0,
      fromZ: 0,
      toX: 3,
      toZ: 0,
      waypointX: 0,
      waypointZ: 4,
      linkedSiteId: "ground-66",
      linkedSiteX: 0,
      linkedSiteZ: 4,
      origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("The saved site point is at the waypoint. The site point was not moved.")).toBeTruthy();
    const storedRoutes = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { linkedSiteZ: number; waypointZ: number }[];
    expect(storedRoutes[0]?.linkedSiteZ).toBe(4);
    expect(storedRoutes[0]?.waypointZ).toBe(4);
  });

  it("names a saved waypoint at a route end", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a",
      name: "Path",
      fromX: 0,
      fromZ: 0,
      toX: 3,
      toZ: 0,
      waypointX: 3,
      waypointZ: 0,
      origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("The saved waypoint is at an end. The length was not recalculated.")).toBeTruthy();
    const storedRoutes = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { waypointX: number; toX: number }[];
    expect(storedRoutes[0]?.waypointX).toBe(3);
    expect(storedRoutes[0]?.toX).toBe(3);
  });

  it("names a route whose ends match and whose waypoint leaves that point", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a",
      name: "Path",
      fromX: 0,
      fromZ: 0,
      toX: 0,
      toZ: 0,
      waypointX: 1,
      waypointZ: 0,
      origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("The ends are the same point. The waypoint leaves that point. The length was not recalculated.")).toBeTruthy();
    expect(screen.getByText("Path: length 2. Includes one waypoint. Elevation unknown.")).toBeTruthy();
    expect(screen.queryByText(/Infeasible link/)).toBeNull();
    const storedRoutes = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { toX: number; waypointX: number }[];
    expect(storedRoutes[0]?.toX).toBe(0);
    expect(storedRoutes[0]?.waypointX).toBe(1);
  });

  it("names saved waypoints that are not all on an end", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([
      { id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, waypointX: 0, waypointZ: 0, origin: "simulated" },
      { id: "b", name: "Also", fromX: 0, fromZ: 0, toX: 3, toZ: 0, waypointX: 1, waypointZ: 0, origin: "simulated" },
    ]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("Path and Also have the same horizontal length. The saved waypoints differ. The saved waypoints are not all on an end. Construction effort is unknown.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { waypointX: number }[];
    expect(stored.map((route) => route.waypointX)).toEqual([0, 1]);
  });

  it("names saved site points that are not all on an end", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([
      { id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, linkedSiteId: "ground-66", linkedSiteX: 0, linkedSiteZ: 0, origin: "simulated" },
      { id: "b", name: "Also", fromX: 0, fromZ: 0, toX: 3, toZ: 0, linkedSiteId: "ground-66", linkedSiteX: 1, linkedSiteZ: 2, origin: "simulated" },
    ]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("Path and Also have the same horizontal length. The saved linked site points differ. The saved site points are not all on an end. Construction effort is unknown.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { linkedSiteX: number }[];
    expect(stored.map((route) => route.linkedSiteX)).toEqual([0, 1]);
  });

  it("names saved site points that are not all at the waypoint", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([
      { id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, linkedSiteId: "ground-66", linkedSiteX: 1, linkedSiteZ: 0, waypointX: 1, waypointZ: 0, origin: "simulated" },
      { id: "b", name: "Also", fromX: 0, fromZ: 0, toX: 3, toZ: 0, linkedSiteId: "ground-66", linkedSiteX: 2, linkedSiteZ: 0, waypointX: 1, waypointZ: 0, origin: "simulated" },
    ]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("Path and Also have the same horizontal length. The saved linked site points differ. The saved site points are not all at the waypoint. Construction effort is unknown.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { linkedSiteX: number; waypointX: number }[];
    expect(stored.map((route) => route.linkedSiteX)).toEqual([1, 2]);
    expect(stored.map((route) => route.waypointX)).toEqual([1, 1]);
  });

  it("names saved elevations that are not all the same as their project placements", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([
      { id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, linkedProjectId: "p", linkedProjectPlacementY: 70, proposedY: 70, origin: "simulated" },
      { id: "b", name: "Also", fromX: 0, fromZ: 0, toX: 3, toZ: 0, linkedProjectId: "p", linkedProjectPlacementY: 70, proposedY: 80, origin: "simulated" },
    ]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("Path and Also have the same horizontal length. The saved proposed elevations differ. Ground elevation stays unknown. The saved proposed elevations are not all the same as their project placements. Construction effort is unknown.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { proposedY: number }[];
    expect(stored.map((route) => route.proposedY)).toEqual([70, 80]);
  });

  it("names a route whose linked project is also linked from a marker", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, linkedProjectId: "p", origin: "simulated",
    }]));
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([
      { id: "m", name: "Camp", x: 12, z: -4, origin: "simulated", linkedProjectId: "p" },
    ]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("The linked project is also linked from a marker. The route was not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { linkedProjectId?: string; toX: number }[];
    expect(stored[0]?.linkedProjectId).toBe("p");
    expect(stored[0]?.toX).toBe(3);
  });

  it("names a route whose linked project is not linked from a saved marker", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, linkedProjectId: "p", origin: "simulated",
    }]));
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([
      { id: "m", name: "Camp", x: 12, z: -4, origin: "simulated", linkedProjectId: "q" },
    ]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("The linked project is not linked from a saved marker. The route was not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { linkedProjectId?: string; toX: number }[];
    expect(stored[0]?.linkedProjectId).toBe("p");
    expect(stored[0]?.toX).toBe(3);
  });

  it("names a route whose linked project is also linked from the measurement", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, linkedProjectId: "p", origin: "simulated",
    }]));
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 4, toZ: 0, linkedProjectId: "p",
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("The linked project is also linked from the measurement. The route was not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { linkedProjectId?: string; toX: number }[];
    expect(stored[0]?.linkedProjectId).toBe("p");
    expect(stored[0]?.toX).toBe(3);
  });

  it("names a route whose linked project is not the measurement project", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, linkedProjectId: "p", origin: "simulated",
    }]));
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 4, toZ: 0, linkedProjectId: "q",
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("The linked project is not the measurement project. The route was not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { linkedProjectId?: string; toX: number }[];
    expect(stored[0]?.linkedProjectId).toBe("p");
    expect(stored[0]?.toX).toBe(3);
  });

  it("names saved projects that are not all the measurement project", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([
      { id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, linkedProjectId: "p", origin: "simulated" },
      { id: "b", name: "Also", fromX: 0, fromZ: 0, toX: 3, toZ: 0, linkedProjectId: "q", origin: "simulated" },
    ]));
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 4, toZ: 0, linkedProjectId: "p",
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("Path and Also have the same horizontal length. The saved linked projects differ. The saved linked projects are not all the measurement project. Construction effort is unknown.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { linkedProjectId?: string }[];
    expect(stored.map((route) => route.linkedProjectId)).toEqual(["p", "q"]);
  });

  it("names saved route projects that are not all linked from a marker", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([
      { id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, linkedProjectId: "p", origin: "simulated" },
      { id: "b", name: "Also", fromX: 0, fromZ: 0, toX: 3, toZ: 0, linkedProjectId: "q", origin: "simulated" },
    ]));
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([
      { id: "m", name: "Camp", x: 12, z: -4, origin: "simulated", linkedProjectId: "p" },
    ]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("Path and Also have the same horizontal length. The saved linked projects differ. The saved linked projects are not all linked from a marker. Construction effort is unknown.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { linkedProjectId?: string }[];
    expect(stored.map((route) => route.linkedProjectId)).toEqual(["p", "q"]);
  });

  it("names a measurement whose linked project is also linked from a marker", () => {
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 3, toZ: 0, linkedProjectId: "p",
    }));
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([
      { id: "m", name: "Camp", x: 12, z: -4, origin: "simulated", linkedProjectId: "p" },
    ]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("The linked project is also linked from a marker. The distance was not recalculated.")).toBeTruthy();
    const measure = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as { linkedProjectId?: string; toX: number };
    expect(measure.linkedProjectId).toBe("p");
    expect(measure.toX).toBe(3);
  });

  it("names a measurement whose linked project is not linked from a saved route", () => {
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 3, toZ: 0, linkedProjectId: "p",
    }));
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([
      { id: "r", name: "Path", fromX: 0, fromZ: 0, toX: 4, toZ: 0, linkedProjectId: "q", origin: "simulated" },
    ]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("The linked project is not linked from a saved route. The distance was not recalculated.")).toBeTruthy();
    const measure = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as { linkedProjectId?: string; toX: number };
    expect(measure.linkedProjectId).toBe("p");
    expect(measure.toX).toBe(3);
  });

  it("names a measurement whose linked project is not linked from a saved marker", () => {
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 3, toZ: 0, linkedProjectId: "p",
    }));
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([
      { id: "m", name: "Camp", x: 12, z: -4, origin: "simulated", linkedProjectId: "q" },
    ]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("The linked project is not linked from a saved marker. The distance was not recalculated.")).toBeTruthy();
    const measure = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as { linkedProjectId?: string; toX: number };
    expect(measure.linkedProjectId).toBe("p");
    expect(measure.toX).toBe(3);
  });

  it("names a measurement with no linked project when a local project exists", () => {
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 3, toZ: 0,
    }));
    localStorage.setItem("3dmc.projects.v1", JSON.stringify([
      { id: "p", name: "Lookout", seed: "847291630", dimension: "Overworld", origin: "simulated" },
    ]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("No linked project is saved. The distance was not recalculated.")).toBeTruthy();
    const measure = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as { linkedProjectId?: string; toX: number };
    expect(measure.linkedProjectId).toBeUndefined();
    expect(measure.toX).toBe(3);
  });

  it("names a measurement with no project placement when an elevation is applied", () => {
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 3, toZ: 0, linkedProjectId: "p", linkedProjectPlacementY: null,
    }));
    localStorage.setItem("3dmc.placement-override.v1", JSON.stringify({ placementY: 70 }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("No project placement is saved. The distance was not recalculated.")).toBeTruthy();
    const measure = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as { toX: number; linkedProjectId?: string; linkedProjectPlacementY?: number | null };
    expect(measure.toX).toBe(3);
    expect(measure.linkedProjectId).toBe("p");
    expect(measure.linkedProjectPlacementY).toBeNull();
  });

  it("names a saved measurement with an end that is not at a listed site", () => {
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 3, toZ: 0,
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("A saved measurement has an end that is not at a listed site. The distance was not recalculated.")).toBeTruthy();
    const measure = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as { toX: number; toZ: number };
    expect(measure.toX).toBe(3);
    expect(measure.toZ).toBe(0);
  });

  it("names a saved measurement with an end at a listed site", () => {
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 3, toZ: 0,
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("A saved measurement has an end at a listed site. The distance was not recalculated.")).toBeTruthy();
    const measure = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as { fromX: number; toX: number };
    expect(measure.fromX).toBe(0);
    expect(measure.toX).toBe(3);
  });

  it("names a listed site that no measured end uses", () => {
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 3, toZ: 0,
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("A listed site is not at a measured end. The distance was not recalculated.")).toBeTruthy();
    const measure = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as { toX: number; toZ: number };
    expect(measure.toX).toBe(3);
    expect(measure.toZ).toBe(0);
  });

  it("names a listed site that a measured end uses", () => {
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 3, toZ: 0,
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("A listed site is at a measured end. The distance was not recalculated.")).toBeTruthy();
    const measure = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as { fromX: number; toX: number };
    expect(measure.fromX).toBe(0);
    expect(measure.toX).toBe(3);
  });

  it("names a listed site that no measured waypoint uses", () => {
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 3, toZ: 0,
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("A listed site is not at a measured waypoint. The distance was not recalculated.")).toBeTruthy();
    const measure = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as { toX: number; waypointX?: number };
    expect(measure.toX).toBe(3);
    expect(measure.waypointX).toBeUndefined();
  });

  it("names a listed site that a measured waypoint uses", () => {
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 12, fromZ: -4, toX: 15, toZ: -4, waypointX: 0, waypointZ: 0,
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("A listed site is at a measured waypoint. The distance was not recalculated.")).toBeTruthy();
    const measure = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as { toX: number; waypointX?: number; waypointZ?: number };
    expect(measure.toX).toBe(15);
    expect(measure.waypointX).toBe(0);
    expect(measure.waypointZ).toBe(0);
  });

  it("names a saved measurement with a waypoint that is not at a listed site", () => {
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 3, toZ: 0, waypointX: 4, waypointZ: 0,
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("A saved measurement has a waypoint that is not at a listed site. The distance was not recalculated.")).toBeTruthy();
    const measure = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as { toX: number; waypointX?: number; waypointZ?: number };
    expect(measure.waypointX).toBe(4);
    expect(measure.waypointZ).toBe(0);
    expect(measure.toX).toBe(3);
  });

  it("names a saved measurement with a waypoint at a listed site", () => {
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 3, toZ: 0, waypointX: 0, waypointZ: 0,
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("A saved measurement has a waypoint at a listed site. The distance was not recalculated.")).toBeTruthy();
    const measure = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as { toX: number; waypointX?: number; waypointZ?: number };
    expect(measure.waypointX).toBe(0);
    expect(measure.waypointZ).toBe(0);
    expect(measure.toX).toBe(3);
  });

  it("names a measurement with no version when the workspace has a version", () => {
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 3, toZ: 0,
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("No version is saved. The distance was not recalculated.")).toBeTruthy();
    const measure = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as { versionLabel?: string; toX: number };
    expect(measure.versionLabel).toBeUndefined();
    expect(measure.toX).toBe(3);
  });

  it("names a measurement with no edition when the workspace has an edition", () => {
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 3, toZ: 0,
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("No edition is saved. The distance was not recalculated.")).toBeTruthy();
    const measure = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as { edition?: string; toX: number };
    expect(measure.edition).toBeUndefined();
    expect(measure.toX).toBe(3);
  });

  it("names a measurement with no seed when the workspace has a seed", () => {
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 3, toZ: 0,
    }));
    render(<App />);
    fireEvent.change(screen.getByLabelText("Seed"), { target: { value: "1" } });
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("No seed is saved. The distance was not recalculated.")).toBeTruthy();
    const measure = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as { seed?: string; toX: number };
    expect(measure.seed).toBeUndefined();
    expect(measure.toX).toBe(3);
  });

  it("names a measurement with no dimension when the workspace has a dimension", () => {
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 3, toZ: 0,
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("No dimension is saved. The distance was not recalculated.")).toBeTruthy();
    const measure = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as { dimension?: string; toX: number };
    expect(measure.dimension).toBeUndefined();
    expect(measure.toX).toBe(3);
  });

  it("names a measurement with no waypoint", () => {
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 3, toZ: 0,
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("No waypoint is saved. The distance was not recalculated.")).toBeTruthy();
    const measure = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as { toX: number; waypointX?: number };
    expect(measure.toX).toBe(3);
    expect(measure.waypointX).toBeUndefined();
  });

  it("names a measurement with a waypoint", () => {
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 3, toZ: 0, waypointX: 1, waypointZ: 0,
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("A waypoint is saved. The distance was not recalculated.")).toBeTruthy();
    const measure = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as { toX: number; waypointX?: number; waypointZ?: number };
    expect(measure.toX).toBe(3);
    expect(measure.waypointX).toBe(1);
    expect(measure.waypointZ).toBe(0);
  });

  it("names a marker whose linked project is also linked from a route", () => {
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([
      { id: "m", name: "Camp", x: 12, z: -4, origin: "simulated", linkedProjectId: "p" },
    ]));
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([
      { id: "r", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, linkedProjectId: "p", origin: "simulated" },
    ]));
    localStorage.setItem("3dmc.projects.v1", JSON.stringify([
      { id: "p", name: "Lookout", seed: "847291630", dimension: "Overworld", origin: "simulated" },
    ]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    expect(screen.getByText("The linked project is also linked from a route. The marker was not moved.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { x: number; linkedProjectId?: string }[];
    expect(stored[0]?.x).toBe(12);
    expect(stored[0]?.linkedProjectId).toBe("p");
  });

  it("names a marker whose linked project is not linked from a saved route", () => {
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([
      { id: "m", name: "Camp", x: 12, z: -4, origin: "simulated", linkedProjectId: "p" },
    ]));
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([
      { id: "r", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, linkedProjectId: "q", origin: "simulated" },
    ]));
    localStorage.setItem("3dmc.projects.v1", JSON.stringify([
      { id: "p", name: "Lookout", seed: "847291630", dimension: "Overworld", origin: "simulated" },
    ]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    expect(screen.getByText("The linked project is not linked from a saved route. The marker was not moved.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { x: number; linkedProjectId?: string }[];
    expect(stored[0]?.x).toBe(12);
    expect(stored[0]?.linkedProjectId).toBe("p");
  });

  it("names a marker whose linked project is also linked from the measurement", () => {
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([
      { id: "m", name: "Camp", x: 12, z: -4, origin: "simulated", linkedProjectId: "p" },
    ]));
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 3, toZ: 0, linkedProjectId: "p",
    }));
    localStorage.setItem("3dmc.projects.v1", JSON.stringify([
      { id: "p", name: "Lookout", seed: "847291630", dimension: "Overworld", origin: "simulated" },
    ]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    expect(screen.getByText("The linked project is also linked from the measurement. The marker was not moved.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { x: number; linkedProjectId?: string }[];
    expect(stored[0]?.x).toBe(12);
    expect(stored[0]?.linkedProjectId).toBe("p");
  });

  it("names a marker whose linked project is not the measurement project", () => {
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([
      { id: "m", name: "Camp", x: 12, z: -4, origin: "simulated", linkedProjectId: "p" },
    ]));
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 3, toZ: 0, linkedProjectId: "q",
    }));
    localStorage.setItem("3dmc.projects.v1", JSON.stringify([
      { id: "p", name: "Lookout", seed: "847291630", dimension: "Overworld", origin: "simulated" },
    ]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    expect(screen.getByText("The linked project is not the measurement project. The marker was not moved.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { x: number; linkedProjectId?: string }[];
    expect(stored[0]?.x).toBe(12);
    expect(stored[0]?.linkedProjectId).toBe("p");
  });

  it("names saved marker projects that are not all the measurement project", () => {
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([
      { id: "a", name: "Camp", x: 12, z: -4, origin: "simulated", linkedProjectId: "p" },
      { id: "b", name: "Also", x: 1, z: 0, origin: "simulated", linkedProjectId: "q" },
    ]));
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 3, toZ: 0, linkedProjectId: "p",
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    expect(screen.getByText("The saved linked projects are not all the measurement project. The markers were not moved.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { linkedProjectId?: string; x: number }[];
    expect(stored.map((marker) => marker.linkedProjectId)).toEqual(["p", "q"]);
    expect(stored[0]?.x).toBe(12);
    expect(stored[1]?.x).toBe(1);
  });

  it("names saved marker projects that are not all linked from a route", () => {
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([
      { id: "a", name: "Camp", x: 12, z: -4, origin: "simulated", linkedProjectId: "p" },
      { id: "b", name: "Also", x: 1, z: 0, origin: "simulated", linkedProjectId: "q" },
    ]));
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([
      { id: "r", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, linkedProjectId: "p", origin: "simulated" },
    ]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    expect(screen.getByText("The saved linked projects are not all linked from a route. The markers were not moved.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { linkedProjectId?: string; x: number }[];
    expect(stored.map((marker) => marker.linkedProjectId)).toEqual(["p", "q"]);
    expect(stored[0]?.x).toBe(12);
    expect(stored[1]?.x).toBe(1);
  });

  it("names a proposed elevation that differs from the linked project placement", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a",
      name: "Path",
      fromX: 0,
      fromZ: 0,
      toX: 3,
      toZ: 0,
      linkedProjectId: "p",
      linkedProjectPlacementY: 70,
      proposedY: 80,
      origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("The saved proposed elevation differs from the linked project placement. The route was not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { proposedY: number; linkedProjectPlacementY: number }[];
    expect(stored[0]?.proposedY).toBe(80);
    expect(stored[0]?.linkedProjectPlacementY).toBe(70);
  });

  it("names a proposed elevation that matches the linked project placement", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([{
      id: "a",
      name: "Path",
      fromX: 0,
      fromZ: 0,
      toX: 3,
      toZ: 0,
      linkedProjectId: "p",
      linkedProjectPlacementY: 70,
      proposedY: 70,
      origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("The saved proposed elevation matches the linked project placement. The route was not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { proposedY: number; linkedProjectPlacementY: number }[];
    expect(stored[0]?.proposedY).toBe(70);
    expect(stored[0]?.linkedProjectPlacementY).toBe(70);
  });

  it("names a saved marker at a measured end", () => {
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([{
      id: "m",
      name: "Camp",
      x: 0,
      z: 0,
      origin: "simulated",
    }]));
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({ fromX: 0, fromZ: 0, toX: 3, toZ: 0 }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("Camp is at a measured end. The marker was not moved.")).toBeTruthy();
    expect(screen.getByText("Distance 3")).toBeTruthy();
    const storedMarkers = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { x: number; z: number }[];
    const measure = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as { toX: number };
    expect(storedMarkers[0]?.x).toBe(0);
    expect(storedMarkers[0]?.z).toBe(0);
    expect(measure.toX).toBe(3);
  });

  it("names a saved route with a project and no placement when another route has one", () => {
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([
      { id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated", linkedProjectId: "p1", linkedProjectPlacementY: null },
      { id: "b", name: "Also", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated", linkedProjectId: "p1", linkedProjectPlacementY: 70 },
    ]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("No project placement is saved. The saved ends stay.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { name: string; toX: number; linkedProjectPlacementY: number | null }[];
    expect(stored.map((route) => route.name)).toEqual(["Path", "Also"]);
    expect(stored[0]?.linkedProjectPlacementY).toBeNull();
    expect(stored[1]?.linkedProjectPlacementY).toBe(70);
    expect(stored.every((route) => route.toX === 3)).toBe(true);
  });

  it("numbers a repeated route name on its controls", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByRole("button", { name: "Edit Path 1" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Edit Path 2" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Copy Path 1 metadata" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Delete Path 2" })).toBeTruthy();
    expect(screen.getByText("Path 1: length 3. Elevation unknown.")).toBeTruthy();
    expect(screen.getByText("Path 2: length 3. Elevation unknown.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Delete Path 1" }));
    expect(screen.getByText("Path: length 3. Elevation unknown.")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Delete Path" })).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Delete Path 2" })).toBeNull();
  });

  it("names the line being placed and hides it in another tool", () => {
    render(<App />);
    expect(screen.queryByText("Placing a measurement on the map from 0, 0 to 3, 4. Horizontal. Not a path through the world.")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("Placing a measurement on the map from 0, 0 to 3, 4. Horizontal. Not a path through the world.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.queryByText("Placing a measurement on the map from 0, 0 to 3, 4. Horizontal. Not a path through the world.")).toBeNull();
    expect(screen.getByText("Placing a route on the map: Path, 0, 0 to 3, 0. Horizontal. Not a built route.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Route kind"), { target: { value: "tunnel" } });
    fireEvent.change(screen.getByLabelText("Route name"), { target: { value: "Span" } });
    expect(screen.getByText("Placing a route on the map: Span, tunnel, 0, 0 to 3, 0. Horizontal. Not a built route.")).toBeTruthy();
  });

  it("uses the dialog kind on the route being placed", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.change(screen.getByLabelText("Route kind"), { target: { value: "road" } });
    expect(screen.getByText("Placing a route on the map: Path, road, 0, 0 to 3, 0. Horizontal. Not a built route.")).toBeTruthy();
    const map = screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" });
    fireEvent.contextMenu(map, { clientX: 0, clientY: 0 });
    fireEvent.contextMenu(map, { clientX: 1, clientY: 0 });
    expect(screen.getByText("Placing a route on the map: Path, 0, 0 to 16, 0. Horizontal. Not a built route.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Route dialog kind"), { target: { value: "bridge" } });
    expect(screen.getByText("Placing a route on the map: Path, bridge, 0, 0 to 16, 0. Horizontal. Not a built route.")).toBeTruthy();
    const dialog = document.getElementById("route-dialog-title")?.closest("dialog");
    const cancel = dialog?.querySelector("button[type='button']");
    if (!(cancel instanceof HTMLButtonElement)) throw new Error("missing route cancel");
    fireEvent.click(cancel);
    expect(screen.getByText("Placing a route on the map: Path, road, 0, 0 to 16, 0. Horizontal. Not a built route.")).toBeTruthy();
  });

  it("keeps the route name when the placing line hides coordinates", () => {
    localStorage.setItem("3dmc.layers.v1", JSON.stringify({ coordinates: false, markers: true, opacity: 100 }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("Placing a route on the map: Path. Horizontal. Not a built route.")).toBeTruthy();
    expect(screen.queryByText("Placing a route on the map: Path, 0, 0 to 3, 0. Horizontal. Not a built route.")).toBeNull();
  });

  it("names a saved plan on the map", () => {
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({ fromX: 0, fromZ: 0, toX: 3, toZ: 4 }));
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([
      { id: "path", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, kind: "road", origin: "simulated" },
    ]));
    render(<App />);
    expect(screen.getByText("Saved measurement on the map from 0, 0 to 3, 4. Horizontal. Not a path through the world.")).toBeTruthy();
    expect(screen.getByText("Saved routes on the map: Path, road, 0, 0 to 3, 0. Horizontal. Not a built route.")).toBeTruthy();
  });

  it("hides saved plan numbers with the view coordinates", () => {
    localStorage.setItem("3dmc.layers.v1", JSON.stringify({ coordinates: false, markers: true, opacity: 100 }));
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({ fromX: 0, fromZ: 0, toX: 3, toZ: 4 }));
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([
      { id: "path", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, kind: "road", origin: "simulated" },
    ]));
    render(<App />);
    expect(screen.getByText("Saved measurement on the map. Horizontal. Not a path through the world.")).toBeTruthy();
    expect(screen.queryByText("Saved measurement on the map from 0, 0 to 3, 4. Horizontal. Not a path through the world.")).toBeNull();
    expect(screen.getByText("Saved routes on the map: Path, road. Horizontal. Not a built route.")).toBeTruthy();
  });

  it("names a saved route waypoint on the map", () => {
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 3, toZ: 4, waypointX: 1, waypointZ: 0, waypoints: [{ x: 1, z: 0 }, { x: 2, z: 0 }],
    }));
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([
      { id: "path", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, kind: "road", waypointX: 0, waypointZ: 4, origin: "simulated" },
    ]));
    render(<App />);
    expect(screen.getByText("Saved measurement on the map from 0, 0 to 3, 4. Includes waypoints 1, 0; 2, 0. Horizontal. Not a path through the world.")).toBeTruthy();
    expect(screen.getByText("Saved routes on the map: Path, road, 0, 0 to 3, 0, waypoint 0, 4. Horizontal. Not a built route.")).toBeTruthy();
  });

  it("names a saved measurement waypoint without its numbers when coordinates are hidden", () => {
    localStorage.setItem("3dmc.layers.v1", JSON.stringify({ coordinates: false, markers: true, opacity: 100 }));
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 3, toZ: 4, waypointX: 1, waypointZ: 0, waypoints: [{ x: 1, z: 0 }, { x: 2, z: 0 }],
    }));
    render(<App />);
    expect(screen.getByText("Saved measurement on the map. Includes 2 waypoints. Horizontal. Not a path through the world.")).toBeTruthy();
    expect(screen.queryByText("1, 0")).toBeNull();
  });

  it("names a saved route waypoint without its numbers when coordinates are hidden", () => {
    localStorage.setItem("3dmc.layers.v1", JSON.stringify({ coordinates: false, markers: true, opacity: 100 }));
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([
      { id: "path", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, kind: "road", waypointX: 0, waypointZ: 4, origin: "simulated" },
    ]));
    render(<App />);
    expect(screen.getByText("Saved routes on the map: Path, road, one waypoint. Horizontal. Not a built route.")).toBeTruthy();
    expect(screen.queryByText("waypoint 0, 4")).toBeNull();
  });

  it("keeps a saved plan on the map when another tool is open", () => {
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({ fromX: 0, fromZ: 0, toX: 3, toZ: 4 }));
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([
      { id: "path", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, kind: "road", origin: "simulated" },
    ]));
    render(<App />);
    expect(document.querySelector('[data-kind="measure"]')).toBeTruthy();
    expect(document.querySelector('[data-kind="road"]')).toBeTruthy();
    expect(document.querySelector(".plan-segment.draft")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    expect(document.querySelector('[data-kind="measure"]')).toBeTruthy();
    expect(document.querySelector('[data-kind="road"]')).toBeTruthy();
    expect(document.querySelector(".plan-segment.draft")).toBeNull();
  });

  it("keeps a saved measurement line when the form changes", () => {
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({ fromX: 0, fromZ: 0, toX: 3, toZ: 4 }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(document.querySelector('[data-kind="measure"]')).toBeTruthy();
    expect(document.querySelector(".plan-segment.draft")).toBeNull();
    fireEvent.change(screen.getByLabelText("Measure to X"), { target: { value: "8" } });
    expect(document.querySelector(".plan-segment.draft")).toBeTruthy();
    expect(document.querySelector('[data-kind="measure"]')).toBeTruthy();
    expect(screen.getByText("Distance 5")).toBeTruthy();
  });

  it("draws the measure line from the chosen points", () => {
    render(<App />);
    expect(document.querySelectorAll(".plan-segment")).toHaveLength(0);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(document.querySelectorAll(".plan-segment")).toHaveLength(1);
    const map = screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" });
    fireEvent.contextMenu(map, { clientX: 0, clientY: 0 });
    fireEvent.contextMenu(map, { clientX: 1, clientY: 0, shiftKey: true });
    expect(document.querySelectorAll(".plan-segment")).toHaveLength(2);
  });

  it("draws the route line from the chosen ends", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(document.querySelectorAll(".plan-segment.draft")).toHaveLength(1);
    const map = screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" });
    fireEvent.contextMenu(map, { clientX: 0, clientY: 0 });
    fireEvent.contextMenu(map, { clientX: 1, clientY: 0 });
    expect(document.querySelectorAll(".plan-segment.draft")).toHaveLength(1);
    expect(screen.getByText("From 0, 0")).toBeTruthy();
    expect(screen.getByText("To 16, 0")).toBeTruthy();
  });

  it("saves a route kind from a map right-click", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    const map = screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" });
    const dialog = document.getElementById("route-dialog-title")?.closest("dialog");
    expect(dialog instanceof HTMLDialogElement && dialog.open).toBe(false);
    fireEvent.contextMenu(map, { clientX: 0, clientY: 0 });
    expect(dialog instanceof HTMLDialogElement && dialog.open).toBe(false);
    fireEvent.contextMenu(map, { clientX: 1, clientY: 0 });
    expect(dialog instanceof HTMLDialogElement && dialog.open).toBe(true);
    expect(screen.queryByLabelText("Proposed clearance")).toBeTruthy();
    expect(dialog?.textContent?.includes("Proposed clearance")).toBe(false);
    expect(dialog?.textContent?.includes("Linked project")).toBe(false);
    fireEvent.change(screen.getByLabelText("Route dialog kind"), { target: { value: "bridge" } });
    fireEvent.click(screen.getByRole("button", { name: "Save this route" }));
    const stored = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as {
      fromX: number; fromZ: number; toX: number; toZ: number; kind?: string; proposedY?: number; linkedProjectId?: string; linkedSiteId?: string;
    }[];
    const saved = stored.at(-1);
    expect(saved).toMatchObject({ fromX: 0, fromZ: 0, toX: 16, toZ: 0, kind: "bridge" });
    expect(saved?.proposedY).toBeUndefined();
    expect(saved?.linkedProjectId).toBeUndefined();
    expect(saved?.linkedSiteId).toBeUndefined();
    expect(screen.getByText("Kind: bridge. The length stays horizontal. Not a built route.")).toBeTruthy();
    expect(document.querySelector('[data-kind="bridge"]')).toBeTruthy();
  });

  it("adds a second measure waypoint from shift-right-click", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    const map = screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" });
    fireEvent.contextMenu(map, { clientX: 0, clientY: 0 });
    fireEvent.contextMenu(map, { clientX: 1, clientY: 0, shiftKey: true });
    fireEvent.contextMenu(map, { clientX: 2, clientY: 0, shiftKey: true });
    fireEvent.contextMenu(map, { clientX: 3, clientY: 0 });
    fireEvent.click(screen.getByRole("button", { name: "Measure distance" }));
    const stored = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as {
      fromX: number; toX: number; waypointX: number; waypoints: { x: number; z: number }[];
    };
    expect(stored.fromX).toBe(0);
    expect(stored.waypointX).toBe(16);
    expect(stored.waypoints).toEqual([{ x: 16, z: 0 }, { x: 32, z: 0 }]);
    expect(stored.toX).toBe(48);
    expect(screen.getByText("Distance 48. Includes 2 waypoints.")).toBeTruthy();
    expect(screen.getByText("Elevation is unknown.")).toBeTruthy();
  });

  it("omits a saved marker colour when none is stored", () => {
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([{ id: "camp", name: "Camp", x: 0, z: 0, origin: "simulated" }]));
    render(<App />);
    expect(screen.getByText("Saved markers: Camp. Simulated.")).toBeTruthy();
  });

  it("names the marker pin before it is saved", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    fireEvent.contextMenu(screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" }));
    expect(screen.getByText("Placing a marker on the map: Camp, White, 0, 0. Simulated. Not a generated location.")).toBeTruthy();
    expect(screen.getByLabelText("Placing Camp pin").className).toContain("draft");
    fireEvent.change(screen.getByLabelText("Marker colour"), { target: { value: "red" } });
    fireEvent.change(screen.getByLabelText("Marker name"), { target: { value: "Lookout" } });
    expect(screen.getByText("Placing a marker on the map: Lookout, Red, 0, 0. Simulated. Not a generated location.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.queryByLabelText("Placing Lookout pin")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    expect(screen.getByLabelText("Placing Lookout pin")).toBeTruthy();
    const dialog = document.getElementById("marker-title")?.closest("dialog");
    const cancel = dialog?.querySelector("button[type='button']");
    if (!(cancel instanceof HTMLButtonElement)) throw new Error("missing marker cancel");
    fireEvent.click(cancel);
    expect(screen.queryByLabelText("Placing Lookout pin")).toBeNull();
    expect(localStorage.getItem("3dmc.markers.v1")).toBeNull();
  });

  it("keeps the marker colour when the placing pin hides coordinates", () => {
    localStorage.setItem("3dmc.layers.v1", JSON.stringify({ coordinates: false, markers: true, opacity: 100 }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    fireEvent.contextMenu(screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" }));
    expect(screen.getByText("Placing a marker on the map: Camp, White. Simulated. Not a generated location.")).toBeTruthy();
    expect(screen.queryByText("Placing a marker on the map: Camp, White, 0, 0. Simulated. Not a generated location.")).toBeNull();
  });

  it("drops a marker from a right-click", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    const dialog = document.getElementById("marker-title")?.closest("dialog");
    expect(dialog instanceof HTMLDialogElement && dialog.open).toBe(false);
    fireEvent.contextMenu(screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" }));
    expect(dialog instanceof HTMLDialogElement && dialog.open).toBe(true);
    expect(screen.getByLabelText("Marker colour")).toBeTruthy();
    expect(screen.getByText("Y unknown")).toBeTruthy();
    expect(screen.getByText("Biome unknown")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Marker colour"), { target: { value: "red" } });
    fireEvent.click(screen.getByRole("button", { name: "Save marker here" }));
    const stored = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { x: number; z: number; color?: string }[];
    expect(stored[0]?.x).toBe(0);
    expect(stored[0]?.z).toBe(0);
    expect(stored[0]?.color).toBe("red");
    expect(screen.getByRole("button", { name: "Camp pin" })).toBeTruthy();
  });

  it("numbers a repeated marker name on its controls", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    fireEvent.contextMenu(screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" }));
    fireEvent.click(screen.getByRole("button", { name: "Save marker here" }));
    fireEvent.contextMenu(screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" }));
    fireEvent.click(screen.getByRole("button", { name: "Save marker here" }));
    expect(screen.getByRole("button", { name: "Camp 1 0, 0" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Show Camp 2" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Copy Camp 1 metadata" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Delete Camp 2" })).toBeTruthy();
    expect(screen.getByText("Saved markers: Camp 1, White; Camp 2, White. Simulated.")).toBeTruthy();
    expect(screen.getByText("View is at Camp 1, Camp 2. Simulated.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Delete Camp 1" }));
    expect(screen.getByRole("button", { name: "Camp 0, 0" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Delete Camp" })).toBeTruthy();
    expect(screen.getByText("Saved markers: Camp, White. Simulated.")).toBeTruthy();
  });

  it("numbers a repeated project name on its controls", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    fireEvent.click(screen.getByRole("button", { name: "Save local project" }));
    fireEvent.click(screen.getByRole("button", { name: "Save local project" }));
    expect(screen.getByRole("button", { name: "Local project 1" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Rename Local project 2" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Copy Local project 1 metadata" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Delete Local project 2" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Delete Local project 1" }));
    expect(screen.getByRole("button", { name: "Local project" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Delete Local project" })).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Delete Local project 2" })).toBeNull();
  });

  it("names saved projects that were not all saved for the same seed", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    fireEvent.change(screen.getByLabelText("Project name"), { target: { value: "Lookout" } });
    fireEvent.click(screen.getByRole("button", { name: "Save local project" }));
    fireEvent.change(screen.getByLabelText("Seed"), { target: { value: "1" } });
    fireEvent.change(screen.getByLabelText("Project name"), { target: { value: "Also" } });
    fireEvent.click(screen.getByRole("button", { name: "Save local project" }));
    expect(screen.getByText("The saved projects were not all saved for the same seed. The projects were not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.projects.v1") ?? "[]") as { name: string; seed: string }[];
    expect(stored.map((project) => project.name)).toEqual(["Lookout", "Also"]);
    expect(stored.map((project) => project.seed)).toEqual(["847291630", "1"]);
  });

  it("names saved projects that were not all saved for the same dimension", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    fireEvent.change(screen.getByLabelText("Project name"), { target: { value: "Lookout" } });
    fireEvent.click(screen.getByRole("button", { name: "Save local project" }));
    fireEvent.change(screen.getByLabelText("Dimension"), { target: { value: "Nether" } });
    fireEvent.change(screen.getByLabelText("Project name"), { target: { value: "Also" } });
    fireEvent.click(screen.getByRole("button", { name: "Save local project" }));
    expect(screen.getByText("The saved projects were not all saved for the same dimension. The projects were not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.projects.v1") ?? "[]") as { name: string; dimension: string }[];
    expect(stored.map((project) => project.name)).toEqual(["Lookout", "Also"]);
    expect(stored.map((project) => project.dimension)).toEqual(["Overworld", "Nether"]);
  });

  it("names saved projects that were not all saved for the same edition", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    fireEvent.change(screen.getByLabelText("Project name"), { target: { value: "Lookout" } });
    fireEvent.click(screen.getByRole("button", { name: "Save local project" }));
    fireEvent.change(screen.getByLabelText("Edition"), { target: { value: "Bedrock" } });
    fireEvent.change(screen.getByLabelText("Project name"), { target: { value: "Also" } });
    fireEvent.click(screen.getByRole("button", { name: "Save local project" }));
    expect(screen.getByText("The saved projects were not all saved for the same edition. The projects were not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.projects.v1") ?? "[]") as { name: string; edition?: string }[];
    expect(stored.map((project) => project.name)).toEqual(["Lookout", "Also"]);
    expect(stored.map((project) => project.edition)).toEqual(["Java", "Bedrock"]);
  });

  it("names a saved project with no edition when another project has one", () => {
    localStorage.setItem("3dmc.projects.v1", JSON.stringify([{
      id: "old",
      name: "Lookout",
      seed: "847291630",
      dimension: "Overworld",
      origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    fireEvent.change(screen.getByLabelText("Project name"), { target: { value: "Also" } });
    fireEvent.click(screen.getByRole("button", { name: "Save local project" }));
    expect(screen.getByText("No edition is saved. The project was not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.projects.v1") ?? "[]") as { name: string; edition?: string; seed: string }[];
    expect(stored.map((project) => project.name)).toEqual(["Lookout", "Also"]);
    expect(stored[0]?.edition).toBeUndefined();
    expect(stored[0]?.seed).toBe("847291630");
    expect(stored[1]?.edition).toBe("Java");
    expect(screen.getByText("A saved project has no edition. The projects were not changed.")).toBeTruthy();
  });

  it("names a saved project with no edition when the workspace has an edition", () => {
    localStorage.setItem("3dmc.projects.v1", JSON.stringify([{
      id: "p", name: "Lookout", seed: "847291630", dimension: "Overworld", origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    expect(screen.getByText("A saved project has no edition. The projects were not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.projects.v1") ?? "[]") as { name: string; edition?: string }[];
    expect(stored.map((project) => project.name)).toEqual(["Lookout"]);
    expect(stored[0]?.edition).toBeUndefined();
  });

  it("names a saved project with no version when another project has one", () => {
    localStorage.setItem("3dmc.projects.v1", JSON.stringify([{
      id: "old",
      name: "Lookout",
      seed: "847291630",
      dimension: "Overworld",
      origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    fireEvent.change(screen.getByLabelText("Project name"), { target: { value: "Also" } });
    fireEvent.click(screen.getByRole("button", { name: "Save local project" }));
    expect(screen.getByText("No version is saved. The project was not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.projects.v1") ?? "[]") as { name: string; versionLabel?: string; seed: string }[];
    expect(stored.map((project) => project.name)).toEqual(["Lookout", "Also"]);
    expect(stored[0]?.versionLabel).toBeUndefined();
    expect(stored[0]?.seed).toBe("847291630");
    expect(stored[1]?.versionLabel).toBe("1.21.11");
    expect(screen.getByText("A saved project has no version. The projects were not changed.")).toBeTruthy();
  });

  it("names a saved project with no version when the workspace has a version", () => {
    localStorage.setItem("3dmc.projects.v1", JSON.stringify([{
      id: "p", name: "Lookout", seed: "847291630", dimension: "Overworld", origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    expect(screen.getByText("A saved project has no version. The projects were not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.projects.v1") ?? "[]") as { name: string; versionLabel?: string }[];
    expect(stored.map((project) => project.name)).toEqual(["Lookout"]);
    expect(stored[0]?.versionLabel).toBeUndefined();
  });

  it("names a saved project with no placement when an elevation is applied", () => {
    localStorage.setItem("3dmc.projects.v1", JSON.stringify([{
      id: "p", name: "Lookout", seed: "847291630", dimension: "Overworld", origin: "simulated",
    }]));
    localStorage.setItem("3dmc.placement-override.v1", JSON.stringify({ placementY: 70 }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    expect(screen.getByText("A saved project has no placement. The projects were not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.projects.v1") ?? "[]") as { name: string; placementY?: number }[];
    expect(stored.map((project) => project.name)).toEqual(["Lookout"]);
    expect(stored[0]?.placementY).toBeUndefined();
  });

  it("names a saved project with no placement when another project has one", () => {
    localStorage.setItem("3dmc.projects.v1", JSON.stringify([{
      id: "old",
      name: "Lookout",
      seed: "847291630",
      dimension: "Overworld",
      origin: "simulated",
      placementY: 70,
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    fireEvent.change(screen.getByLabelText("Project name"), { target: { value: "Also" } });
    fireEvent.click(screen.getByRole("button", { name: "Save local project" }));
    expect(screen.getByText("No placement is saved. The project was not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.projects.v1") ?? "[]") as { name: string; placementY?: number; seed: string }[];
    expect(stored.map((project) => project.name)).toEqual(["Lookout", "Also"]);
    expect(stored[0]?.placementY).toBe(70);
    expect(stored[0]?.seed).toBe("847291630");
    expect(stored[1]?.placementY).toBeUndefined();
  });

  it("names saved projects that were not all saved with the same placement", () => {
    localStorage.setItem("3dmc.projects.v1", JSON.stringify([
      { id: "a", name: "Lookout", seed: "847291630", dimension: "Overworld", origin: "simulated", placementY: 70 },
      { id: "b", name: "Also", seed: "847291630", dimension: "Overworld", origin: "simulated", placementY: 80 },
    ]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    expect(screen.getByText("The saved projects were not all saved with the same placement. The projects were not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.projects.v1") ?? "[]") as { name: string; placementY?: number; seed: string }[];
    expect(stored.map((project) => project.name)).toEqual(["Lookout", "Also"]);
    expect(stored[0]?.placementY).toBe(70);
    expect(stored[1]?.placementY).toBe(80);
    expect(stored.every((project) => project.seed === "847291630")).toBe(true);
  });

  it("names saved projects that are not all linked from a marker", () => {
    localStorage.setItem("3dmc.projects.v1", JSON.stringify([
      { id: "a", name: "Lookout", seed: "847291630", dimension: "Overworld", origin: "simulated" },
      { id: "b", name: "Also", seed: "847291630", dimension: "Overworld", origin: "simulated" },
    ]));
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([
      { id: "m", name: "Camp", x: 12, z: -4, origin: "simulated", linkedProjectId: "a" },
    ]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    expect(screen.getByText("The saved projects are not all linked from a marker. The projects were not changed.")).toBeTruthy();
    expect(screen.getByText("This project is linked from a marker. The project was not changed.")).toBeTruthy();
    expect(screen.getByText("This project is not linked from a saved marker. The project was not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.projects.v1") ?? "[]") as { id: string; name: string }[];
    expect(stored.map((project) => project.name)).toEqual(["Lookout", "Also"]);
    expect(stored.map((project) => project.id)).toEqual(["a", "b"]);
  });

  it("names saved projects that are not all linked from the measurement", () => {
    localStorage.setItem("3dmc.projects.v1", JSON.stringify([
      { id: "a", name: "Lookout", seed: "847291630", dimension: "Overworld", origin: "simulated" },
      { id: "b", name: "Also", seed: "847291630", dimension: "Overworld", origin: "simulated" },
    ]));
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 3, toZ: 0, linkedProjectId: "a",
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    expect(screen.getByText("The saved projects are not all linked from the measurement. The projects were not changed.")).toBeTruthy();
    expect(screen.getByText("This project is the measurement project. The project was not changed.")).toBeTruthy();
    expect(screen.getByText("This project is not the measurement project. The project was not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.projects.v1") ?? "[]") as { id: string; name: string }[];
    expect(stored.map((project) => project.name)).toEqual(["Lookout", "Also"]);
    expect(stored.map((project) => project.id)).toEqual(["a", "b"]);
  });

  it("names saved projects that are not all linked from a route", () => {
    localStorage.setItem("3dmc.projects.v1", JSON.stringify([
      { id: "a", name: "Lookout", seed: "847291630", dimension: "Overworld", origin: "simulated" },
      { id: "b", name: "Also", seed: "847291630", dimension: "Overworld", origin: "simulated" },
    ]));
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([
      { id: "r", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, linkedProjectId: "a", origin: "simulated" },
    ]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    expect(screen.getByText("The saved projects are not all linked from a route. The projects were not changed.")).toBeTruthy();
    expect(screen.getByText("This project is linked from a route. The project was not changed.")).toBeTruthy();
    expect(screen.getByText("This project is not linked from a saved route. The project was not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.projects.v1") ?? "[]") as { id: string; name: string }[];
    expect(stored.map((project) => project.name)).toEqual(["Lookout", "Also"]);
    expect(stored.map((project) => project.id)).toEqual(["a", "b"]);
  });

  it("names saved projects that were not all saved for the same version", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    fireEvent.change(screen.getByLabelText("Project name"), { target: { value: "Lookout" } });
    fireEvent.click(screen.getByRole("button", { name: "Save local project" }));
    fireEvent.change(screen.getByLabelText("Version"), { target: { value: "26.3" } });
    fireEvent.change(screen.getByLabelText("Project name"), { target: { value: "Also" } });
    fireEvent.click(screen.getByRole("button", { name: "Save local project" }));
    expect(screen.getByText("The saved projects were not all saved for the same version. The projects were not changed.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.projects.v1") ?? "[]") as { name: string; versionLabel?: string }[];
    expect(stored.map((project) => project.name)).toEqual(["Lookout", "Also"]);
    expect(stored.map((project) => project.versionLabel)).toEqual(["1.21.11", "26.3"]);
  });

  it("names a linked project saved for another edition", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    fireEvent.change(screen.getByLabelText("Project name"), { target: { value: "Lookout" } });
    fireEvent.click(screen.getByRole("button", { name: "Save local project" }));
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    const projectId = (JSON.parse(localStorage.getItem("3dmc.projects.v1") ?? "[]") as { id: string; edition?: string }[])[0];
    fireEvent.change(screen.getByLabelText("Edition"), { target: { value: "Bedrock" } });
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.change(screen.getByLabelText("Linked project"), { target: { value: projectId?.id ?? "" } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByText("Linked project edition differs. The saved ends were not changed.")).toBeTruthy();
    const routes = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { edition?: string; fromX: number; toX: number }[];
    expect(routes[0]?.edition).toBe("Bedrock");
    expect(routes[0]?.fromX).toBe(0);
    expect(routes[0]?.toX).toBe(3);
    expect(projectId?.edition).toBe("Java");
  });

  it("names a linked project saved for another version", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    fireEvent.change(screen.getByLabelText("Project name"), { target: { value: "Lookout" } });
    fireEvent.click(screen.getByRole("button", { name: "Save local project" }));
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    const project = (JSON.parse(localStorage.getItem("3dmc.projects.v1") ?? "[]") as { id: string; versionLabel?: string }[])[0];
    fireEvent.change(screen.getByLabelText("Version"), { target: { value: "26.3" } });
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.change(screen.getByLabelText("Linked project"), { target: { value: project?.id ?? "" } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByText("Linked project version differs. The saved ends were not changed.")).toBeTruthy();
    const routes = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { versionLabel?: string; fromX: number; toX: number }[];
    expect(routes[0]?.versionLabel).toBe("26.3");
    expect(routes[0]?.fromX).toBe(0);
    expect(routes[0]?.toX).toBe(3);
    expect(project?.versionLabel).toBe("1.21.11");
  });

  it("counts every saved route when more than two lengths are compared", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    fireEvent.change(screen.getByLabelText("Route name"), { target: { value: "Also" } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    fireEvent.change(screen.getByLabelText("Route name"), { target: { value: "Third" } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByText("All 3 saved routes have the same horizontal length. Construction effort is unknown.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Route name"), { target: { value: "Far" } });
    fireEvent.change(screen.getByLabelText("Route to X"), { target: { value: "12" } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByText("4 saved routes were compared. Far is 9 blocks longer than Also. That difference is horizontal length only. The saved ends differ. Construction effort is unknown.")).toBeTruthy();
  });

  it("flags a route when its linked project placement changes", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Foundation" }));
    fireEvent.change(screen.getByLabelText("First placement block Y"), { target: { value: "70" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply elevation" }));
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    fireEvent.change(screen.getByLabelText("Project name"), { target: { value: "Lookout" } });
    fireEvent.click(screen.getByRole("button", { name: "Save local project" }));
    const projectId = (JSON.parse(localStorage.getItem("3dmc.projects.v1") ?? "[]") as { id: string }[])[0]?.id ?? "";
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.change(screen.getByLabelText("Linked project"), { target: { value: projectId } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByText("Linked to Lookout. placement Y 70. The saved ends stay.")).toBeTruthy();
    expect(screen.getByText("Path: length 3. Elevation unknown.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Foundation" }));
    fireEvent.change(screen.getByLabelText("First placement block Y"), { target: { value: "80" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply elevation" }));
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    fireEvent.click(screen.getByRole("button", { name: "Replace Lookout placement" }));
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("Linked project placement changed. The saved ends were not changed.")).toBeTruthy();
    expect(screen.getByText("Path: length 3. Elevation unknown.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]")).toEqual([
      expect.objectContaining({ name: "Path", fromX: 0, toX: 3, linkedProjectId: projectId, linkedProjectPlacementY: 70 }),
    ]);
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    fireEvent.click(screen.getByRole("button", { name: "Delete Lookout" }));
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("Linked project is not in the current list. The saved ends were not changed.")).toBeTruthy();
    expect(screen.getByText("Path: length 3. Elevation unknown.")).toBeTruthy();
  });

  it("flags a measurement when its linked project placement changes", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Foundation" }));
    fireEvent.change(screen.getByLabelText("First placement block Y"), { target: { value: "70" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply elevation" }));
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    fireEvent.change(screen.getByLabelText("Project name"), { target: { value: "Lookout" } });
    fireEvent.click(screen.getByRole("button", { name: "Save local project" }));
    const projectId = (JSON.parse(localStorage.getItem("3dmc.projects.v1") ?? "[]") as { id: string }[])[0]?.id ?? "";
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    fireEvent.change(screen.getByLabelText("Measure linked project"), { target: { value: projectId } });
    fireEvent.click(screen.getByRole("button", { name: "Measure distance" }));
    expect(screen.getByText("Linked to Lookout. placement Y 70. The saved distance stays.")).toBeTruthy();
    expect(screen.getByText("Distance 5")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Foundation" }));
    fireEvent.change(screen.getByLabelText("First placement block Y"), { target: { value: "80" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply elevation" }));
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    fireEvent.click(screen.getByRole("button", { name: "Replace Lookout placement" }));
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("Linked project placement changed. The saved distance was not recalculated.")).toBeTruthy();
    expect(screen.getByText("Distance 5")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}")).toMatchObject({
      fromX: 0, toX: 3, toZ: 4, linkedProjectId: projectId, linkedProjectPlacementY: 70,
    });
  });

  it("keeps an applied elevation in this browser", () => {
    localStorage.setItem("3dmc.placement-override.v1", JSON.stringify({ placementY: 70 }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Foundation" }));
    expect(screen.getByText("Manual override.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("First placement block Y"), { target: { value: "80" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply elevation" }));
    expect(JSON.parse(localStorage.getItem("3dmc.placement-override.v1") ?? "{}")).toEqual({ placementY: 80 });
    fireEvent.click(screen.getByRole("button", { name: "Restore recommendation" }));
    expect(screen.getByText("Using the recommendation.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.placement-override.v1") ?? "{}")).toEqual({ placementY: null });
  });

  it("flags a marker when its linked project placement changes", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Foundation" }));
    fireEvent.change(screen.getByLabelText("First placement block Y"), { target: { value: "70" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply elevation" }));
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    fireEvent.change(screen.getByLabelText("Project name"), { target: { value: "Lookout" } });
    fireEvent.click(screen.getByRole("button", { name: "Save local project" }));
    const projectId = (JSON.parse(localStorage.getItem("3dmc.projects.v1") ?? "[]") as { id: string }[])[0]?.id ?? "";
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    fireEvent.change(screen.getByLabelText("Marker linked project"), { target: { value: projectId } });
    fireEvent.contextMenu(screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" }));
    fireEvent.click(screen.getByRole("button", { name: "Save marker here" }));
    expect(screen.getByText("Linked to Lookout. placement Y 70. The marker was not moved.")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Camp 0, 0" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Foundation" }));
    fireEvent.change(screen.getByLabelText("First placement block Y"), { target: { value: "80" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply elevation" }));
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    fireEvent.click(screen.getByRole("button", { name: "Replace Lookout placement" }));
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    expect(screen.getByText("Linked project placement changed. The marker was not moved.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]")).toEqual([
      expect.objectContaining({ name: "Camp", x: 0, z: 0, linkedProjectId: projectId, linkedProjectPlacementY: 70 }),
    ]);
  });

  it("names a marker with no linked project when another marker has one", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    fireEvent.change(screen.getByLabelText("Project name"), { target: { value: "Lookout" } });
    fireEvent.click(screen.getByRole("button", { name: "Save local project" }));
    const projectId = (JSON.parse(localStorage.getItem("3dmc.projects.v1") ?? "[]") as { id: string }[])[0]?.id ?? "";
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    fireEvent.change(screen.getByLabelText("Marker linked project"), { target: { value: projectId } });
    fireEvent.contextMenu(screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" }));
    fireEvent.click(screen.getByRole("button", { name: "Save marker here" }));
    fireEvent.change(screen.getByLabelText("Marker linked project"), { target: { value: "" } });
    fireEvent.contextMenu(screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" }));
    fireEvent.click(screen.getByRole("button", { name: "Save marker here" }));
    expect(screen.getByText("No linked project is saved. The marker was not moved.")).toBeTruthy();
    expect(screen.getByText("A saved marker has no linked project. The markers were not moved.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { linkedProjectId?: string; x: number; z: number }[];
    expect(stored).toHaveLength(2);
    expect(stored[0]?.linkedProjectId).toBe(projectId);
    expect(stored[1]?.linkedProjectId).toBeUndefined();
    expect(stored.every((marker) => marker.x === 0 && marker.z === 0)).toBe(true);
  });

  it("names a saved marker with no linked project when a local project exists", () => {
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([{
      id: "m", name: "Camp", x: 12, z: -4, origin: "simulated",
    }]));
    localStorage.setItem("3dmc.projects.v1", JSON.stringify([
      { id: "p", name: "Lookout", seed: "847291630", dimension: "Overworld", origin: "simulated" },
    ]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    expect(screen.getByText("A saved marker has no linked project. The markers were not moved.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { linkedProjectId?: string; x: number; z: number }[];
    expect(stored[0]?.linkedProjectId).toBeUndefined();
    expect(stored[0]?.x).toBe(12);
    expect(stored[0]?.z).toBe(-4);
  });

  it("names a saved marker with no seed when the workspace has a seed", () => {
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([{
      id: "m", name: "Camp", x: 12, z: -4, origin: "simulated",
    }]));
    render(<App />);
    fireEvent.change(screen.getByLabelText("Seed"), { target: { value: "1" } });
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    expect(screen.getByText("A saved marker has no seed. The markers were not moved.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { seed?: string; x: number; z: number }[];
    expect(stored[0]?.seed).toBeUndefined();
    expect(stored[0]?.x).toBe(12);
    expect(stored[0]?.z).toBe(-4);
  });

  it("names a saved marker with no version when the workspace has a version", () => {
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([{
      id: "m", name: "Camp", x: 12, z: -4, origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    expect(screen.getByText("A saved marker has no version. The markers were not moved.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { versionLabel?: string; x: number; z: number }[];
    expect(stored[0]?.versionLabel).toBeUndefined();
    expect(stored[0]?.x).toBe(12);
    expect(stored[0]?.z).toBe(-4);
  });

  it("names a saved marker with no edition when the workspace has an edition", () => {
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([{
      id: "m", name: "Camp", x: 12, z: -4, origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    expect(screen.getByText("A saved marker has no edition. The markers were not moved.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { edition?: string; x: number; z: number }[];
    expect(stored[0]?.edition).toBeUndefined();
    expect(stored[0]?.x).toBe(12);
    expect(stored[0]?.z).toBe(-4);
  });

  it("names a saved marker with no dimension when the workspace has a dimension", () => {
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([{
      id: "m", name: "Camp", x: 12, z: -4, origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    expect(screen.getByText("A saved marker has no dimension. The markers were not moved.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { dimension?: string; x: number; z: number }[];
    expect(stored[0]?.dimension).toBeUndefined();
    expect(stored[0]?.x).toBe(12);
    expect(stored[0]?.z).toBe(-4);
  });

  it("names a saved marker with no project placement when an elevation is applied", () => {
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([{
      id: "m", name: "Camp", x: 12, z: -4, origin: "simulated", linkedProjectId: "p", linkedProjectPlacementY: null,
    }]));
    localStorage.setItem("3dmc.placement-override.v1", JSON.stringify({ placementY: 70 }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    expect(screen.getByText("A saved marker has no project placement. The markers were not moved.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { x: number; z: number; linkedProjectId?: string; linkedProjectPlacementY?: number | null }[];
    expect(stored[0]?.x).toBe(12);
    expect(stored[0]?.z).toBe(-4);
    expect(stored[0]?.linkedProjectId).toBe("p");
    expect(stored[0]?.linkedProjectPlacementY).toBeNull();
  });

  it("names a saved marker that is not at a listed site", () => {
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([{
      id: "m", name: "Camp", x: 12, z: -4, origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    expect(screen.getByText("A saved marker is not at a listed site. The markers were not moved.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { x: number; z: number }[];
    expect(stored[0]?.x).toBe(12);
    expect(stored[0]?.z).toBe(-4);
  });

  it("names a saved marker that is at a listed site", () => {
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([{
      id: "m", name: "Camp", x: 0, z: 0, origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    expect(screen.getByText("A saved marker is at a listed site. The markers were not moved.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { x: number; z: number }[];
    expect(stored[0]?.x).toBe(0);
    expect(stored[0]?.z).toBe(0);
  });

  it("names a listed site that no saved marker uses", () => {
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([{
      id: "m", name: "Camp", x: 12, z: -4, origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    expect(screen.getByText("A listed site has no saved marker. The markers were not moved.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { x: number; z: number }[];
    expect(stored[0]?.x).toBe(12);
    expect(stored[0]?.z).toBe(-4);
  });

  it("names a listed site that a saved marker uses", () => {
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([{
      id: "m", name: "Camp", x: 0, z: 0, origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    expect(screen.getByText("A listed site has a saved marker. The markers were not moved.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { x: number; z: number }[];
    expect(stored[0]?.x).toBe(0);
    expect(stored[0]?.z).toBe(0);
  });

  it("names a saved marker with no edition when another marker has one", () => {
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([{
      id: "old",
      name: "Camp",
      x: 0,
      z: 0,
      origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    fireEvent.contextMenu(screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" }));
    fireEvent.click(screen.getByRole("button", { name: "Save marker here" }));
    expect(screen.getByText("No edition is saved. The marker was not moved.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { name: string; edition?: string; x: number; z: number }[];
    expect(stored.map((marker) => marker.name)).toEqual(["Camp", "Camp"]);
    expect(stored[0]?.edition).toBeUndefined();
    expect(stored[1]?.edition).toBe("Java");
    expect(stored.every((marker) => marker.x === 0 && marker.z === 0)).toBe(true);
  });

  it("names a saved marker with no version when another marker has one", () => {
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([{
      id: "old",
      name: "Camp",
      x: 0,
      z: 0,
      origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    fireEvent.contextMenu(screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" }));
    fireEvent.click(screen.getByRole("button", { name: "Save marker here" }));
    expect(screen.getByText("No version is saved. The marker was not moved.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { name: string; versionLabel?: string; x: number; z: number }[];
    expect(stored.map((marker) => marker.name)).toEqual(["Camp", "Camp"]);
    expect(stored[0]?.versionLabel).toBeUndefined();
    expect(stored[1]?.versionLabel).toBe("1.21.11");
    expect(stored.every((marker) => marker.x === 0 && marker.z === 0)).toBe(true);
  });

  it("names a saved marker with no seed when another marker has one", () => {
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([{
      id: "old",
      name: "Camp",
      x: 0,
      z: 0,
      origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    fireEvent.contextMenu(screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" }));
    fireEvent.click(screen.getByRole("button", { name: "Save marker here" }));
    expect(screen.getByText("No seed is saved. The marker was not moved.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { name: string; seed?: string; x: number; z: number }[];
    expect(stored.map((marker) => marker.name)).toEqual(["Camp", "Camp"]);
    expect(stored[0]?.seed).toBeUndefined();
    expect(stored[1]?.seed).toBe("847291630");
    expect(stored.every((marker) => marker.x === 0 && marker.z === 0)).toBe(true);
  });

  it("names a saved marker with no dimension when another marker has one", () => {
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([{
      id: "old",
      name: "Camp",
      x: 0,
      z: 0,
      origin: "simulated",
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    fireEvent.contextMenu(screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" }));
    fireEvent.click(screen.getByRole("button", { name: "Save marker here" }));
    expect(screen.getByText("No dimension is saved. The marker was not moved.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { name: string; dimension?: string; x: number; z: number }[];
    expect(stored.map((marker) => marker.name)).toEqual(["Camp", "Camp"]);
    expect(stored[0]?.dimension).toBeUndefined();
    expect(stored[1]?.dimension).toBe("Overworld");
    expect(stored.every((marker) => marker.x === 0 && marker.z === 0)).toBe(true);
  });

  it("names saved markers whose linked projects were saved with different placements", () => {
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([
      { id: "a", name: "Camp", x: 0, z: 0, origin: "simulated", linkedProjectId: "p1", linkedProjectPlacementY: 70 },
      { id: "b", name: "Also", x: 0, z: 0, origin: "simulated", linkedProjectId: "p1", linkedProjectPlacementY: null },
    ]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    expect(screen.getByText("The saved markers were not all saved with the same project placement. The markers were not moved.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { name: string; x: number; z: number; linkedProjectPlacementY: number | null }[];
    expect(stored.map((marker) => marker.name)).toEqual(["Camp", "Also"]);
    expect(stored[0]?.linkedProjectPlacementY).toBe(70);
    expect(stored[1]?.linkedProjectPlacementY).toBeNull();
    expect(stored.every((marker) => marker.x === 0 && marker.z === 0)).toBe(true);
  });

  it("names a saved marker with a project and no placement when another marker has one", () => {
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([
      { id: "a", name: "Camp", x: 0, z: 0, origin: "simulated", linkedProjectId: "p1", linkedProjectPlacementY: null },
      { id: "b", name: "Also", x: 0, z: 0, origin: "simulated", linkedProjectId: "p1", linkedProjectPlacementY: 70 },
    ]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    expect(screen.getByText("No project placement is saved. The marker was not moved.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { name: string; x: number; z: number; linkedProjectPlacementY: number | null }[];
    expect(stored[0]?.linkedProjectPlacementY).toBeNull();
    expect(stored[1]?.linkedProjectPlacementY).toBe(70);
    expect(stored.every((marker) => marker.x === 0 && marker.z === 0)).toBe(true);
  });

  it("names saved markers that are not all at the same coordinates", () => {
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([
      { id: "a", name: "Camp", x: 0, z: 0, origin: "simulated" },
      { id: "b", name: "Also", x: 1, z: 0, origin: "simulated" },
    ]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    expect(screen.getByText("The saved markers are not all at the same coordinates. The markers were not moved.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { name: string; x: number; z: number }[];
    expect(stored.map((marker) => marker.name)).toEqual(["Camp", "Also"]);
    expect(stored[0]?.x).toBe(0);
    expect(stored[1]?.x).toBe(1);
    expect(stored.every((marker) => marker.z === 0)).toBe(true);
  });

  it("names saved markers that are not all at a route end", () => {
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([
      { id: "a", name: "Camp", x: 12, z: -4, origin: "simulated" },
      { id: "b", name: "Also", x: 0, z: 0, origin: "simulated" },
    ]));
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([
      { id: "r", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated" },
    ]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    expect(screen.getByText("The saved markers are not all at a route end. The markers were not moved.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { name: string; x: number; z: number }[];
    expect(stored.map((marker) => marker.name)).toEqual(["Camp", "Also"]);
    expect(stored[0]?.x).toBe(12);
    expect(stored[1]?.x).toBe(0);
  });

  it("names saved markers that are not all at a waypoint", () => {
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([
      { id: "a", name: "Camp", x: 12, z: -4, origin: "simulated" },
      { id: "b", name: "Also", x: 1, z: 0, origin: "simulated" },
    ]));
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([
      { id: "r", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, waypointX: 1, waypointZ: 0, origin: "simulated" },
    ]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    expect(screen.getByText("The saved markers are not all at a waypoint. The markers were not moved.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { name: string; x: number }[];
    expect(stored.map((marker) => marker.name)).toEqual(["Camp", "Also"]);
    expect(stored.map((marker) => marker.x)).toEqual([12, 1]);
  });

  it("names saved markers that are not all at a site point", () => {
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([
      { id: "a", name: "Camp", x: 12, z: -4, origin: "simulated" },
      { id: "b", name: "Also", x: 1, z: 2, origin: "simulated" },
    ]));
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([
      { id: "r", name: "Path", fromX: 0, fromZ: 0, toX: 3, toZ: 0, linkedSiteId: "ground-66", linkedSiteX: 1, linkedSiteZ: 2, origin: "simulated" },
    ]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    expect(screen.getByText("The saved markers are not all at a site point. The markers were not moved.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { name: string; x: number }[];
    expect(stored.map((marker) => marker.name)).toEqual(["Camp", "Also"]);
    expect(stored.map((marker) => marker.x)).toEqual([12, 1]);
  });

  it("names saved markers that were not all saved for the same dimension", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    fireEvent.contextMenu(screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" }));
    fireEvent.click(screen.getByRole("button", { name: "Save marker here" }));
    fireEvent.change(screen.getByLabelText("Dimension"), { target: { value: "Nether" } });
    fireEvent.contextMenu(screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" }));
    fireEvent.click(screen.getByRole("button", { name: "Save marker here" }));
    expect(screen.getByText("The saved markers were not all saved for the same dimension. The markers were not moved.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { dimension?: string; x: number; z: number }[];
    expect(stored.map((marker) => marker.dimension)).toEqual(["Overworld", "Nether"]);
    expect(stored.every((marker) => marker.x === 0 && marker.z === 0)).toBe(true);
  });

  it("names saved markers that were not all saved for the same seed", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    fireEvent.contextMenu(screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" }));
    fireEvent.click(screen.getByRole("button", { name: "Save marker here" }));
    fireEvent.change(screen.getByLabelText("Seed"), { target: { value: "1" } });
    fireEvent.contextMenu(screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" }));
    fireEvent.click(screen.getByRole("button", { name: "Save marker here" }));
    expect(screen.getByText("The saved markers were not all saved for the same seed. The markers were not moved.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { seed?: string; x: number; z: number }[];
    expect(stored.map((marker) => marker.seed)).toEqual(["847291630", "1"]);
    expect(stored.every((marker) => marker.x === 0 && marker.z === 0)).toBe(true);
  });

  it("names saved markers that were not all saved for the same edition", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    fireEvent.contextMenu(screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" }));
    fireEvent.click(screen.getByRole("button", { name: "Save marker here" }));
    fireEvent.change(screen.getByLabelText("Edition"), { target: { value: "Bedrock" } });
    fireEvent.contextMenu(screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" }));
    fireEvent.click(screen.getByRole("button", { name: "Save marker here" }));
    expect(screen.getByText("The saved markers were not all saved for the same edition. The markers were not moved.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { edition?: string; x: number; z: number }[];
    expect(stored.map((marker) => marker.edition)).toEqual(["Java", "Bedrock"]);
    expect(stored.every((marker) => marker.x === 0 && marker.z === 0)).toBe(true);
  });

  it("names saved markers that were not all saved for the same version", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    fireEvent.contextMenu(screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" }));
    fireEvent.click(screen.getByRole("button", { name: "Save marker here" }));
    fireEvent.change(screen.getByLabelText("Version"), { target: { value: "26.3" } });
    fireEvent.contextMenu(screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" }));
    fireEvent.click(screen.getByRole("button", { name: "Save marker here" }));
    expect(screen.getByText("The saved markers were not all saved for the same version. The markers were not moved.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { versionLabel?: string; x: number; z: number }[];
    expect(stored.map((marker) => marker.versionLabel)).toEqual(["1.21.11", "26.3"]);
    expect(stored.every((marker) => marker.x === 0 && marker.z === 0)).toBe(true);
  });

  it("names a linked project saved in another dimension", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    fireEvent.change(screen.getByLabelText("Project name"), { target: { value: "Lookout" } });
    fireEvent.click(screen.getByRole("button", { name: "Save local project" }));
    const projectId = (JSON.parse(localStorage.getItem("3dmc.projects.v1") ?? "[]") as { id: string }[])[0]?.id ?? "";
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    fireEvent.change(screen.getByLabelText("Dimension"), { target: { value: "Nether" } });
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.change(screen.getByLabelText("Linked project"), { target: { value: projectId } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByText("Linked project dimension differs. The saved ends were not changed.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]")).toEqual([
      expect.objectContaining({ fromX: 0, toX: 3, dimension: "Nether", linkedProjectId: projectId }),
    ]);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    fireEvent.change(screen.getByLabelText("Measure linked project"), { target: { value: projectId } });
    fireEvent.click(screen.getByRole("button", { name: "Measure distance" }));
    expect(screen.getByText("Linked project dimension differs. The saved distance was not recalculated.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}")).toMatchObject({
      toX: 3, toZ: 4, dimension: "Nether", linkedProjectId: projectId,
    });
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    fireEvent.change(screen.getByLabelText("Marker linked project"), { target: { value: projectId } });
    fireEvent.contextMenu(screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" }));
    fireEvent.click(screen.getByRole("button", { name: "Save marker here" }));
    expect(screen.getByText("Linked project dimension differs. The marker was not moved.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]")).toEqual([
      expect.objectContaining({ x: 0, z: 0, dimension: "Nether", linkedProjectId: projectId }),
    ]);
    expect(JSON.parse(localStorage.getItem("3dmc.projects.v1") ?? "[]")[0].dimension).toBe("Overworld");
  });

  it("names a linked project saved for another seed", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    fireEvent.change(screen.getByLabelText("Project name"), { target: { value: "Lookout" } });
    fireEvent.click(screen.getByRole("button", { name: "Save local project" }));
    const projectId = (JSON.parse(localStorage.getItem("3dmc.projects.v1") ?? "[]") as { id: string }[])[0]?.id ?? "";
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    fireEvent.change(screen.getByLabelText("Seed"), { target: { value: "1" } });
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.change(screen.getByLabelText("Linked project"), { target: { value: projectId } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByText("Linked project seed differs. The saved ends were not changed.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]")).toEqual([
      expect.objectContaining({ fromX: 0, toX: 3, seed: "1", linkedProjectId: projectId }),
    ]);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    fireEvent.change(screen.getByLabelText("Measure linked project"), { target: { value: projectId } });
    fireEvent.click(screen.getByRole("button", { name: "Measure distance" }));
    expect(screen.getByText("Linked project seed differs. The saved distance was not recalculated.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    fireEvent.change(screen.getByLabelText("Marker linked project"), { target: { value: projectId } });
    fireEvent.contextMenu(screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" }));
    fireEvent.click(screen.getByRole("button", { name: "Save marker here" }));
    expect(screen.getByText("Linked project seed differs. The marker was not moved.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.projects.v1") ?? "[]")[0].seed).toBe("847291630");
  });

  it("updates a saved route in place", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    fireEvent.click(screen.getByRole("button", { name: "Edit Path" }));
    fireEvent.change(screen.getByLabelText("Route to X"), { target: { value: "6" } });
    fireEvent.click(screen.getByRole("button", { name: "Update route" }));
    expect(screen.getByText("Path: length 6. Elevation unknown.")).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("Updated the simulated route.");
    fireEvent.click(screen.getByRole("button", { name: "Edit Path" }));
    fireEvent.change(screen.getByLabelText("Route to X"), { target: { value: "nope" } });
    fireEvent.click(screen.getByRole("button", { name: "Update route" }));
    expect(screen.getByRole("status").textContent).toBe("Enter integer route coordinates.");
    expect(screen.getByText("Path: length 6. Elevation unknown.")).toBeTruthy();
  });

  it("keeps a route whose ends are the same point", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.change(screen.getByLabelText("Route to X"), { target: { value: "0" } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByText("Path: length 0. Elevation unknown. Infeasible link. The ends are the same point.")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Delete Path" })).toBeTruthy();
  });

  it("keeps a route when its linked site leaves the list", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.change(screen.getByLabelText("Linked site"), { target: { value: "ground-66" } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByText("Linked to ground-66.")).toBeTruthy();
    expect(screen.getByText("ground-66. Chunk 0, 0. Not a generated chunk.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Build planning" }));
    fireEvent.change(screen.getByLabelText("Maximum site total"), { target: { value: "0" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply site limit" }));
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("Path: length 3. Elevation unknown.")).toBeTruthy();
    expect(screen.getByText("Linked site ground-66 is not in the current list.")).toBeTruthy();
    expect(screen.queryByText("ground-66. Chunk 0, 0. Not a generated chunk.")).toBeNull();
    expect(screen.getByRole("button", { name: "Delete Path" })).toBeTruthy();
  });

  it("flags a route when its linked site moves and keeps the saved ends", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.change(screen.getByLabelText("Linked site"), { target: { value: "ground-66" } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByText("Path: length 3. Elevation unknown.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Build planning" }));
    fireEvent.click(screen.getByRole("button", { name: "Move ground-66" }));
    expect(screen.getByText("ground-66. Chunk 1, 0. Not a generated chunk. ground-64. Chunk 5, 0. Not a generated chunk.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("Path: length 3. Elevation unknown.")).toBeTruthy();
    expect(screen.getByText("Linked to ground-66.")).toBeTruthy();
    expect(screen.getByText("Linked site moved. The saved ends were not changed.")).toBeTruthy();
    expect(screen.getByText("ground-66. Chunk 1, 0. Not a generated chunk.")).toBeTruthy();
  });

  it("keeps a moved site and restores the fixture position", () => {
    const view = render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.change(screen.getByLabelText("Linked site"), { target: { value: "ground-66" } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    fireEvent.click(screen.getByRole("button", { name: "Build planning" }));
    fireEvent.click(screen.getByRole("button", { name: "Move ground-66" }));
    view.unmount();
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Build planning" }));
    expect(screen.getByText("ground-66. Chunk 1, 0. Not a generated chunk. ground-64. Chunk 5, 0. Not a generated chunk.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("Linked site moved. The saved ends were not changed.")).toBeTruthy();
    expect(screen.getByText("Path: length 3. Elevation unknown.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Build planning" }));
    fireEvent.click(screen.getByRole("button", { name: "Restore fixture positions" }));
    expect(screen.getByText("ground-66. Chunk 0, 0. Not a generated chunk. ground-64. Chunk 5, 0. Not a generated chunk.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.queryByText("Linked site moved. The saved ends were not changed.")).toBeNull();
  });

  it("removes every site when a classified slope is required", () => {
    const view = render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.change(screen.getByLabelText("Linked site"), { target: { value: "ground-66" } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    fireEvent.click(screen.getByRole("button", { name: "Build planning" }));
    fireEvent.click(screen.getByLabelText("Require classified slope"));
    expect(screen.getByText("No valid match on this fixture. Classified slope is required and the slope is unknown. This list does not drop that requirement.")).toBeTruthy();
    expect(screen.getByLabelText("Require classified slope")).toHaveProperty("checked", true);
    expect(screen.queryByRole("button", { name: "Show ground-66" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("Path: length 3. Elevation unknown.")).toBeTruthy();
    expect(screen.getByText("Linked site ground-66 is not in the current list.")).toBeTruthy();
    view.unmount();
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Build planning" }));
    expect(screen.getByLabelText("Require classified slope")).toHaveProperty("checked", true);
    fireEvent.click(screen.getByLabelText("Require classified slope"));
    expect(screen.getByText("ground-66: cut 30, fill 30. ground-64: cut 100, fill 0. No suitability percentage.")).toBeTruthy();
  });

  it("keeps water and vegetation labelled on one column", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Foundation" }));
    expect(screen.getByText("One column is water and vegetation. Both stay labelled. Neither is ground. Not a world profile.")).toBeTruthy();
  });

  it("copies project metadata without terrain", () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    fireEvent.change(screen.getByLabelText("Project name"), { target: { value: "Camp" } });
    fireEvent.click(screen.getByRole("button", { name: "Save local project" }));
    fireEvent.click(screen.getByRole("button", { name: "Copy Camp metadata" }));
    expect(screen.getByRole("status").textContent).toBe("Copied project metadata. It has no terrain.");
    const copied = JSON.parse(String(writeText.mock.calls[0]?.[0])) as Record<string, unknown>;
    expect(copied).toEqual({
      name: "Camp",
      seed: "847291630",
      dimension: "Overworld",
      origin: "simulated",
      edition: "Java",
      versionLabel: "1.21.11",
    });
    expect(copied.terrain).toBeUndefined();
  });

  it("restores a synthetic placement saved with a local project", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Foundation" }));
    fireEvent.change(screen.getByLabelText("First placement block Y"), { target: { value: "70" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply elevation" }));
    expect(screen.getByText("Manual override.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    fireEvent.change(screen.getByLabelText("Project name"), { target: { value: "Camp" } });
    fireEvent.click(screen.getByRole("button", { name: "Save local project" }));
    expect(screen.getByText("Overworld · seed 847291630 · simulated · placement Y 70")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    fireEvent.click(screen.getByRole("button", { name: "Restore recommendation" }));
    expect(screen.getByText("Using the recommendation.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    fireEvent.click(screen.getByRole("button", { name: "Camp" }));
    expect(screen.getByRole("status").textContent).toBe("Opened a local project. The saved placement is the synthetic fixture override.");
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.getByText("Manual override.")).toBeTruthy();
    expect(screen.getByText("70")).toBeTruthy();
  });

  it("marks a saved project when the current seed differs", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    fireEvent.change(screen.getByLabelText("Project name"), { target: { value: "Camp" } });
    fireEvent.click(screen.getByRole("button", { name: "Save local project" }));
    expect(screen.queryByText(/saved seed differs/)).toBeNull();
    fireEvent.change(screen.getByLabelText("Seed"), { target: { value: "1" } });
    expect(screen.getByText("Overworld · seed 847291630 · simulated · saved seed differs from the current seed")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Seed"), { target: { value: "847291630" } });
    expect(screen.queryByText(/saved seed differs/)).toBeNull();
  });

  it("names a saved project when the current dimension differs", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    fireEvent.change(screen.getByLabelText("Project name"), { target: { value: "Camp" } });
    fireEvent.click(screen.getByRole("button", { name: "Save local project" }));
    expect(screen.queryByText("Saved dimension differs from the current dimension. The project was not changed.")).toBeNull();
    fireEvent.change(screen.getByLabelText("Dimension"), { target: { value: "Nether" } });
    expect(screen.getByText("Saved dimension differs from the current dimension. The project was not changed.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.projects.v1") ?? "[]")[0].dimension).toBe("Overworld");
    fireEvent.change(screen.getByLabelText("Dimension"), { target: { value: "Overworld" } });
    expect(screen.queryByText("Saved dimension differs from the current dimension. The project was not changed.")).toBeNull();
  });

  it("names a saved project when the edition differs and does not generate", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    fireEvent.change(screen.getByLabelText("Project name"), { target: { value: "Camp" } });
    fireEvent.click(screen.getByRole("button", { name: "Save local project" }));
    fireEvent.change(screen.getByLabelText("Edition"), { target: { value: "Bedrock" } });
    expect(screen.getByText("Saved edition differs from the current edition. The project was not changed.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.projects.v1") ?? "[]")[0].edition).toBe("Java");
    fireEvent.click(screen.getByRole("button", { name: "Camp" }));
    expect(screen.getByRole("status").textContent).toBe("Opened a local project. The map is still the synthetic fixture.");
    expect(screen.getByLabelText("Edition")).toHaveProperty("value", "Java");
    expect(screen.queryByText("Saved edition differs from the current edition. The project was not changed.")).toBeNull();
    expect(screen.queryByText("Bedrock generation is unsupported.")).toBeNull();
  });

  it("names a saved project when the version differs and does not generate", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    fireEvent.change(screen.getByLabelText("Project name"), { target: { value: "Camp" } });
    fireEvent.click(screen.getByRole("button", { name: "Save local project" }));
    fireEvent.change(screen.getByLabelText("Version"), { target: { value: "26.3" } });
    expect(screen.getByText("Saved version differs from the current version. The project was not changed.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.projects.v1") ?? "[]")[0].versionLabel).toBe("1.21.11");
    fireEvent.click(screen.getByRole("button", { name: "Camp" }));
    expect(screen.getByLabelText("Version")).toHaveProperty("value", "1.21.11");
    expect(screen.queryByText("Saved version differs from the current version. The project was not changed.")).toBeNull();
    expect(screen.queryByText("Loading predicted biomes.")).toBeNull();
  });

  it("drops a stored outbox message that is too long", () => {
    localStorage.setItem("3dmc.outbox.v1", JSON.stringify([{
      id: "long",
      to: "ada@example.com",
      subject: "Local verification",
      body: "a".repeat(81),
    }]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Account" }));
    expect(screen.queryByText(/a{81}/)).toBeNull();
    expect(screen.getByText("Local test only. Public registration is not open. Guests can keep using the app.")).toBeTruthy();
  });

  it("renames a local project without changing its seed", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    fireEvent.change(screen.getByLabelText("Project name"), { target: { value: "Camp" } });
    fireEvent.click(screen.getByRole("button", { name: "Save local project" }));
    fireEvent.change(screen.getByLabelText("Seed"), { target: { value: "1" } });
    fireEvent.click(screen.getByRole("button", { name: "Rename Camp" }));
    fireEvent.change(screen.getByLabelText("Project name"), { target: { value: "Lookout" } });
    fireEvent.click(screen.getByRole("button", { name: "Update project" }));
    expect(screen.getByRole("button", { name: "Lookout" })).toBeTruthy();
    expect(screen.getByText("Overworld · seed 847291630 · simulated · saved seed differs from the current seed")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.projects.v1") ?? "[]")).toEqual([
      expect.objectContaining({ name: "Lookout", seed: "847291630", origin: "simulated" }),
    ]);
    fireEvent.click(screen.getByRole("button", { name: "Rename Lookout" }));
    fireEvent.change(screen.getByLabelText("Project name"), { target: { value: " " } });
    fireEvent.click(screen.getByRole("button", { name: "Update project" }));
    expect(screen.getByRole("status").textContent).toBe("Enter a project name.");
    expect(screen.getByRole("button", { name: "Lookout" })).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Project name"), { target: { value: "a".repeat(81) } });
    fireEvent.click(screen.getByRole("button", { name: "Update project" }));
    expect(screen.getByRole("status").textContent).toBe("A name can be at most 80 characters.");
    expect(screen.getByRole("button", { name: "Lookout" })).toBeTruthy();
  });

  it("saves a local project without storing a world", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    fireEvent.change(screen.getByLabelText("Project name"), { target: { value: "Camp" } });
    fireEvent.click(screen.getByRole("button", { name: "Save local project" }));
    expect(screen.getByText("Overworld · seed 847291630 · simulated")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Camp" })).toBeTruthy();
  });

  it("keeps a fictional local account on this browser", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Account" }));
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "ada@gmail.com" } });
    fireEvent.click(screen.getByRole("button", { name: "Create local account" }));
    expect(screen.getByRole("status").textContent).toBe("Use a fictional @example.com address.");
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "ada@example.com" } });
    fireEvent.click(screen.getByRole("button", { name: "Create local account" }));
    expect(screen.getByText("Fictional local identity. Not a public account.")).toBeTruthy();
    expect(screen.getByText(/ada@example.com: Local verification/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Delete local account" }));
    expect(screen.queryByText("Fictional local identity. Not a public account.")).toBeNull();
    expect(screen.getByText(/ada@example.com: Local verification/)).toBeTruthy();
    expect(screen.getByText("The outbox stays in this browser after the account is deleted. Nothing is sent.")).toBeTruthy();
    expect(localStorage.getItem("3dmc.account.v1")).toBeNull();
    expect(JSON.parse(localStorage.getItem("3dmc.outbox.v1") ?? "[]")).toHaveLength(1);
  });

  it("removes one local outbox message and does not send it", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Account" }));
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "ada@example.com" } });
    fireEvent.click(screen.getByRole("button", { name: "Create local account" }));
    fireEvent.click(screen.getByRole("button", { name: "Remove Local verification" }));
    expect(screen.getByRole("status").textContent).toBe("Removed a local message. Nothing was sent.");
    expect(screen.queryByText(/ada@example.com: Local verification/)).toBeNull();
    expect(screen.getByText("Fictional local identity. Not a public account.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.outbox.v1") ?? "[]")).toEqual([]);
  });

  it("numbers a repeated outbox subject on its remove control", () => {
    localStorage.setItem("3dmc.outbox.v1", JSON.stringify([
      { id: "one", to: "ada@example.com", subject: "Local verification", body: "First" },
      { id: "two", to: "ada@example.com", subject: "Local verification", body: "Second" },
    ]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Account" }));
    expect(screen.getByRole("button", { name: "Remove Local verification 1" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Remove Local verification 2" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Remove Local verification 1" }));
    expect(screen.getByRole("button", { name: "Remove Local verification" })).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Remove Local verification 2" })).toBeNull();
    expect(JSON.parse(localStorage.getItem("3dmc.outbox.v1") ?? "[]")).toEqual([
      expect.objectContaining({ id: "two", subject: "Local verification" }),
    ]);
  });

  it("does not create an account when the display name is too long", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Account" }));
    fireEvent.change(screen.getByLabelText("Display name"), { target: { value: "a".repeat(81) } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "ada@example.com" } });
    fireEvent.click(screen.getByRole("button", { name: "Create local account" }));
    expect(screen.getByRole("status").textContent).toBe("A name can be at most 80 characters.");
    expect(screen.queryByText("Fictional local identity. Not a public account.")).toBeNull();
  });

  it("keeps a route kind without changing the length", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.change(screen.getByLabelText("Route kind"), { target: { value: "bridge" } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByText("Path: length 3. Elevation unknown.")).toBeTruthy();
    expect(screen.getByText("Kind: bridge. The length stays horizontal. Not a built route.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Clear saved routes" }));
    expect(screen.getByRole("status").textContent).toBe("Cleared the saved routes. They were not built routes.");
    expect(screen.queryByText("Path: length 3. Elevation unknown.")).toBeNull();
    expect(screen.getByLabelText("Route name")).toHaveProperty("value", "Path");
    expect(localStorage.getItem("3dmc.routes.v1")).toBeNull();
  });

  it("names a saved route when the dimension differs", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.queryByText("This route was saved for a different dimension. The length was not recalculated.")).toBeNull();
    fireEvent.change(screen.getByLabelText("Dimension"), { target: { value: "Nether" } });
    expect(screen.getByText("Path: length 3. Elevation unknown.")).toBeTruthy();
    expect(screen.getByText("This route was saved for a different dimension. The length was not recalculated.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]")[0].dimension).toBe("Overworld");
    fireEvent.change(screen.getByLabelText("Dimension"), { target: { value: "Overworld" } });
    expect(screen.queryByText("This route was saved for a different dimension. The length was not recalculated.")).toBeNull();
  });

  it("copies route metadata without terrain", () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    fireEvent.click(screen.getByRole("button", { name: "Copy Path metadata" }));
    expect(screen.getByRole("status").textContent).toBe("Copied route metadata. It has no terrain.");
    const copied = JSON.parse(String(writeText.mock.calls[0]?.[0])) as Record<string, unknown>;
    expect(copied).toEqual({
      name: "Path",
      fromX: 0,
      fromZ: 0,
      toX: 3,
      toZ: 0,
      origin: "simulated",
      seed: "847291630",
      edition: "Java",
      versionLabel: "1.21.11",
      dimension: "Overworld",
    });
    expect(copied.terrain).toBeUndefined();
  });

  it("does not create an account when the address is too long", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Account" }));
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: `${"a".repeat(69)}@example.com` } });
    fireEvent.click(screen.getByRole("button", { name: "Create local account" }));
    expect(screen.getByRole("status").textContent).toBe("An address can be at most 80 characters.");
    expect(screen.queryByText("Fictional local identity. Not a public account.")).toBeNull();
  });

  it("keeps the hand-written hinge when the layer turns", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Build planning" }));
    expect(screen.getByText("Hand-written hinge: left. A quarter turn does not change it. Not a block state from a file.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Quarter turns"), { target: { value: "1" } });
    expect(screen.getByText("Hand-written hinge: left. A quarter turn does not change it. Not a block state from a file.")).toBeTruthy();
    expect(screen.getByText("Hand-written facing: south. Not a block state from a file.")).toBeTruthy();
    fireEvent.click(screen.getByLabelText("Mirror the layer"));
    expect(screen.getByText("Hand-written hinge: right. A quarter turn does not change it. Not a block state from a file.")).toBeTruthy();
  });

  it("requests approximate biomes for a Java seed and reloads when the view moves", async () => {
    const fetchMock = vi.fn(async (input: string) => {
      if (input.includes("ground=1")) {
        return new Response([
          "origin=predicted accuracy=approximate component=ground water=unsupported vegetation=unsupported",
          "x=-768 z=-512 ground_y=70",
        ].join("\n"), { status: 200 });
      }
      return new Response(predictedSample, { status: 200 });
    });
    vi.stubGlobal("fetch", fetchMock);
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));
    expect(await screen.findByText("Java 1.21.11 · Biomes Approximate · Water Unsupported")).toBeTruthy();
    expect(screen.getByText("Biomes use 4-block resolution. 1-block borders may vary by 1–3 blocks.")).toBeTruthy();
    expect(screen.queryByText("Approximate ground from the density sample. Water and vegetation are unsupported. Not a validated surface.")).toBeNull();
    expect(screen.queryByText("Snow placement is not run.")).toBeNull();
    expect(screen.queryByText("Tree placement is not run.")).toBeNull();
    expect(screen.queryByText("Snowy plains has no temperature modifier. Snow was not added. It declares freeze_top_layer and trees_snowy. Those placements are not run. Not a validated surface.")).toBeNull();
    const urls = () => fetchMock.mock.calls.map((call) => String(call[0]));
    await waitFor(() => expect(urls().some((url) => url.includes("version=1.21.11") && url.includes("seed=847291630") && !url.includes("ground=1"))).toBe(true));
    fireEvent.change(screen.getByLabelText("Version"), { target: { value: "26.3" } });
    await waitFor(() => expect(urls().some((url) => url.includes("version=26.3") && !url.includes("ground=1"))).toBe(true));
    fireEvent.change(screen.getByLabelText("X"), { target: { value: "1000" } });
    fireEvent.change(screen.getByLabelText("Z"), { target: { value: "2000" } });
    fireEvent.click(screen.getByRole("button", { name: "Go" }));
    const covered = terrainViewFor(1000, 2000, 1, 1);
    await waitFor(() => expect(urls().some((url) => url.includes(`x=${covered.biome.originX}`) && url.includes(`columns=${covered.biome.columns}`) && url.includes("version=26.3") && !url.includes("ground=1"))).toBe(true));
    expect(covered.biome.columns).toBeLessThanOrEqual(32);
    expect(covered.biome.rows).toBeLessThanOrEqual(32);
    expect(covered.coverage.columns * covered.coverage.rows).toBeLessThanOrEqual(384);
    vi.unstubAllGlobals();
  });

  it("names the unrun snowy plains placements only on that cell", async () => {
    vi.stubGlobal("fetch", vi.fn(async (input: string) => {
      if (String(input).includes("ground=1")) {
        return new Response([
          "origin=predicted accuracy=approximate component=ground water=unsupported vegetation=unsupported",
          "x=0 z=0 ground_y=64",
        ].join("\n"), { status: 200 });
      }
      return new Response([
        "origin=predicted accuracy=approximate elevation=unsupported water=unsupported vegetation=unsupported sample_y=64 scale=4",
        "x=0 z=0 biome=snowy_plains color=80b497",
      ].join("\n"), { status: 200 });
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));
    expect(await screen.findByText("Snowy plains has no temperature modifier. Snow was not added. It declares freeze_top_layer and trees_snowy. Those placements are not run. Not a validated surface.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("X"), { target: { value: "80" } });
    fireEvent.change(screen.getByLabelText("Z"), { target: { value: "0" } });
    fireEvent.click(screen.getByRole("button", { name: "Go" }));
    expect(await screen.findByText(/No cell at this view/)).toBeTruthy();
    expect(screen.queryByText("Snowy plains has no temperature modifier. Snow was not added. It declares freeze_top_layer and trees_snowy. Those placements are not run. Not a validated surface.")).toBeNull();
    vi.unstubAllGlobals();
  });

  it("adds the cell note to the pin biome in the marker dialog", async () => {
    const body = (biome: string) => [
      "origin=predicted accuracy=approximate elevation=unsupported water=unsupported vegetation=unsupported sample_y=64 scale=4",
      `x=0 z=0 biome=${biome} color=80b497`,
    ].join("\n");
    vi.stubGlobal("fetch", vi.fn(async () => new Response(body("plains"), { status: 200 })));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));
    expect(await screen.findByText("Java 1.21.11 · Biomes Approximate · Water Unsupported")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    fireEvent.contextMenu(screen.getByRole("region", { name: "Predicted biome sample" }));
    expect(screen.getByText("Biome plains. Predicted, approximate.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]")).toEqual([]);
    cleanup();
    localStorage.clear();
    vi.stubGlobal("fetch", vi.fn(async () => new Response(body("snowy_plains"), { status: 200 })));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));
    expect(await screen.findByText("Java 1.21.11 · Biomes Approximate · Water Unsupported")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    fireEvent.contextMenu(screen.getByRole("region", { name: "Predicted biome sample" }));
    expect(screen.getByText("Biome snowy-plains. Predicted, approximate. Snowy plains has no temperature modifier. Snow was not added. It declares freeze_top_layer and trees_snowy. Those placements are not run. Not a validated surface.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]")).toEqual([]);
    vi.unstubAllGlobals();
  });

  it("names a listed site inside a snowy plains cell", async () => {
    const note = "Snowy plains has no temperature modifier. Snow was not added. It declares freeze_top_layer and trees_snowy. Those placements are not run. Not a validated surface.";
    vi.stubGlobal("fetch", vi.fn(async () => new Response([
      "origin=predicted accuracy=approximate elevation=unsupported water=unsupported vegetation=unsupported sample_y=64 scale=4",
      "x=0 z=0 biome=snowy_plains color=80b497",
    ].join("\n"), { status: 200 })));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));
    const listed = await screen.findByText(`Listed site biome: ground-66. ${note} The site was not moved.`);
    expect(listed.textContent).not.toContain("ground-64");
    expect(JSON.parse(localStorage.getItem("3dmc.site-moves.v1") ?? "{}")).toEqual({});
    vi.unstubAllGlobals();
  });

  it("names a saved plan point in a snowy plains cell", async () => {
    const note = "Snowy plains has no temperature modifier. Snow was not added. It declares freeze_top_layer and trees_snowy. Those placements are not run. Not a validated surface.";
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 1, fromZ: 0, toX: 80, toZ: 0,
    }));
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([
      { id: "a", name: "Path", fromX: 1, fromZ: 0, toX: 80, toZ: 0, origin: "simulated" },
    ]));
    vi.stubGlobal("fetch", vi.fn(async () => new Response([
      "origin=predicted accuracy=approximate elevation=unsupported water=unsupported vegetation=unsupported sample_y=64 scale=4",
      "x=0 z=0 biome=snowy_plains color=80b497",
    ].join("\n"), { status: 200 })));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));
    expect(await screen.findByText(`Saved measurement biome: Measurement start. ${note} The distance was not recalculated.`)).toBeTruthy();
    expect(screen.getByText(`Saved route biome: Path start. ${note} The length was not recalculated.`)).toBeTruthy();
    expect(screen.queryByText(/Measurement end\./)).toBeNull();
    expect(screen.queryByText(/Path end\./)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText(`Placing route biome: Path start. ${note} Path end. ${note} The length was not recalculated.`)).toBeTruthy();
    const storedMeasure = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as { fromX: number; toX: number };
    const storedRoutes = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { toX: number }[];
    expect(storedMeasure).toMatchObject({ fromX: 1, toX: 80 });
    expect(storedRoutes[0]?.toX).toBe(80);
    fireEvent.click(screen.getByRole("button", { name: "Layers" }));
    expect(screen.queryByText(/Placing route biome/)).toBeNull();
    expect(screen.getByText(`Saved measurement biome: Measurement start. ${note} The distance was not recalculated.`)).toBeTruthy();
    vi.unstubAllGlobals();
  });

  it("names a saved marker in a snowy plains cell", async () => {
    const note = "Snowy plains has no temperature modifier. Snow was not added. It declares freeze_top_layer and trees_snowy. Those placements are not run. Not a validated surface.";
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([
      { id: "m", name: "Camp", x: 1, z: 0, origin: "simulated" },
      { id: "f", name: "Far", x: 80, z: 0, origin: "simulated" },
    ]));
    vi.stubGlobal("fetch", vi.fn(async () => new Response([
      "origin=predicted accuracy=approximate elevation=unsupported water=unsupported vegetation=unsupported sample_y=64 scale=4",
      "x=0 z=0 biome=snowy_plains color=80b497",
    ].join("\n"), { status: 200 })));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));
    expect(await screen.findByText(`Saved marker biome: Camp. ${note} The marker was not moved.`)).toBeTruthy();
    expect(screen.queryByText(/Saved marker biome: Far/)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    fireEvent.contextMenu(screen.getByRole("region", { name: "Predicted biome sample" }), { clientX: 0.05, clientY: 0 });
    expect(screen.getByText(`Placing marker biome: Camp. ${note} The pin is not saved.`)).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]")).toEqual([
      expect.objectContaining({ name: "Camp", x: 1, z: 0 }),
      expect.objectContaining({ name: "Far", x: 80, z: 0 }),
    ]);
    fireEvent.click(screen.getByRole("button", { name: "Layers" }));
    expect(screen.queryByText(/Placing marker biome/)).toBeNull();
    fireEvent.click(screen.getByLabelText("Show saved markers"));
    expect(screen.queryByText(/Saved marker biome/)).toBeNull();
    expect(JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]")).toEqual([
      expect.objectContaining({ name: "Camp", x: 1, z: 0 }),
      expect.objectContaining({ name: "Far", x: 80, z: 0 }),
    ]);
    vi.unstubAllGlobals();
  });

  it("names the frozen modifier only on frozen ocean cells", async () => {
    const body = (biome: string) => [
      "origin=predicted accuracy=approximate elevation=unsupported water=unsupported vegetation=unsupported sample_y=64 scale=4",
      `x=0 z=0 biome=${biome} color=3938c9`,
    ].join("\n");
    const frozen = "The frozen modifier is on frozen ocean and deep frozen ocean. The density sample does not return ice. Not a validated surface.";
    vi.stubGlobal("fetch", vi.fn(async () => new Response(body("frozen_ocean"), { status: 200 })));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));
    expect(await screen.findByText(frozen)).toBeTruthy();
    cleanup();
    localStorage.clear();
    vi.stubGlobal("fetch", vi.fn(async () => new Response(body("deep_frozen_ocean"), { status: 200 })));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));
    expect(await screen.findByText(frozen)).toBeTruthy();
    fireEvent.change(screen.getByLabelText("X"), { target: { value: "80" } });
    fireEvent.change(screen.getByLabelText("Z"), { target: { value: "0" } });
    fireEvent.click(screen.getByRole("button", { name: "Go" }));
    expect(await screen.findByText(/No cell at this view/)).toBeTruthy();
    expect(screen.queryByText(frozen)).toBeNull();
    vi.unstubAllGlobals();
  });

  it("names the beach and river surface rules only on those cells", async () => {
    const body = (biome: string) => [
      "origin=predicted accuracy=approximate elevation=unsupported water=unsupported vegetation=unsupported sample_y=64 scale=4",
      `x=0 z=0 biome=${biome} color=f7e9a3`,
    ].join("\n");
    vi.stubGlobal("fetch", vi.fn(async () => new Response(body("beach"), { status: 200 })));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));
    expect(await screen.findByText("This beach cell names sand and sandstone in the 1.21.11 surface rule. That rule is not applied. Not a validated surface.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Version"), { target: { value: "26.3" } });
    expect(await screen.findByText("The 26.3 material rule does not name beach. The sampler was not changed. Not a validated surface.")).toBeTruthy();
    cleanup();
    localStorage.clear();
    vi.stubGlobal("fetch", vi.fn(async () => new Response(body("river"), { status: 200 })));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));
    expect(await screen.findByText("The 1.21.11 surface rule does not name river. The sampler was not changed. Not a validated surface.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("X"), { target: { value: "80" } });
    fireEvent.change(screen.getByLabelText("Z"), { target: { value: "0" } });
    fireEvent.click(screen.getByRole("button", { name: "Go" }));
    expect(await screen.findByText(/No cell at this view/)).toBeTruthy();
    expect(screen.queryByText("The 1.21.11 surface rule does not name river. The sampler was not changed. Not a validated surface.")).toBeNull();
    vi.unstubAllGlobals();
  });

  it("names approximate ground Y when the sample covers the view column", async () => {
    vi.stubGlobal("fetch", vi.fn(async (input: string) => {
      if (String(input).includes("ground=1")) {
        return new Response([
          "origin=predicted accuracy=approximate component=ground water=unsupported vegetation=unsupported",
          "x=0 z=0 ground_y=64",
        ].join("\n"), { status: 200 });
      }
      return new Response(predictedSample, { status: 200 });
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));
    expect(await screen.findByText("Ground Y 64. Approximate. Not a validated surface.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("Start ground Y 64. Approximate. End ground Y is unknown. Not a validated surface. The distance was not recalculated.")).toBeTruthy();
    expect(screen.getByText("Elevation is unknown.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("Start ground Y 64. Approximate. End ground Y is unknown. Not a validated surface. The length was not recalculated.")).toBeTruthy();
    expect(screen.getByText("Manual route. Horizontal length only. Elevation is unknown.")).toBeTruthy();
    vi.unstubAllGlobals();
  });

  it("names approximate ground Y at a saved marker column", async () => {
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([
      { id: "m", name: "Camp", x: 0, z: 0, origin: "simulated" },
      { id: "f", name: "Far", x: 3, z: 4, origin: "simulated" },
    ]));
    vi.stubGlobal("fetch", vi.fn(async (input: string) => {
      if (String(input).includes("ground=1")) {
        return new Response([
          "origin=predicted accuracy=approximate component=ground water=unsupported vegetation=unsupported",
          "x=0 z=0 ground_y=64",
        ].join("\n"), { status: 200 });
      }
      return new Response(predictedSample, { status: 200 });
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));
    expect(await screen.findByText("Marker ground: Camp, ground Y 64. Approximate. Not a validated surface. The marker was not moved.")).toBeTruthy();
    expect(screen.queryByText(/Far, ground Y/)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    fireEvent.contextMenu(screen.getByRole("region", { name: "Predicted biome sample" }));
    expect(screen.getByText("Placing marker ground: Ground Y 64. Approximate. Not a validated surface. Not a generated location.")).toBeTruthy();
    expect(screen.getByText("Y 64. Approximate.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Layers" }));
    expect(screen.queryByText(/Placing marker ground/)).toBeNull();
    expect(screen.getByText("Marker ground: Camp, ground Y 64. Approximate. Not a validated surface. The marker was not moved.")).toBeTruthy();
    fireEvent.click(screen.getByLabelText("Show view coordinates"));
    expect(screen.getByText("Marker ground: Camp, ground Y is approximate. Not a validated surface. The marker was not moved.")).toBeTruthy();
    expect(screen.queryByText("Marker ground: Camp, ground Y 64. Approximate. Not a validated surface. The marker was not moved.")).toBeNull();
    fireEvent.click(screen.getByLabelText("Show saved markers"));
    expect(screen.queryByText("Marker ground: Camp, ground Y is approximate. Not a validated surface. The marker was not moved.")).toBeNull();
    expect(screen.queryByText("Placing marker ground: Ground Y is approximate. Not a validated surface. Not a generated location.")).toBeNull();
    const stored = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { x: number; z: number }[];
    expect(stored.map((marker) => [marker.x, marker.z])).toEqual([[0, 0], [3, 4]]);
    cleanup();
    localStorage.setItem("3dmc.layers.v1", JSON.stringify({ coordinates: false, markers: true, opacity: 100 }));
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([
      { id: "m", name: "Camp", x: 0, z: 0, origin: "simulated" },
    ]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));
    expect(await screen.findByText("Marker ground: Camp, ground Y is approximate. Not a validated surface. The marker was not moved.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    fireEvent.contextMenu(screen.getByRole("region", { name: "Predicted biome sample" }));
    expect(screen.getByText("Placing marker ground: Ground Y is approximate. Not a validated surface. Not a generated location.")).toBeTruthy();
    expect(screen.queryByText(/ground Y 64/)).toBeNull();
    vi.unstubAllGlobals();
  });

  it("names approximate ground Y at a waypoint column", async () => {
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 4, toX: 3, toZ: 0, waypointX: 0, waypointZ: 0,
    }));
    vi.stubGlobal("fetch", vi.fn(async (input: string) => {
      if (String(input).includes("ground=1")) {
        return new Response([
          "origin=predicted accuracy=approximate component=ground water=unsupported vegetation=unsupported",
          "x=0 z=0 ground_y=64",
        ].join("\n"), { status: 200 });
      }
      return new Response(predictedSample, { status: 200 });
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));
    expect(await screen.findByText("Java 1.21.11 · Biomes Approximate · Water Unsupported")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("Waypoint ground Y 64. Approximate. Not a validated surface. The distance was not recalculated.")).toBeTruthy();
    expect(screen.getByText("Distance 7. Includes one waypoint.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.change(screen.getByLabelText("Route waypoint X"), { target: { value: "0" } });
    fireEvent.change(screen.getByLabelText("Route waypoint Z"), { target: { value: "0" } });
    expect(screen.getByText("Waypoint ground Y 64. Approximate. Not a validated surface. The length was not recalculated.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as { waypointX: number; toX: number };
    expect(stored.waypointX).toBe(0);
    expect(stored.toX).toBe(3);
    cleanup();
    localStorage.setItem("3dmc.layers.v1", JSON.stringify({ coordinates: false, markers: true, opacity: 100 }));
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 4, toX: 3, toZ: 0, waypointX: 0, waypointZ: 0,
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));
    expect(await screen.findByText("Java 1.21.11 · Biomes Approximate · Water Unsupported")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("Waypoint ground Y is approximate. Not a validated surface. The distance was not recalculated.")).toBeTruthy();
    expect(screen.queryByText("Waypoint ground Y 64. Approximate. Not a validated surface. The distance was not recalculated.")).toBeNull();
    vi.unstubAllGlobals();
  });

  it("names approximate ground Y on the map for a saved plan column", async () => {
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 3, toZ: 4,
    }));
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([
      { id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 8, toZ: 0, waypointX: 4, waypointZ: 0, origin: "simulated" },
      { id: "b", name: "Far", fromX: 3, fromZ: 4, toX: 8, toZ: 8, origin: "simulated" },
    ]));
    vi.stubGlobal("fetch", vi.fn(async (input: string) => {
      if (String(input).includes("ground=1")) {
        return new Response([
          "origin=predicted accuracy=approximate component=ground water=unsupported vegetation=unsupported",
          "x=0 z=0 ground_y=64",
        ].join("\n"), { status: 200 });
      }
      return new Response(predictedSample, { status: 200 });
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));
    expect(await screen.findByText("Saved measurement ground: Measurement start ground Y 64. Approximate. Not a validated surface. The distance was not recalculated.")).toBeTruthy();
    expect(screen.getByText("Saved route ground: Path start ground Y 64. Approximate. Not a validated surface. The length was not recalculated.")).toBeTruthy();
    expect(screen.queryByText(/Far start ground/)).toBeNull();
    expect(screen.queryByText(/waypoint ground Y/)).toBeNull();
    expect(screen.getAllByRole("button", { name: "Explore" }).some((button) => button.getAttribute("aria-pressed") === "true")).toBe(true);
    const storedMeasure = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as { toX: number };
    const storedRoutes = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { name: string; toX: number; waypointX?: number }[];
    expect(storedMeasure.toX).toBe(3);
    expect(storedRoutes.map((route) => [route.name, route.toX, route.waypointX ?? null])).toEqual([["Path", 8, 4], ["Far", 8, null]]);
    cleanup();
    localStorage.setItem("3dmc.layers.v1", JSON.stringify({ coordinates: false, markers: true, opacity: 100 }));
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 0, fromZ: 0, toX: 3, toZ: 4,
    }));
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([
      { id: "a", name: "Path", fromX: 0, fromZ: 0, toX: 8, toZ: 0, origin: "simulated" },
    ]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));
    expect(await screen.findByText("Saved measurement ground: Measurement start ground Y is approximate. Not a validated surface. The distance was not recalculated.")).toBeTruthy();
    expect(screen.getByText("Saved route ground: Path start ground Y is approximate. Not a validated surface. The length was not recalculated.")).toBeTruthy();
    expect(screen.queryByText(/ground Y 64/)).toBeNull();
    vi.unstubAllGlobals();
  });

  it("names approximate ground Y on the line being placed", async () => {
    vi.stubGlobal("fetch", vi.fn(async (input: string) => {
      if (String(input).includes("ground=1")) {
        return new Response([
          "origin=predicted accuracy=approximate component=ground water=unsupported vegetation=unsupported",
          "x=0 z=0 ground_y=64",
        ].join("\n"), { status: 200 });
      }
      return new Response(predictedSample, { status: 200 });
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));
    expect(await screen.findByText("Java 1.21.11 · Biomes Approximate · Water Unsupported")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("Placing measurement ground: Placing start ground Y 64. Approximate. Not a validated surface. The distance was not recalculated.")).toBeTruthy();
    expect(screen.queryByText(/Placing end ground/)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.change(screen.getByLabelText("Route from X"), { target: { value: "0" } });
    fireEvent.change(screen.getByLabelText("Route from Z"), { target: { value: "0" } });
    fireEvent.change(screen.getByLabelText("Route to X"), { target: { value: "3" } });
    fireEvent.change(screen.getByLabelText("Route to Z"), { target: { value: "0" } });
    expect(screen.getByText("Placing route ground: Path start ground Y 64. Approximate. Not a validated surface. The length was not recalculated.")).toBeTruthy();
    expect(screen.queryByText(/Path end ground/)).toBeNull();
    expect(screen.queryByText("Placing measurement ground: Placing start ground Y 64. Approximate. Not a validated surface. The distance was not recalculated.")).toBeNull();
    vi.unstubAllGlobals();
  });

  it("names the cell sample when the view column is not the sample", async () => {
    vi.stubGlobal("fetch", vi.fn(async (input: string) => {
      if (String(input).includes("ground=1")) {
        return new Response([
          "origin=predicted accuracy=approximate component=ground water=unsupported vegetation=unsupported",
          "x=0 z=0 ground_y=64",
        ].join("\n"), { status: 200 });
      }
      return new Response(predictedSample, { status: 200 });
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));
    expect(await screen.findByText("Ground Y 64. Approximate. Not a validated surface.")).toBeTruthy();
    expect(screen.getByText("The picture uses this column for the whole cell. Other columns in the cell stay unnamed. Not a validated surface.")).toBeTruthy();
    expect(screen.queryByText(/Not this column/)).toBeNull();
    fireEvent.change(screen.getByLabelText("X"), { target: { value: "1" } });
    fireEvent.change(screen.getByLabelText("Z"), { target: { value: "0" } });
    fireEvent.click(screen.getByRole("button", { name: "Go" }));
    expect(await screen.findByText("The picture uses the cell sample at 0, 0. Ground Y 64. Approximate. Not this column. Not a validated surface.")).toBeTruthy();
    expect(screen.queryByText("The picture uses this column for the whole cell. Other columns in the cell stay unnamed. Not a validated surface.")).toBeNull();
    expect(screen.getByText("Ground Y at this view is unknown. The density sample does not cover this column.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Layers" }));
    fireEvent.click(screen.getByLabelText("Show view coordinates"));
    expect(screen.getByText("The picture uses a cell sample. Ground Y is approximate. Not this column. Not a validated surface.")).toBeTruthy();
    expect(screen.queryByText("The picture uses the cell sample at 0, 0. Ground Y 64. Approximate. Not this column. Not a validated surface.")).toBeNull();
    expect(screen.getByText("Ground Y at this view is unknown. The density sample does not cover this column.")).toBeTruthy();
    vi.unstubAllGlobals();
  });

  it("names a cell sample that does not cover a saved marker", async () => {
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([
      { id: "m", name: "Camp", x: 1, z: 0, origin: "simulated" },
      { id: "f", name: "Far", x: 80, z: 0, origin: "simulated" },
    ]));
    vi.stubGlobal("fetch", vi.fn(async (input: string) => {
      if (String(input).includes("ground=1")) {
        return new Response([
          "origin=predicted accuracy=approximate component=ground water=unsupported vegetation=unsupported",
          "x=0 z=0 ground_y=64",
        ].join("\n"), { status: 200 });
      }
      return new Response(predictedSample, { status: 200 });
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));
    expect(await screen.findByText("Marker cell: Camp uses the cell sample at 0, 0. Ground Y 64. Approximate. Not this marker. Not a validated surface. The marker was not moved.")).toBeTruthy();
    expect(screen.queryByText(/Far uses/)).toBeNull();
    const stored = JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]") as { x: number }[];
    expect(stored.map((marker) => marker.x)).toEqual([1, 80]);
    fireEvent.click(screen.getByRole("button", { name: "Layers" }));
    fireEvent.click(screen.getByLabelText("Show view coordinates"));
    expect(screen.getByText("Marker cell: Camp uses a cell sample. Ground Y is approximate. Not this marker. Not a validated surface. The marker was not moved.")).toBeTruthy();
    expect(screen.queryByText("Marker cell: Camp uses the cell sample at 0, 0. Ground Y 64. Approximate. Not this marker. Not a validated surface. The marker was not moved.")).toBeNull();
    expect(screen.getByText("Ground Y is approximate. The number is hidden with the view coordinates. Not a validated surface.")).toBeTruthy();
    fireEvent.click(screen.getByLabelText("Show saved markers"));
    expect(screen.queryByText(/Marker cell:/)).toBeNull();
    expect(JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]")).toEqual([
      expect.objectContaining({ name: "Camp", x: 1 }),
      expect.objectContaining({ name: "Far", x: 80 }),
    ]);
    vi.unstubAllGlobals();
  });

  it("names a cell sample that does not cover a saved plan point", async () => {
    localStorage.setItem("3dmc.measure.v1", JSON.stringify({
      fromX: 1, fromZ: 0, toX: 80, toZ: 0,
    }));
    localStorage.setItem("3dmc.routes.v1", JSON.stringify([
      { id: "a", name: "Path", fromX: 1, fromZ: 0, toX: 80, toZ: 0, origin: "simulated" },
    ]));
    vi.stubGlobal("fetch", vi.fn(async (input: string) => {
      if (String(input).includes("ground=1")) {
        return new Response([
          "origin=predicted accuracy=approximate component=ground water=unsupported vegetation=unsupported",
          "x=0 z=0 ground_y=64",
        ].join("\n"), { status: 200 });
      }
      return new Response(predictedSample, { status: 200 });
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));
    expect(await screen.findByText("Saved measurement cell: Measurement start uses the cell sample at 0, 0. Ground Y 64. Approximate. Not this column. Not a validated surface. The distance was not recalculated.")).toBeTruthy();
    expect(screen.getByText("Saved route cell: Path start uses the cell sample at 0, 0. Ground Y 64. Approximate. Not this column. Not a validated surface. The length was not recalculated.")).toBeTruthy();
    expect(screen.queryByText(/Measurement end uses/)).toBeNull();
    expect(screen.queryByText(/Path end uses/)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("Placing route cell: Path end uses the cell sample at 0, 0. Ground Y 64. Approximate. Not this column. Not a validated surface. The length was not recalculated.")).toBeTruthy();
    expect(screen.getByText("Placing route ground: Path start ground Y 64. Approximate. Not a validated surface. The length was not recalculated.")).toBeTruthy();
    const storedMeasure = JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}") as { fromX: number; toX: number };
    const storedRoutes = JSON.parse(localStorage.getItem("3dmc.routes.v1") ?? "[]") as { toX: number }[];
    expect(storedMeasure).toMatchObject({ fromX: 1, toX: 80 });
    expect(storedRoutes[0]?.toX).toBe(80);
    fireEvent.click(screen.getByRole("button", { name: "Layers" }));
    fireEvent.click(screen.getByLabelText("Show view coordinates"));
    expect(screen.getByText("Saved measurement cell: Measurement start uses a cell sample. Ground Y is approximate. Not this column. Not a validated surface. The distance was not recalculated.")).toBeTruthy();
    expect(screen.getByText("Saved route cell: Path start uses a cell sample. Ground Y is approximate. Not this column. Not a validated surface. The length was not recalculated.")).toBeTruthy();
    expect(screen.queryByText(/Placing route cell/)).toBeNull();
    expect(screen.queryByText("Saved measurement cell: Measurement start uses the cell sample at 0, 0. Ground Y 64. Approximate. Not this column. Not a validated surface. The distance was not recalculated.")).toBeNull();
    vi.unstubAllGlobals();
  });

  it("names a cell sample that does not cover the pin being placed", async () => {
    vi.stubGlobal("fetch", vi.fn(async (input: string) => {
      if (String(input).includes("ground=1")) {
        return new Response([
          "origin=predicted accuracy=approximate component=ground water=unsupported vegetation=unsupported",
          "x=0 z=0 ground_y=64",
        ].join("\n"), { status: 200 });
      }
      return new Response(predictedSample, { status: 200 });
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));
    expect(await screen.findByText("Java 1.21.11 · Biomes Approximate · Water Unsupported")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    fireEvent.contextMenu(screen.getByRole("region", { name: "Predicted biome sample" }), { clientX: 0.05, clientY: 0 });
    expect(screen.getByText("Placing marker cell: Camp uses the cell sample at 0, 0. Ground Y 64. Approximate. Not this marker. Not a validated surface. Not a generated location.")).toBeTruthy();
    expect(screen.getByText("Y unknown")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]")).toEqual([]);
    fireEvent.click(screen.getByRole("button", { name: "Layers" }));
    expect(screen.queryByText(/Placing marker cell/)).toBeNull();
    vi.unstubAllGlobals();
  });

  it("hides the ground Y number with the view coordinates", async () => {
    localStorage.setItem("3dmc.layers.v1", JSON.stringify({ coordinates: false, markers: true, opacity: 100 }));
    vi.stubGlobal("fetch", vi.fn(async (input: string) => {
      if (String(input).includes("ground=1")) {
        return new Response([
          "origin=predicted accuracy=approximate component=ground water=unsupported vegetation=unsupported",
          "x=0 z=0 ground_y=64",
        ].join("\n"), { status: 200 });
      }
      return new Response(predictedSample, { status: 200 });
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));
    expect(await screen.findByText("Ground Y is approximate. The number is hidden with the view coordinates. Not a validated surface.")).toBeTruthy();
    expect(screen.queryByText("Ground Y 64. Approximate. Not a validated surface.")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("Start ground Y is approximate. End ground Y is unknown. Not a validated surface. The distance was not recalculated.")).toBeTruthy();
    expect(screen.queryByText("Start ground Y 64. Approximate. End ground Y is unknown. Not a validated surface. The distance was not recalculated.")).toBeNull();
    vi.unstubAllGlobals();
  });

  it("leaves ground elevation unsupported outside the Overworld", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response(predictedSample, { status: 200 })));
    render(<App />);
    fireEvent.change(screen.getByLabelText("Dimension"), { target: { value: "Nether" } });
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));
    expect(await screen.findByText("Ground elevation at this view is unsupported. Not a validated surface.")).toBeTruthy();
    vi.unstubAllGlobals();
  });

  it("does not sample an unimplemented edition", () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    render(<App />);
    fireEvent.change(screen.getByLabelText("Edition"), { target: { value: "Bedrock" } });
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));
    expect(screen.getByRole("status").textContent).toBe("Bedrock generation is unsupported.");
    expect(fetchMock).not.toHaveBeenCalled();
    vi.unstubAllGlobals();
  });

  it("keeps the current sample when a load is cancelled", async () => {
    let hold = false;
    const fetchMock = vi.fn((input: string) => {
      if (hold) return new Promise<Response>(() => undefined);
      if (input.includes("ground=1")) {
        return Promise.resolve(new Response([
          "origin=predicted accuracy=approximate component=ground water=unsupported vegetation=unsupported",
          "x=-768 z=-512 ground_y=70",
        ].join("\n"), { status: 200 }));
      }
      return Promise.resolve(new Response(predictedSample, { status: 200 }));
    });
    vi.stubGlobal("fetch", fetchMock);
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));
    expect(await screen.findByText("Java 1.21.11 · Biomes Approximate · Water Unsupported")).toBeTruthy();
    hold = true;
    fireEvent.change(screen.getByLabelText("Version"), { target: { value: "26.3" } });
    const cancel = screen.getByRole("button", { name: "Cancel" });
    await waitFor(() => expect(cancel.hasAttribute("disabled")).toBe(false));
    fireEvent.click(cancel);
    expect(screen.getByRole("status").textContent).toBe("Generation cancelled. The previous sample stays.");
    expect(screen.getByText("Java 1.21.11 · Biomes Approximate · Water Unsupported")).toBeTruthy();
    vi.unstubAllGlobals();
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
    fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
    expect(screen.getByRole("status").textContent).toBe("Enter valid integer X and Z coordinates.");
    expect(screen.getByText("Simulated picture. This is not a generated Minecraft world.")).toBeTruthy();
  });

  it("overrides the synthetic foundation elevation and restores the recommendation", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Foundation" }));
    expect(screen.getByText("Synthetic fixture. Fifty solid columns. Not a generated Minecraft world.")).toBeTruthy();
    expect(screen.getByText("Ground. Water. Not ground. Vegetation. Not ground. Structure. Not ground. Unknown. Not counted as ground. Not a world profile.")).toBeTruthy();
    expect(screen.getByText("Water interference 0. Tree removal 0. Existing structures 0. Unknown 0. The fifty columns are ground.")).toBeTruthy();
    expect(screen.getByText("Water interference 1. Tree removal 1. Existing structures 1. Unknown 1. That labelled sample is not the footprint.")).toBeTruthy();
    expect(screen.getByText("Span minimum 64, maximum 68, variation 4. Not a biome classification.")).toBeTruthy();
    expect(screen.getByText("Footprint width 10, depth 5. 50 columns. Slope is not classified.")).toBeTruthy();
    expect(screen.getByText("Hand-written collision. Terrain 1. Vegetation 1. Liquid 1. Structure 1. Intentional air 1. Unknown 1. Not a schematic file.")).toBeTruthy();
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
    fireEvent.change(screen.getByLabelText("First placement block Y"), { target: { value: "400" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply elevation" }));
    expect(screen.getByRole("status").textContent).toBe("That height is outside the vertical world.");
    expect(screen.getByText("Cut").nextElementSibling?.textContent).toBe("100");

    fireEvent.click(screen.getByRole("button", { name: "Restore recommendation" }));
    expect(screen.getByText("Using the recommendation.")).toBeTruthy();
    expect(screen.getByText("Applied placement Y").nextElementSibling?.textContent).toBe("67");
    expect(screen.getByText("Cut").nextElementSibling?.textContent).toBe("30");
    expect(screen.getByText("Fill").nextElementSibling?.textContent).toBe("30");
    expect(screen.getByText("Simulated picture. This is not a generated Minecraft world.")).toBeTruthy();
  });

  it("hides the synthetic recommendation when it exceeds the cut plus fill limit", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Foundation" }));
    fireEvent.change(screen.getByLabelText("Maximum cut plus fill"), { target: { value: "0" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply limit" }));
    expect(screen.getByText("No valid match on this fixture.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.foundation-limit.v1") ?? "{}").limit).toBe(0);
    expect(screen.getByText("Applied placement Y").nextElementSibling?.textContent).toBe("none");
    expect(screen.queryByText("Using the recommendation.")).toBeNull();

    fireEvent.change(screen.getByLabelText("First placement block Y"), { target: { value: "65" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply elevation" }));
    expect(screen.getByText("Manual override.")).toBeTruthy();
    expect(screen.getByText("Applied placement Y").nextElementSibling?.textContent).toBe("65");

    fireEvent.change(screen.getByLabelText("Maximum cut plus fill"), { target: { value: "" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply limit" }));
    expect(screen.getByText("Manual override.")).toBeTruthy();
    expect(screen.getByText("Applied placement Y").nextElementSibling?.textContent).toBe("65");
    expect(JSON.parse(localStorage.getItem("3dmc.foundation-limit.v1") ?? "{}").limit).toBeNull();
  });

  it("restores a saved cut plus fill limit", () => {
    window.localStorage.setItem("3dmc.foundation-limit.v1", JSON.stringify({ limit: 0 }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Foundation" }));
    expect(screen.getByText("The recommendation exceeds the cut plus fill limit.")).toBeTruthy();
    expect(screen.getByLabelText("Maximum cut plus fill")).toHaveProperty("value", "0");
  });

  it("drops example villages when the dimension changes", () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText("Dimension"), { target: { value: "Nether" } });
    expect(screen.queryByText("Example structure")).toBeNull();
    expect(screen.getAllByText("Catalog entry · location unknown").length).toBeGreaterThan(0);
    expect(screen.getByText("Demo terrain · Simulated")).toBeTruthy();
  });

  it("does not offer buried treasure in search", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Village" }));
    fireEvent.change(screen.getByPlaceholderText("Name or describe…"), { target: { value: "buried" } });
    expect(screen.getByText("No matching catalog entries in this dimension.")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Buried Treasure" })).toBeNull();
  });

  it("hides a catalog group and keeps the current selection", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Village" }));
    expect(screen.getByRole("heading", { name: "Structures and features" })).toBeTruthy();
    fireEvent.click(screen.getByLabelText("Show Structures and features"));
    expect(screen.queryByRole("heading", { name: "Structures and features" })).toBeNull();
    expect(screen.getByRole("heading", { name: "Biomes" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Village" })).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.catalog-groups.v1") ?? "[]")).toEqual(["Structures and features"]);
    fireEvent.click(screen.getByLabelText("Show Structures and features"));
    expect(screen.getByRole("heading", { name: "Structures and features" })).toBeTruthy();
  });

  it("moves a simulated view and keeps the generated-world disclaimer", () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText("X"), { target: { value: "12" } });
    fireEvent.change(screen.getByLabelText("Z"), { target: { value: "-4" } });
    fireEvent.click(screen.getByRole("button", { name: "Go" }));
    expect(screen.getByRole("status").textContent).toBe("Simulated view moved. Not a generated Minecraft location.");
    expect(screen.getByText("Simulated view X: 12 Z: -4")).toBeTruthy();
    expect(screen.getByText("Simulated picture. This is not a generated Minecraft world.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
    expect(screen.getByText("Simulated zoom: 2×")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Go to spawn" }));
    expect(screen.getByText("Simulated view X: 0 Z: 0")).toBeTruthy();
    expect(screen.getByText("Chunk 0, 0. Not a generated chunk.")).toBeTruthy();
  });

  it("saves guest workspace text in this browser", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(screen.getByRole("status").textContent).toBe("Saved in this browser. It is not synced.");
    const stored = JSON.parse(localStorage.getItem("3dmc.workspace.v1") ?? "{}") as { seed?: unknown };
    expect(stored.seed).toBe("847291630");
    expect(typeof stored.seed).toBe("string");
    fireEvent.change(screen.getByLabelText("Seed"), { target: { value: "12.5" } });
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(screen.getByRole("status").textContent).toBe("A seed is a decimal string.");
    expect(JSON.parse(localStorage.getItem("3dmc.workspace.v1") ?? "{}").seed).toBe("847291630");
    fireEvent.change(screen.getByLabelText("Seed"), { target: { value: "847291630" } });
    fireEvent.change(screen.getByLabelText("Edition"), { target: { value: "Bedrock" } });
    fireEvent.change(screen.getByLabelText("Version"), { target: { value: "26.3" } });
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    cleanup();
    render(<App />);
    expect(screen.getByLabelText("Edition")).toHaveProperty("value", "Bedrock");
    expect(screen.getByLabelText("Version")).toHaveProperty("value", "26.3");
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));
    expect(screen.getByRole("status").textContent).toBe("Bedrock generation is unsupported.");
  });

  it("shows a name match without a world coordinate", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Village" }));
    fireEvent.change(screen.getByPlaceholderText("Name or describe…"), { target: { value: "plains" } });
    expect(screen.getAllByText("Name match").length).toBeGreaterThan(0);
    expect(screen.getByText("Location unknown. Catalog entries have no coordinates.")).toBeTruthy();
  });

  it("hides coordinates and marker names without deleting the marker", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    fireEvent.contextMenu(screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" }));
    fireEvent.click(screen.getByRole("button", { name: "Save marker here" }));
    expect(screen.getByText("Saved markers: Camp, White. Simulated.")).toBeTruthy();
    expect(screen.getByText("View is at Camp. Simulated.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Layers" }));
    expect(screen.getByText("Interface layers. Not a graphics preset and not a world overlay.")).toBeTruthy();
    fireEvent.click(screen.getByLabelText("Show saved markers"));
    expect(screen.queryByText("Saved markers: Camp, White. Simulated.")).toBeNull();
    expect(screen.queryByText("View is at Camp. Simulated.")).toBeNull();
    expect(JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]")).toEqual([
      expect.objectContaining({ name: "Camp", origin: "simulated" }),
    ]);
    fireEvent.click(screen.getByLabelText("Show view coordinates"));
    expect(screen.getAllByText("View coordinates hidden.").length).toBeGreaterThan(0);
    expect(screen.queryByText("Chunk 0, 0. Not a generated chunk.")).toBeNull();
    fireEvent.change(screen.getByLabelText("Overlay opacity"), { target: { value: "50" } });
    expect(screen.getByText("Illustrative Minecraft terrain reference").parentElement?.style.opacity).toBe("0.5");
  });

  it("renames a collapsed rail control", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Collapse sidebar" }));
    expect(screen.getByRole("button", { name: "Expand sidebar" }).getAttribute("aria-expanded")).toBe("false");
    expect(JSON.parse(localStorage.getItem("3dmc.panels.v1") ?? "{}").toolsClosed).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Expand sidebar" }));
    expect(screen.getByRole("button", { name: "Collapse sidebar" }).getAttribute("aria-expanded")).toBe("true");
    fireEvent.click(screen.getByRole("button", { name: "Collapse search" }));
    expect(screen.getByRole("button", { name: "Expand search" }).getAttribute("aria-expanded")).toBe("false");
    expect(JSON.parse(localStorage.getItem("3dmc.panels.v1") ?? "{}").searchClosed).toBe(true);
  });

  it("restores the open tool", () => {
    window.localStorage.setItem("3dmc.tool.v1", JSON.stringify({ tool: "foundation" }));
    render(<App />);
    expect(screen.getByLabelText("Maximum cut plus fill")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    expect(screen.queryByLabelText("Maximum cut plus fill")).toBeNull();
    expect(JSON.parse(localStorage.getItem("3dmc.tool.v1") ?? "{}").tool).toBe("markers");
  });

  it("marks the open tool as pressed when the sidebar is collapsed", () => {
    window.localStorage.setItem("3dmc.tool.v1", JSON.stringify({ tool: "foundation" }));
    window.localStorage.setItem("3dmc.panels.v1", JSON.stringify({ toolsClosed: true, searchClosed: false }));
    render(<App />);
    expect(screen.getByRole("button", { name: "Foundation" }).getAttribute("aria-pressed")).toBe("true");
    expect(screen.getAllByRole("button", { name: "Explore" })[1]?.getAttribute("aria-pressed")).toBe("false");
  });

  it("keeps each tool name when the sidebar is collapsed", () => {
    window.localStorage.setItem("3dmc.panels.v1", JSON.stringify({ toolsClosed: true, searchClosed: false }));
    render(<App />);
    expect(screen.getAllByRole("button", { name: "Explore" })).toHaveLength(2);
    expect(screen.getByRole("button", { name: "Markers" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Build planning" })).toBeTruthy();
  });

  it("restores a collapsed sidebar and search", () => {
    window.localStorage.setItem("3dmc.panels.v1", JSON.stringify({ toolsClosed: true, searchClosed: true }));
    render(<App />);
    expect(screen.getByRole("button", { name: "Expand sidebar" }).getAttribute("aria-expanded")).toBe("false");
    expect(screen.getByRole("button", { name: "Expand search" }).getAttribute("aria-expanded")).toBe("false");
  });

  it("measures a simulated plan and stores a simulated marker", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("Simulated distance. Not a measured Minecraft path.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Measure distance" }));
    expect(screen.getByText("Distance 5")).toBeTruthy();
    expect(screen.getByText("From chunk 0, 0 to chunk 0, 0. Not a generated chunk.")).toBeTruthy();
    expect(screen.getByText("Elevation is unknown.")).toBeTruthy();
    expect(screen.getByText("Proposed elevation is unknown. Ground elevation is unknown.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Measure waypoint X"), { target: { value: "0" } });
    fireEvent.change(screen.getByLabelText("Measure waypoint Z"), { target: { value: "4" } });
    fireEvent.click(screen.getByRole("button", { name: "Measure distance" }));
    expect(screen.getByText("Distance 7. Includes one waypoint.")).toBeTruthy();
    expect(screen.getByText("From chunk 0, 0 to chunk 0, 0. Through chunk 0, 0. Not a generated chunk.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Measure waypoint Z"), { target: { value: "" } });
    fireEvent.click(screen.getByRole("button", { name: "Measure distance" }));
    expect(screen.getByRole("status").textContent).toBe("Enter both waypoint coordinates or leave both blank.");
    expect(screen.getByText("Distance 7. Includes one waypoint.")).toBeTruthy();
    expect(screen.getByText("From chunk 0, 0 to chunk 0, 0. Through chunk 0, 0. Not a generated chunk.")).toBeTruthy();
    expect(screen.getByText("Synthetic scenic fixture. Not a world view.")).toBeTruthy();
    expect(screen.getByText("Flat ground: clear. Obstacle none.")).toBeTruthy();
    expect(screen.getByText("Raised middle: obstructed. Obstacle none.")).toBeTruthy();
    expect(screen.getByText("Marked obstacle: clear. Obstacle approximate.")).toBeTruthy();
    expect(screen.getByText("This measurement stays in this browser. It is not a Minecraft path.")).toBeTruthy();
    cleanup();
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    expect(screen.getByText("Distance 7. Includes one waypoint.")).toBeTruthy();
    expect(screen.getByLabelText("Measure waypoint X")).toHaveProperty("value", "0");
    expect(screen.getByLabelText("Measure waypoint Z")).toHaveProperty("value", "4");
    expect(screen.getByText("From chunk 0, 0 to chunk 0, 0. Through chunk 0, 0. Not a generated chunk.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Seed"), { target: { value: "1" } });
    expect(screen.getByText("This measurement was saved for a different seed. The distance was not recalculated.")).toBeTruthy();
    expect(screen.getByText("Distance 7. Includes one waypoint.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Seed"), { target: { value: "847291630" } });
    expect(screen.queryByText("This measurement was saved for a different seed. The distance was not recalculated.")).toBeNull();
    fireEvent.change(screen.getByLabelText("Edition"), { target: { value: "Bedrock" } });
    expect(screen.getByText("This measurement was saved for a different edition. The distance was not recalculated.")).toBeTruthy();
    expect(screen.getByText("Distance 7. Includes one waypoint.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Edition"), { target: { value: "Java" } });
    expect(screen.queryByText("This measurement was saved for a different edition. The distance was not recalculated.")).toBeNull();
    fireEvent.change(screen.getByLabelText("Version"), { target: { value: "26.3" } });
    expect(screen.getByText("This measurement was saved for a different version. The distance was not recalculated.")).toBeTruthy();
    expect(screen.getByText("Distance 7. Includes one waypoint.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Version"), { target: { value: "1.21.11" } });
    expect(screen.queryByText("This measurement was saved for a different version. The distance was not recalculated.")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    fireEvent.contextMenu(screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" }));
    fireEvent.click(screen.getByRole("button", { name: "Save marker here" }));
    expect(screen.getByText("Simulated marker. Not a generated location.")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Camp 0, 0" })).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]")).toEqual([
      expect.objectContaining({ name: "Camp", x: 0, z: 0, origin: "simulated" }),
    ]);
  });

  it("saves a proposed elevation without changing the measured distance", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    fireEvent.change(screen.getByLabelText("Measure proposed Y"), { target: { value: "200" } });
    fireEvent.click(screen.getByRole("button", { name: "Measure distance" }));
    expect(screen.getByText("Distance 5")).toBeTruthy();
    expect(screen.getByText("Proposed Y 200. Ground elevation is unknown.")).toBeTruthy();
    expect(screen.queryByText("Proposed elevation is unknown. Ground elevation is unknown.")).toBeNull();
    fireEvent.change(screen.getByLabelText("Dimension"), { target: { value: "Nether" } });
    expect(screen.getByText("The saved proposed elevation is outside this dimension. The distance was not recalculated.")).toBeTruthy();
    expect(screen.getByText("Distance 5")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Dimension"), { target: { value: "Overworld" } });
    fireEvent.change(screen.getByLabelText("Measure proposed Y"), { target: { value: "400" } });
    fireEvent.click(screen.getByRole("button", { name: "Measure distance" }));
    expect(screen.getByRole("status").textContent).toBe("That height is outside the vertical world.");
    expect(screen.getByText("Distance 5")).toBeTruthy();
    expect(screen.getByText("Proposed Y 200. Ground elevation is unknown.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Clear measurement" }));
    expect(screen.getByText("Elevation is unknown.")).toBeTruthy();
    expect(screen.getByText("Proposed elevation is unknown. Ground elevation is unknown.")).toBeTruthy();
    expect(screen.getByText("Distance not measured")).toBeTruthy();
  });

  it("names a saved measurement when the dimension differs", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    fireEvent.click(screen.getByRole("button", { name: "Measure distance" }));
    expect(screen.getByText("Distance 5")).toBeTruthy();
    expect(screen.queryByText("This measurement was saved for a different dimension. The distance was not recalculated.")).toBeNull();
    fireEvent.change(screen.getByLabelText("Dimension"), { target: { value: "Nether" } });
    expect(screen.getByText("Distance 5")).toBeTruthy();
    expect(screen.getByText("This measurement was saved for a different dimension. The distance was not recalculated.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.measure.v1") ?? "{}").dimension).toBe("Overworld");
    fireEvent.change(screen.getByLabelText("Dimension"), { target: { value: "Overworld" } });
    expect(screen.queryByText("This measurement was saved for a different dimension. The distance was not recalculated.")).toBeNull();
  });

  it("copies measurement metadata without terrain", () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    fireEvent.click(screen.getByRole("button", { name: "Measure distance" }));
    fireEvent.click(screen.getByRole("button", { name: "Copy measurement metadata" }));
    expect(screen.getByRole("status").textContent).toBe("Copied measurement metadata. It has no terrain.");
    const copied = JSON.parse(String(writeText.mock.calls[0]?.[0])) as Record<string, unknown>;
    expect(copied).toEqual({ fromX: 0, fromZ: 0, toX: 3, toZ: 4, seed: "847291630", edition: "Java", versionLabel: "1.21.11", dimension: "Overworld" });
    expect(copied.terrain).toBeUndefined();
  });

  it("clears a saved measurement from this browser", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    fireEvent.click(screen.getByRole("button", { name: "Measure distance" }));
    expect(screen.getByText("Distance 5")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Clear measurement" }));
    expect(screen.getByRole("status").textContent).toBe("Cleared the saved measurement. It was not a Minecraft path.");
    expect(screen.getByText("Distance not measured")).toBeTruthy();
    expect(screen.getByLabelText("Measure from X")).toHaveProperty("value", "0");
    expect(screen.getByLabelText("Measure to X")).toHaveProperty("value", "3");
    expect(localStorage.getItem("3dmc.measure.v1")).toBeNull();
  });

  it("names a saved marker when the dimension differs", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    fireEvent.contextMenu(screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" }));
    fireEvent.click(screen.getByRole("button", { name: "Save marker here" }));
    expect(screen.queryByText("This marker was saved for a different dimension. The coordinates were not moved.")).toBeNull();
    fireEvent.change(screen.getByLabelText("Dimension"), { target: { value: "Nether" } });
    expect(screen.getByRole("button", { name: "Camp 0, 0" })).toBeTruthy();
    expect(screen.getByText("This marker was saved for a different dimension. The coordinates were not moved.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]")[0].dimension).toBe("Overworld");
    fireEvent.change(screen.getByLabelText("Dimension"), { target: { value: "Overworld" } });
    expect(screen.queryByText("This marker was saved for a different dimension. The coordinates were not moved.")).toBeNull();
  });

  it("names a saved marker when the seed differs", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    fireEvent.contextMenu(screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" }));
    fireEvent.click(screen.getByRole("button", { name: "Save marker here" }));
    expect(screen.queryByText("This marker was saved for a different seed. The coordinates were not moved.")).toBeNull();
    fireEvent.change(screen.getByLabelText("Seed"), { target: { value: "1" } });
    expect(screen.getByRole("button", { name: "Camp 0, 0" })).toBeTruthy();
    expect(screen.getByText("This marker was saved for a different seed. The coordinates were not moved.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]")[0].seed).toBe("847291630");
    fireEvent.change(screen.getByLabelText("Seed"), { target: { value: "847291630" } });
    expect(screen.queryByText("This marker was saved for a different seed. The coordinates were not moved.")).toBeNull();
  });

  it("names a saved marker when the edition differs", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    fireEvent.contextMenu(screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" }));
    fireEvent.click(screen.getByRole("button", { name: "Save marker here" }));
    expect(screen.queryByText("This marker was saved for a different edition. The coordinates were not moved.")).toBeNull();
    fireEvent.change(screen.getByLabelText("Edition"), { target: { value: "Bedrock" } });
    expect(screen.getByRole("button", { name: "Camp 0, 0" })).toBeTruthy();
    expect(screen.getByText("This marker was saved for a different edition. The coordinates were not moved.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]")[0].edition).toBe("Java");
    fireEvent.change(screen.getByLabelText("Edition"), { target: { value: "Java" } });
    expect(screen.queryByText("This marker was saved for a different edition. The coordinates were not moved.")).toBeNull();
  });

  it("names a saved marker when the version differs", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    fireEvent.contextMenu(screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" }));
    fireEvent.click(screen.getByRole("button", { name: "Save marker here" }));
    expect(screen.queryByText("This marker was saved for a different version. The coordinates were not moved.")).toBeNull();
    fireEvent.change(screen.getByLabelText("Version"), { target: { value: "26.3" } });
    expect(screen.getByRole("button", { name: "Camp 0, 0" })).toBeTruthy();
    expect(screen.getByText("This marker was saved for a different version. The coordinates were not moved.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]")[0].versionLabel).toBe("1.21.11");
    fireEvent.change(screen.getByLabelText("Version"), { target: { value: "1.21.11" } });
    expect(screen.queryByText("This marker was saved for a different version. The coordinates were not moved.")).toBeNull();
  });

  it("copies marker metadata without terrain", () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    fireEvent.contextMenu(screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" }));
    fireEvent.click(screen.getByRole("button", { name: "Save marker here" }));
    fireEvent.click(screen.getByRole("button", { name: "Copy Camp metadata" }));
    expect(screen.getByRole("status").textContent).toBe("Copied marker metadata. It has no terrain.");
    const copied = JSON.parse(String(writeText.mock.calls[0]?.[0])) as Record<string, unknown>;
    expect(copied).toEqual({ name: "Camp", x: 0, z: 0, color: "white", origin: "simulated", dimension: "Overworld", seed: "847291630", edition: "Java", versionLabel: "1.21.11" });
    expect(copied.terrain).toBeUndefined();
  });

  it("renames a marker without moving it", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    fireEvent.contextMenu(screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" }));
    fireEvent.click(screen.getByRole("button", { name: "Save marker here" }));
    fireEvent.click(screen.getByRole("button", { name: "Camp 0, 0" }));
    fireEvent.change(screen.getByLabelText("Marker name"), { target: { value: "Lookout" } });
    fireEvent.click(screen.getByRole("button", { name: "Update marker" }));
    expect(screen.getByRole("button", { name: "Lookout 0, 0" })).toBeTruthy();
    expect(screen.getByText("Saved markers: Lookout, White. Simulated.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]")).toEqual([
      expect.objectContaining({ name: "Lookout", x: 0, z: 0, origin: "simulated" }),
    ]);
  });

  it("keeps a marker chunk when the view moves", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    fireEvent.contextMenu(screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" }));
    fireEvent.click(screen.getByRole("button", { name: "Save marker here" }));
    expect(screen.getAllByText("Chunk 0, 0. Not a generated chunk.").length).toBeGreaterThan(0);
    fireEvent.change(screen.getByLabelText("X"), { target: { value: "20" } });
    fireEvent.change(screen.getByLabelText("Z"), { target: { value: "0" } });
    fireEvent.click(screen.getByRole("button", { name: "Go" }));
    expect(screen.getByText("Chunk 1, 0. Not a generated chunk.")).toBeTruthy();
    expect(screen.getByText("Chunk 0, 0. Not a generated chunk.")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Camp 0, 0" })).toBeTruthy();
  });

  it("moves the view to a marker without moving the marker", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    fireEvent.contextMenu(screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" }));
    fireEvent.click(screen.getByRole("button", { name: "Save marker here" }));
    fireEvent.change(screen.getByLabelText("X"), { target: { value: "20" } });
    fireEvent.change(screen.getByLabelText("Z"), { target: { value: "0" } });
    fireEvent.click(screen.getByRole("button", { name: "Go" }));
    expect(screen.getByText("Simulated view X: 20 Z: 0")).toBeTruthy();
    expect(screen.getByText("View is not at a saved marker.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Show Camp" }));
    expect(screen.getByRole("status").textContent).toBe("Simulated view moved to the marker. Not a generated location.");
    expect(screen.getByText("Simulated view X: 0 Z: 0")).toBeTruthy();
    expect(screen.getByText("View is at Camp. Simulated.")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Camp 0, 0" })).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]")).toEqual([
      expect.objectContaining({ name: "Camp", x: 0, z: 0, origin: "simulated" }),
    ]);
  });

  it("stays at spawn when the view is already there", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Go to spawn" }));
    expect(screen.getByRole("status").textContent).toBe("Simulated view is already at 0, 0.");
    expect(screen.getByText("Simulated view X: 0 Z: 0")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("X"), { target: { value: "0" } });
    fireEvent.change(screen.getByLabelText("Z"), { target: { value: "0" } });
    fireEvent.click(screen.getByRole("button", { name: "Go" }));
    expect(screen.getByRole("status").textContent).toBe("Simulated view is already there.");
  });

  it("leaves the selection when the catalog has no match", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Village" }));
    const field = screen.getByPlaceholderText("Name or describe…");
    fireEvent.change(field, { target: { value: "zzzz-no-such" } });
    fireEvent.keyDown(field, { key: "Enter" });
    expect(screen.getByRole("status").textContent).toBe("No catalog match.");
    expect(screen.getByRole("button", { name: "Village" })).toBeTruthy();
  });

  it("stays at a marker when the view is already there", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    fireEvent.contextMenu(screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" }));
    fireEvent.click(screen.getByRole("button", { name: "Save marker here" }));
    fireEvent.click(screen.getByRole("button", { name: "Show Camp" }));
    expect(screen.getByRole("status").textContent).toBe("Simulated view is already at the marker.");
    expect(screen.getByText("Simulated view X: 0 Z: 0")).toBeTruthy();
  });

  it("stops zoom at the ends of the scale", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Zoom out" }));
    expect(screen.getByRole("status").textContent).toBe("Simulated zoom stays at 1×.");
    expect(screen.getByText("Simulated zoom: 1×")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
    fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
    fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
    fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
    expect(screen.getByRole("status").textContent).toBe("Simulated zoom stays at 8×.");
    expect(screen.getByText("Simulated zoom: 8×")).toBeTruthy();
  });

  it("shows a hand-written gap that does not fill air", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("Hand-written gap. Required fill 0. Unknown 1. Air is not soil. Not a built route.")).toBeTruthy();
  });

  it("names a measurement whose ends are the same point", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Measure" }));
    fireEvent.change(screen.getByLabelText("Measure to X"), { target: { value: "0" } });
    fireEvent.change(screen.getByLabelText("Measure to Z"), { target: { value: "0" } });
    fireEvent.click(screen.getByRole("button", { name: "Measure distance" }));
    expect(screen.getByText("Distance 0")).toBeTruthy();
    expect(screen.getByText("The ends are the same point. This is not a path.")).toBeTruthy();
    expect(screen.getByLabelText("Measure from X")).toHaveProperty("value", "0");
  });

  it("refuses a project seed outside the decimal range", () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText("Seed"), { target: { value: "9223372036854775808" } });
    fireEvent.click(screen.getByRole("button", { name: "My Worlds" }));
    fireEvent.change(screen.getByLabelText("Project name"), { target: { value: "Range check" } });
    fireEvent.click(screen.getByRole("button", { name: "Save local project" }));
    expect(screen.getByRole("status").textContent).toBe("A project seed is a decimal string.");
    expect(screen.queryByRole("button", { name: "Range check" })).toBeNull();
    expect(localStorage.getItem("3dmc.projects.v1")).toBeNull();
  });

  it("leaves out a saved marker outside the horizontal world", () => {
    localStorage.setItem("3dmc.markers.v1", JSON.stringify([
      { id: "camp", name: "Camp", x: 12, z: -4, origin: "simulated" },
      { id: "far", name: "Far", x: 30000001, z: 0, origin: "simulated" },
    ]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    expect(screen.getByRole("button", { name: "Camp 12, -4" })).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Far 30000001, 0" })).toBeNull();
  });

  it("keeps the workspace when the saved seed is not decimal", () => {
    localStorage.setItem("3dmc.workspace.v1", JSON.stringify({
      seed: "12.5",
      viewX: 12,
      viewZ: -4,
      zoom: 2,
      edition: "Java",
      versionLabel: "1.21.11",
      dimension: "Overworld",
    }));
    render(<App />);
    expect(screen.getByLabelText("Seed")).toHaveProperty("value", "847291630");
    expect(screen.getByText("Simulated view X: 12 Z: -4")).toBeTruthy();
    expect(screen.getByLabelText("Edition")).toHaveProperty("value", "Java");
    expect(screen.getByLabelText("Version")).toHaveProperty("value", "1.21.11");
  });

  it("keeps the view inside the horizontal world", () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText("X"), { target: { value: "30000001" } });
    fireEvent.change(screen.getByLabelText("Z"), { target: { value: "0" } });
    fireEvent.click(screen.getByRole("button", { name: "Go" }));
    expect(screen.getByRole("status").textContent).toBe("Those coordinates are outside the horizontal world.");
    expect(screen.getByText("Simulated view X: 0 Z: 0")).toBeTruthy();
  });

  it("keeps a hand-written placement inside the horizontal world", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Build planning" }));
    fireEvent.change(screen.getByLabelText("Placement X"), { target: { value: "30000001" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply placement" }));
    expect(screen.getByRole("status").textContent).toBe("Those coordinates are outside the horizontal world.");
    expect(screen.getByText("Hand-written placement X 0, Y 0, Z 0. Chunk 0, 0. Not a generated chunk. Not a schematic file.")).toBeTruthy();
  });

  it("refuses a placement height outside the current dimension", () => {
    window.localStorage.setItem("3dmc.schematic-transform.v1", JSON.stringify({
      turns: 0,
      placement: { x: 0, y: 400, z: 0 },
      countUnknownAir: false,
      mirrored: false,
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Build planning" }));
    expect(screen.getByText("A saved placement outside the world was discarded. The schematic file is still missing.")).toBeTruthy();
    expect(screen.getByText("Hand-written placement X 0, Y 0, Z 0. Chunk 0, 0. Not a generated chunk. Not a schematic file.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Placement Y"), { target: { value: "400" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply placement" }));
    expect(screen.getByRole("status").textContent).toBe("That height is outside the vertical world.");
    fireEvent.change(screen.getByLabelText("Placement Y"), { target: { value: "200" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply placement" }));
    expect(screen.getByText("Hand-written placement X 0, Y 200, Z 0. Chunk 0, 0. Not a generated chunk. Not a schematic file.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Dimension"), { target: { value: "Nether" } });
    expect(screen.getByText("The saved placement height is outside this dimension. It was not moved.")).toBeTruthy();
    expect(screen.getByText("Hand-written placement X 0, Y 200, Z 0. Chunk 0, 0. Not a generated chunk. Not a schematic file.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Placement Y"), { target: { value: "200" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply placement" }));
    expect(screen.getByRole("status").textContent).toBe("That height is outside the vertical world.");
    expect(screen.getByText("Hand-written placement X 0, Y 200, Z 0. Chunk 0, 0. Not a generated chunk. Not a schematic file.")).toBeTruthy();
  });

  it("copies the view without terrain", () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Copy view" }));
    expect(screen.getByRole("status").textContent).toBe("Copied the view. It has no terrain.");
    const copied = JSON.parse(String(writeText.mock.calls[0]?.[0])) as Record<string, unknown>;
    expect(copied).toEqual({ x: 0, z: 0, seed: "847291630", dimension: "Overworld", origin: "simulated" });
    expect(copied.terrain).toBeUndefined();
  });

  it("clears saved markers and leaves the view", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    fireEvent.contextMenu(screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" }));
    fireEvent.click(screen.getByRole("button", { name: "Save marker here" }));
    fireEvent.click(screen.getByRole("button", { name: "Clear saved markers" }));
    expect(screen.getByRole("status").textContent).toBe("Cleared the saved markers. They were not generated locations.");
    expect(screen.queryByRole("button", { name: "Camp 0, 0" })).toBeNull();
    expect(screen.getByLabelText("Marker name")).toHaveProperty("value", "Camp");
    expect(screen.getByText("Simulated view X: 0 Z: 0")).toBeTruthy();
    expect(localStorage.getItem("3dmc.markers.v1")).toBeNull();
  });

  it("restores site choices without moving the view", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Build planning" }));
    fireEvent.click(screen.getByLabelText("Prefer ground-64"));
    fireEvent.change(screen.getByLabelText("Maximum site total"), { target: { value: "0" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply site limit" }));
    fireEvent.click(screen.getByLabelText("Require classified slope"));
    fireEvent.click(screen.getByRole("button", { name: "Restore site choices" }));
    expect(screen.getByRole("status").textContent).toBe("Restored the site choices. The view was not moved.");
    expect(screen.getByText("ground-66: cut 30, fill 30. ground-64: cut 100, fill 0. No suitability percentage.")).toBeTruthy();
    expect(screen.getByLabelText("Require classified slope")).toHaveProperty("checked", false);
    expect(screen.getByLabelText("Prefer ground-64")).toHaveProperty("checked", false);
    expect(screen.getByLabelText("Maximum site total")).toHaveProperty("value", "");
    expect(screen.getByText("Simulated view X: 0 Z: 0")).toBeTruthy();
  });

  it("keeps a saved marker when the site limit removes the fixture sites", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    fireEvent.contextMenu(screen.getByRole("region", { name: "Illustrative Minecraft terrain reference" }));
    fireEvent.click(screen.getByRole("button", { name: "Save marker here" }));
    fireEvent.click(screen.getByRole("button", { name: "Build planning" }));
    fireEvent.change(screen.getByLabelText("Maximum site total"), { target: { value: "0" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply site limit" }));
    expect(screen.getByText("No valid match on this fixture. The total limit removed every site. This list does not raise that limit.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Markers" }));
    expect(screen.getByRole("button", { name: "Camp 0, 0" })).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.markers.v1") ?? "[]")).toEqual([
      expect.objectContaining({ name: "Camp", x: 0, z: 0, origin: "simulated" }),
    ]);
  });

  it("leaves unknown basement air unknown until it is explicitly counted", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Build planning" }));
    expect(screen.getByText("Mirrored layer: air solid / air unknown. Not a schematic file.")).toBeTruthy();
    expect(screen.getByText("Explicit clearance 2. Unknown air 1. A quarter turn does not change that. The footprint was not flattened. Not a schematic file.")).toBeTruthy();
    expect(screen.getByText("Layer after 0 quarter turns: solid air / unknown air. Not a schematic file.")).toBeTruthy();
    expect(screen.getByText("Turned cells. solid at X 0, Y 0, Z 0. air at X 1, Y 0, Z 0. unknown at X 0, Y 0, Z 1. air at X 1, Y 0, Z 1. Not a schematic file.")).toBeTruthy();
    expect(screen.getByText("Hand-written facing: east. Not a block state from a file.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Quarter turns"), { target: { value: "1" } });
    expect(screen.getByText("Layer after 1 quarter turn: unknown solid / air air. Not a schematic file.")).toBeTruthy();
    expect(screen.getByText("Turned cells. unknown at X 0, Y 0, Z 0. solid at X 1, Y 0, Z 0. air at X 0, Y 0, Z 1. air at X 1, Y 0, Z 1. Not a schematic file.")).toBeTruthy();
    expect(screen.getByText("Hand-written facing: south. Not a block state from a file.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Quarter turns"), { target: { value: "2" } });
    expect(screen.getByText("Turned cells. air at X 0, Y 0, Z 0. unknown at X 1, Y 0, Z 0. air at X 0, Y 0, Z 1. solid at X 1, Y 0, Z 1. Not a schematic file.")).toBeTruthy();
    expect(screen.getByText("Hand-written facing: west. Not a block state from a file.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Quarter turns"), { target: { value: "3" } });
    expect(screen.getByText("Turned cells. air at X 0, Y 0, Z 0. air at X 1, Y 0, Z 0. solid at X 0, Y 0, Z 1. unknown at X 1, Y 0, Z 1. Not a schematic file.")).toBeTruthy();
    expect(screen.getByText("Hand-written facing: north. Not a block state from a file.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Quarter turns"), { target: { value: "0" } });
    expect(screen.getByText("Explicit clearance 2. Unknown air 1. A quarter turn does not change that. The footprint was not flattened. Not a schematic file.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Count unknown air as clearance" }));
    expect(screen.getByText("Explicit clearance 3. Unknown air 0. Counted by an explicit choice. The footprint was not flattened. Not a schematic file.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Leave unknown air unknown" }));
    expect(screen.getByText("Explicit clearance 2. Unknown air 1. A quarter turn does not change that. The footprint was not flattened. Not a schematic file.")).toBeTruthy();
  });

  it("states the hand-written cell limit and refuses a longer route name", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Build planning" }));
    expect(screen.getByText("Hand-written layer has 4 cells. The limit is 8. This layer is within the limit. Not a schematic file.")).toBeTruthy();
    expect(screen.getByText("A 9-cell layer is over the limit of 8. It was not loaded. Not a schematic file.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.change(screen.getByLabelText("Route name"), { target: { value: "a".repeat(81) } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    expect(screen.getByRole("status").textContent).toBe("A name can be at most 80 characters.");
    expect(screen.queryByText(/length 3/)).toBeNull();
  });

  it("places the hand-written layer on integer coordinates and can reset it", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Build planning" }));
    expect(screen.getByText("Hand-written placement X 0, Y 0, Z 0. Chunk 0, 0. Not a generated chunk. Not a schematic file.")).toBeTruthy();
    expect(screen.getByText("Suggested placement X 0, Y 67, Z 0. The current placement overrides that suggestion. Not a schematic file.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Use suggested placement" }));
    expect(screen.getByText("Hand-written placement X 0, Y 67, Z 0. Chunk 0, 0. Not a generated chunk. Not a schematic file.")).toBeTruthy();
    expect(screen.getByText("Suggested placement X 0, Y 67, Z 0. The current placement matches that suggestion. Not a schematic file.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Placement X"), { target: { value: "16" } });
    fireEvent.change(screen.getByLabelText("Placement Y"), { target: { value: "5" } });
    fireEvent.change(screen.getByLabelText("Placement Z"), { target: { value: "-1" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply placement" }));
    expect(screen.getByText("Hand-written placement X 16, Y 5, Z -1. Chunk 1, -1. Not a generated chunk. Not a schematic file.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Show placement" }));
    expect(screen.getByRole("status").textContent).toBe("Simulated view moved to the hand-written placement. Not a generated location.");
    expect(screen.getByText("Simulated view X: 16 Z: -1")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Placement X"), { target: { value: "nope" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply placement" }));
    expect(screen.getByRole("status").textContent).toBe("Enter integer placement coordinates.");
    expect(screen.getByText("Hand-written placement X 16, Y 5, Z -1. Chunk 1, -1. Not a generated chunk. Not a schematic file.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Quarter turns"), { target: { value: "1" } });
    fireEvent.click(screen.getByRole("button", { name: "Count unknown air as clearance" }));
    fireEvent.click(screen.getByRole("button", { name: "Reset placement" }));
    expect(screen.getByText("Layer after 0 quarter turns: solid air / unknown air. Not a schematic file.")).toBeTruthy();
    expect(screen.getByText("Hand-written placement X 0, Y 0, Z 0. Chunk 0, 0. Not a generated chunk. Not a schematic file.")).toBeTruthy();
    expect(screen.getByText("Explicit clearance 3. Unknown air 0. Counted by an explicit choice. The footprint was not flattened. Not a schematic file.")).toBeTruthy();
    expect(screen.getByText("Simulated view X: 16 Z: -1")).toBeTruthy();
  });

  it("keeps the hand-written region offset when placement changes", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Build planning" }));
    const offset = "Region wing is X -16, Y 0, Z 32 from region main. Placement does not change that offset. Not a schematic file.";
    expect(screen.getByText(offset)).toBeTruthy();
    expect(screen.getByText("Hand-written regions. Region main at X 0, Y 0, Z 0. Region wing at X -16, Y 0, Z 32. Not a schematic file.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Placement X"), { target: { value: "16" } });
    fireEvent.change(screen.getByLabelText("Placement Y"), { target: { value: "5" } });
    fireEvent.change(screen.getByLabelText("Placement Z"), { target: { value: "-1" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply placement" }));
    expect(screen.getByText(offset)).toBeTruthy();
    expect(screen.getByText("Hand-written regions. Region main at X 16, Y 5, Z -1. Region wing at X 0, Y 5, Z 31. Not a schematic file.")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Quarter turns"), { target: { value: "1" } });
    expect(screen.getByText(offset)).toBeTruthy();
  });

  it("discards a malformed hand-written transform and keeps the default", () => {
    localStorage.setItem("3dmc.schematic-transform.v1", "not json");
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Build planning" }));
    expect(screen.getByText("A malformed transform was discarded. The schematic file is still missing.")).toBeTruthy();
    expect(screen.getByText("Hand-written placement X 0, Y 0, Z 0. Chunk 0, 0. Not a generated chunk. Not a schematic file.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.schematic-transform.v1") ?? "")).toMatchObject({ turns: 0, mirrored: false });
  });

  it("restores a hand-written transform when the panel opens again", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Build planning" }));
    expect(screen.getByText("Schematic file missing. The saved transform is not a preview.")).toBeTruthy();
    expect(screen.queryByText("A malformed transform was discarded. The schematic file is still missing.")).toBeNull();
    fireEvent.change(screen.getByLabelText("Placement X"), { target: { value: "16" } });
    fireEvent.change(screen.getByLabelText("Placement Y"), { target: { value: "5" } });
    fireEvent.change(screen.getByLabelText("Placement Z"), { target: { value: "-1" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply placement" }));
    fireEvent.change(screen.getByLabelText("Quarter turns"), { target: { value: "1" } });
    fireEvent.click(screen.getByRole("button", { name: "Count unknown air as clearance" }));
    fireEvent.click(screen.getByRole("button", { name: "Foundation" }));
    fireEvent.click(screen.getByRole("button", { name: "Build planning" }));
    expect(screen.getByText("Hand-written placement X 16, Y 5, Z -1. Chunk 1, -1. Not a generated chunk. Not a schematic file.")).toBeTruthy();
    expect(screen.getByText("Layer after 1 quarter turn: unknown solid / air air. Not a schematic file.")).toBeTruthy();
    expect(screen.getByText("Explicit clearance 3. Unknown air 0. Counted by an explicit choice. The footprint was not flattened. Not a schematic file.")).toBeTruthy();
    expect(screen.getByLabelText("Placement X")).toHaveProperty("value", "16");
  });

  it("saves a mirror of the hand-written layer and reset turns it off", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Build planning" }));
    expect(screen.getByText("Mirror is off.")).toBeTruthy();
    fireEvent.click(screen.getByLabelText("Mirror the layer"));
    expect(screen.getByText("Mirror is on. The layer is mirrored, then turned.")).toBeTruthy();
    expect(screen.getByText("Layer after 0 quarter turns: air solid / air unknown. Not a schematic file.")).toBeTruthy();
    expect(screen.getByText("Hand-written facing: west. Not a block state from a file.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Count unknown air as clearance" }));
    fireEvent.click(screen.getByRole("button", { name: "Foundation" }));
    fireEvent.click(screen.getByRole("button", { name: "Build planning" }));
    expect(screen.getByText("Mirror is on. The layer is mirrored, then turned.")).toBeTruthy();
    expect(screen.getByText("Explicit clearance 3. Unknown air 0. Counted by an explicit choice. The footprint was not flattened. Not a schematic file.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Reset placement" }));
    expect(screen.getByText("Mirror is off.")).toBeTruthy();
    expect(screen.getByText("Hand-written facing: east. Not a block state from a file.")).toBeTruthy();
    expect(screen.getByText("Layer after 0 quarter turns: solid air / unknown air. Not a schematic file.")).toBeTruthy();
    expect(screen.getByText("Explicit clearance 3. Unknown air 0. Counted by an explicit choice. The footprint was not flattened. Not a schematic file.")).toBeTruthy();
  });

  it("leaves an avoided site out of the list and keeps a linked route", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    fireEvent.change(screen.getByLabelText("Linked site"), { target: { value: "ground-66" } });
    fireEvent.click(screen.getByRole("button", { name: "Save route" }));
    fireEvent.click(screen.getByRole("button", { name: "Build planning" }));
    expect(screen.getByText(/ground-66: cut 30, fill 30/)).toBeTruthy();
    fireEvent.click(screen.getByLabelText("Avoid ground-66"));
    expect(screen.queryByText(/ground-66: cut 30, fill 30/)).toBeNull();
    expect(screen.queryByRole("button", { name: "Show ground-66" })).toBeNull();
    expect(screen.getByText(/ground-64: cut 100, fill 0/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Infrastructure" }));
    expect(screen.getByText("Path: length 3. Elevation unknown.")).toBeTruthy();
    expect(screen.getByText("Linked site ground-66 is not in the current list.")).toBeTruthy();
    expect(screen.queryByText("ground-66. Chunk 0, 0. Not a generated chunk.")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Build planning" }));
    fireEvent.click(screen.getByLabelText("Avoid ground-66"));
    expect(screen.getByText(/ground-66: cut 30, fill 30/)).toBeTruthy();
  });

  it("puts a preferred site first without a suitability percentage", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Build planning" }));
    expect(screen.getByText("ground-66: cut 30, fill 30. ground-64: cut 100, fill 0. No suitability percentage.")).toBeTruthy();
    fireEvent.click(screen.getByLabelText("Prefer ground-64"));
    expect(screen.getByText("ground-64: cut 100, fill 0, preferred. ground-66: cut 30, fill 30. No suitability percentage.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Foundation" }));
    fireEvent.click(screen.getByRole("button", { name: "Build planning" }));
    expect(screen.getByText("ground-64: cut 100, fill 0, preferred. ground-66: cut 30, fill 30. No suitability percentage.")).toBeTruthy();
    fireEvent.click(screen.getByLabelText("Prefer ground-64"));
    expect(screen.getByText("ground-66: cut 30, fill 30. ground-64: cut 100, fill 0. No suitability percentage.")).toBeTruthy();
  });

  it("restores a site limit, an avoid choice, and a preference", () => {
    const view = render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Build planning" }));
    fireEvent.click(screen.getByLabelText("Prefer ground-64"));
    fireEvent.click(screen.getByLabelText("Avoid ground-66"));
    fireEvent.click(screen.getByLabelText("Avoid ground-64"));
    fireEvent.change(screen.getByLabelText("Maximum site total"), { target: { value: "0" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply site limit" }));
    expect(screen.getByText("These site choices stay in this browser. They are not a world search.")).toBeTruthy();
    view.unmount();
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Build planning" }));
    expect(screen.getByLabelText("Prefer ground-64")).toHaveProperty("checked", true);
    expect(screen.getByLabelText("Avoid ground-66")).toHaveProperty("checked", true);
    expect(screen.getByLabelText("Avoid ground-64")).toHaveProperty("checked", true);
    expect(screen.getByLabelText("Maximum site total")).toHaveProperty("value", "0");
    expect(screen.getByText("No valid match on this fixture. The avoided sites and the total limit removed every site. This list does not change those choices.")).toBeTruthy();
  });

  it("explains an empty site list and leaves the choices in place", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Build planning" }));
    fireEvent.click(screen.getByLabelText("Avoid ground-66"));
    fireEvent.click(screen.getByLabelText("Avoid ground-64"));
    expect(screen.getByText("No valid match on this fixture. Both sites are avoided. This list does not clear that choice.")).toBeTruthy();
    expect(screen.getByLabelText("Avoid ground-66")).toHaveProperty("checked", true);
    expect(screen.getByLabelText("Avoid ground-64")).toHaveProperty("checked", true);
    fireEvent.change(screen.getByLabelText("Maximum site total"), { target: { value: "0" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply site limit" }));
    expect(screen.getByText("No valid match on this fixture. The avoided sites and the total limit removed every site. This list does not change those choices.")).toBeTruthy();
    expect(screen.getByLabelText("Maximum site total")).toHaveProperty("value", "0");
    expect(screen.getByLabelText("Avoid ground-66")).toHaveProperty("checked", true);
  });

  it("covers a hand-written footprint only when every cell is included", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Build planning" }));
    expect(screen.getByText("Hand-written cells. Not a schematic file and not a generated Minecraft world.")).toBeTruthy();
    expect(screen.getByText("Fixed scope kept the saved cells. Added none.")).toBeTruthy();
    expect(screen.getByText("Checked saved. The defined area is incomplete. This is not a world search.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Search mode fixed" }));
    expect(screen.getByText("Viewport mode added the newly visible cell. Added cell-c.")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.planning-fixture.v1") ?? "{}").searchMode).toBe("viewport");
    expect(screen.getByText("Checked saved, cell-c. The defined area is covered. This is not a world search.")).toBeTruthy();
    expect(screen.getByText(/ground-66: cut 30, fill 30/)).toBeTruthy();
    expect(screen.getByText("ground-64 is 80 blocks from ground-66. Cut and fill differ. No suitability percentage.")).toBeTruthy();
    expect(screen.getByText("ground-66. Chunk 0, 0. Not a generated chunk. ground-64. Chunk 5, 0. Not a generated chunk.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Show ground-64" }));
    expect(screen.getByRole("status").textContent).toBe("Simulated view moved to the planning site. Not a generated location.");
    expect(screen.getByText("Simulated view X: 80 Z: 0")).toBeTruthy();
    expect(screen.getByText("Chunk 5, 0. Not a generated chunk.")).toBeTruthy();
    expect(screen.getByText("1 nearby duplicate on this fixture was removed.")).toBeTruthy();
    expect(screen.queryByText(/%/)).toBeNull();
    fireEvent.change(screen.getByLabelText("Maximum site total"), { target: { value: "0" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply site limit" }));
    expect(screen.getByText("No valid match on this fixture. The total limit removed every site. This list does not raise that limit.")).toBeTruthy();
    expect(screen.getByLabelText("Maximum site total")).toHaveProperty("value", "0");
    expect(screen.queryByText(/ground-66: cut 30, fill 30/)).toBeNull();
    expect(screen.queryByText("ground-66. Chunk 0, 0. Not a generated chunk. ground-64. Chunk 5, 0. Not a generated chunk.")).toBeNull();
    expect(screen.queryByRole("button", { name: "Show ground-64" })).toBeNull();
    expect(screen.getByText("Simulated view X: 80 Z: 0")).toBeTruthy();
    expect(screen.queryByText("1 nearby duplicate on this fixture was removed.")).toBeNull();
    expect(screen.getByText("Boundary is not covered.")).toBeTruthy();
    expect(screen.getByText("This check is the hand-written fixture only. It is not a world search.")).toBeTruthy();
    expect(screen.getByText("Unresolved: clearance")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Out" }));
    expect(screen.getByText("Full footprint is covered.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Clearance is unknown" }));
    expect(screen.getByText("Unresolved: none")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("3dmc.planning-fixture.v1") ?? "{}").evidence).toBe("match");
  });

  it("keeps a hand-written half and waterlogged value through a turn and a reset", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Build planning" }));
    expect(screen.getByText("Hand-written half: bottom. A mirror and a quarter turn do not change it. Not a block state from a file.")).toBeTruthy();
    expect(screen.getByText("Hand-written waterlogged: false. A mirror and a quarter turn do not change it. Not a block state from a file.")).toBeTruthy();
    fireEvent.click(screen.getByLabelText("Half is top"));
    fireEvent.click(screen.getByLabelText("Waterlogged"));
    fireEvent.click(screen.getByLabelText("Mirror the layer"));
    fireEvent.change(screen.getByLabelText("Quarter turns"), { target: { value: "1" } });
    expect(screen.getByText("Hand-written facing: north. Not a block state from a file.")).toBeTruthy();
    expect(screen.getByText("Hand-written half: top. A mirror and a quarter turn do not change it. Not a block state from a file.")).toBeTruthy();
    expect(screen.getByText("Hand-written waterlogged: true. A mirror and a quarter turn do not change it. Not a block state from a file.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Reset placement" }));
    expect(screen.getByText("Hand-written facing: east. Not a block state from a file.")).toBeTruthy();
    expect(screen.getByText("Hand-written half: top. A mirror and a quarter turn do not change it. Not a block state from a file.")).toBeTruthy();
    expect(screen.getByText("Hand-written waterlogged: true. A mirror and a quarter turn do not change it. Not a block state from a file.")).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem("3dmc.schematic-transform.v1") ?? "{}") as { half?: string; waterlogged?: boolean; turns?: number };
    expect(stored.half).toBe("top");
    expect(stored.waterlogged).toBe(true);
    expect(stored.turns).toBe(0);
  });

  it("restores a saved planning fixture", () => {
    window.localStorage.setItem("3dmc.planning-fixture.v1", JSON.stringify({
      searchMode: "viewport",
      evidence: "match",
      cells: [
        [true, true, true],
        [true, true, true],
        [true, true, true],
      ],
    }));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Build planning" }));
    expect(screen.getByText("Viewport mode added the newly visible cell. Added cell-c.")).toBeTruthy();
    expect(screen.getByText("Unresolved: none")).toBeTruthy();
    expect(screen.getByText("Full footprint is covered.")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Search mode viewport" })).toBeTruthy();
  });
});
