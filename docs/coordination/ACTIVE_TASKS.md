# Development queue

The assignment is the remaining approved application. The table below is history. The execution plan is the working order. A blocked row does not stop the other rows. Ordinary technical work does not wait for another approval.

| Order | Task | State |
|---|---|---|
| — | `CORE-001` generation research | Complete. No engine selected. |
| — | `FRONTEND-001` design reconciliation | Complete. |
| — | `M0-03` UCRT64 compiler preparation | Complete. |
| 1 | Java 26.3 reference comparison | Recorded. 15 of 16 biomes matched. Surface is not block-accurate. |
| 2 | Java 1.21.11 reference comparison | Recorded. Same 15 of 16 biome result. |
| 3 | Interface shell | Simulated terrain remains labelled. Generation is not connected. |
| 4 | Synthetic foundation elevation | Passed PLN-06 and PLN-07 on the specification footprint. Not a world site. |
| 5 | Schematic reference | Passed SCH-07 and SCH-10 on hand-written cells. Not a parsed schematic file. |
| 6 | Synthetic render slice | Observation recorded in `prototypes/render`. One scene, two cameras. Not a Minecraft world and not a REN pass. |
| 7 | Beach quart and surface remeasure | Recorded. The scale-4 beach quart and the water and canopy gaps remain. GEN-02 and GEN-04 stay failed. |
| 8 | GEN-03 candidate survey | Recorded on the preliminary and holdout seeds. No false positive in a generated chunk. Unchecked regions remain, so GEN-03 stays not started. |
| 9 | Footprint boundary | Passed PLN-02 and PLN-04 on hand-written cells. Not a world search. |
| 10 | Synthetic detail replacement | Analytical height stayed constant. Not a REN pass. No frame-time sample. |
| 11 | Rented-server transport | Blocked. No host is named, and no relay or paid resource is authorized. |
| 12 | Unchecked structure candidates | The 29 skipped chunks were generated and checked. No false positive. Newly exposed regions remain, so GEN-03 stays not started. |
| 13 | Simulated map and workspace | Pan, zoom, go, and local save stay labelled simulated. Catalog hits still have no world coordinate. |
| 14 | Synthetic build planning | A hand-written footprint reports coverage and unresolved constraints. Not a schematic file. |
| 15 | Synthetic camera | Top-down pan and zoom keep the fixture heights. Not a REN pass. |
| 16 | Scene startup measurement | 50 fixture scenes took 26.167 ms. No benchmark row moved. |

Ore, chest contents, and buried treasure stay out of every comparison. Contract 0.1 stays unchanged until a task needs a new field.

## Execution plan

Release scope and milestone gates stay in the roadmap. This order prefers integrated function. Synthetic providers stay labelled until a validated generator replaces them. No engine is selected.

| Deliverable | State | Depends on |
|---|---|---|
| Generation validation | Open. Java 26.3 development ground and water match. A fresh 26.3 holdout matched ocean ground and missed some dry ground and ocean water. Its dry surface misses are snow predicted as grass. A Java 1.21.11 holdout matched dry ground and ocean water. Ocean ground missed 2 of 40. The 1.21.11 development density gaps are beach and river columns. The holdout density gap is one ocean column. GEN-02 and GEN-04 stay failed. | Placed features, snow and ice, the remaining 26.3 dry-ground and ocean-water misses, and the remaining 1.21.11 ocean-ground misses. |
| Continuous map presentation | Generate draws predicted biomes and, in the Overworld, approximate ground height. Interface layers can hide view coordinates and saved marker names, and set overlay opacity to 100, 75, or 50. The view names its 16-block chunk, and that label hides with the coordinates. A marker names its own chunk, and that chunk stays when the view moves. ADR 0007. REN rows stay not started. | A validated surface provider. |
| Exploration and navigation | Pan, zoom, and Go reload the biome sample after Generate. The simulated view can move to a saved marker without moving the marker, and it says when it is at one. The view can also move to a visible planning site; that control goes away when the site leaves the list. Help states those limits, unknown elevation, that a route names a linked site's chunk only while the site is listed, that moving that site flags the route, that two hand-written regions keep a fixed offset, that a hand-written bridge leaves clearance unknown, and that a hand-written tunnel leaves excavation unknown. Chunk labels are not generated chunks. Sharing and mail stay unconnected. | The local adapter. |
| Descriptive search | Catalog matches have reasons and no coordinates. A catalog group can be hidden from search. The current selection and the on-screen example results stay. | None. |
| Geographical analysis | Horizontal distance works on simulated integers. A measurement can include one waypoint, and a half-filled waypoint leaves the previous distance and chunk sentence in place. The measure panel says elevation is unknown, distinguishes an unknown proposed elevation from unknown ground, and names the chunks at the measured ends. A completed measurement stays in this browser. Changing the seed leaves that distance in place and says the measurement was saved for a different seed. A synthetic scenic line reports clear, obstructed, and an approximate obstacle. PLN-08 stays not started. Not a world path. | Validated terrain for a real profile. |
| Construction-site identification | Two synthetic grounds rank by cut plus fill, with no percentage. A visible site names its 16-block chunk, and the view can move to that site. A total limit can remove both the site and that control, and the view stays where it is. A site four blocks away is dropped and a site eighty blocks away stays. The two listed sites say they are 80 blocks apart and that cut and fill differ. The hand-written grid says when it is incomplete and that the check is not a world search. A fixed search scope does not grow, and viewport mode adds only a newly visible cell. The defined fixture area is incomplete until that cell is included, and it does not claim a world search. A saved marker stays when the site list is cleared. Avoiding ground-66 or ground-64 removes that site from the list and leaves a linked route in place. Preferring ground-64 puts that site first and adds preferred to its reason. The preference is not a percentage. An empty list names the total limit, the avoided sites, or both, and does not change those choices. A site limit, an avoid choice, and a preference stay in this browser. Requiring a classified slope removes every site because the slope is unknown, and that requirement stays until the user clears it. A moved site stays in this browser until the fixture positions are restored. O-09 stays open. PLN-03, PLN-05, PLN-09, PLN-11, PLN-12, PLN-13, and PLN-15 stay not started. | Calibration against real sites. |
| Foundation and earthworks | PLN-06 and PLN-07 passed on the fixture. A cut-plus-fill limit can hide that recommendation. The fixture counts only ground as ground. It states a width of 10 and a depth of 5, and that slope is not classified. The fifty columns report water interference, tree removal, and existing structures as 0. A separate labelled sample counts one of each and is not the footprint. PLN-05, PLN-14, and PLN-15 stay not started. | None for the fixture. A real site stays blocked on generation. |
| Schematic processing | SCH-07 and SCH-10 passed on hand-written cells. A hand-written placement counts terrain, vegetation, liquid, structure, intentional air, and unknown separately. Explicit basement air is clearance. Unknown air stays unknown until it is explicitly counted, and the footprint is not flattened. The hand-written layer shows its horizontal mirror. The quarter-turn control turns that layer, and zero leaves it as written. A saved mirror is applied before those turns. The written facing is east. A mirror flips east and west, and a quarter turn then moves that facing. Reset turns the mirror off and leaves the unknown-air choice. An integer placement can move the view, and reset restores quarter turns and that placement without changing the unknown-air choice. That transform stays in this browser. The schematic file is missing, so it is not a preview. Two hand-written regions keep a fixed offset, including a negative X. Moving the placement moves both regions and leaves that offset. SCH-02, SCH-03, SCH-04, SCH-05, SCH-08, SCH-09, and SCH-15 stay not started. File parsing is not started. | No third-party format is approved. |
| Infrastructure planning | Shows the horizontal span from 0, 0 to the simulated view. A saved route can include one waypoint, can be edited, and reports horizontal length only. It names the chunks at its ends and waypoint. An invalid edit leaves the saved route in place. A same-point route stays saved and is labelled infeasible. A route can name ground-66 or ground-64. While that site is listed, the route names its chunk. The route stays, and the chunk sentence goes, when the site leaves the current list. Moving that site flags the route and keeps the saved ends. Changing the seed leaves a saved length in place and says the route was saved for a different seed. A hand-written bridge reports a span of 16 and says clearance is unknown. A hand-written tunnel reports a length of 8 and says excavation is unknown. Proposed elevation and ground elevation stay unknown, as do effort and scenic value. RTE-04, RTE-07, and RTE-08 stay not started. | A validated route still needs terrain. |
| Local workspace | Seed, view, theme, simulated markers, and named local projects save locally. A marker can be renamed without moving it. The view says when it is at a saved marker, and hiding marker names hides that sentence. A project can be renamed without changing its seed or placement. A project can store the synthetic placement override and restore it. A project says when its seed differs from the current seed. A real site is not saved. | Public sync stays closed. |
| Accounts and sync | A fictional local account and browser outbox exist. Public registration stays closed. | Legal review before a public sign-up. |
| Companion integration | Local design may proceed. The existing world is not modified. | Connection details only when an external test starts. |
| Collaboration | Later than local projects. | Accounts. |
| Performance | Thresholds are delegated. No benchmark row has passed. | A recorded measurement for each row. |
| Accessibility and release validation | The shell shows a keyboard focus ring and keeps a notice until the next message. A collapsed tools control says Expand sidebar, and a collapsed search control says Expand search. Cancel stops a local biome sample and leaves the previous sample in place. PLN-10 stays not started because it covers every planning job. Acceptance is not started. | The surfaces they cover. |

## Continuation

The project stop hook reads only this section. It is not the progression mechanism for the current turn. `status: active` allows a follow-up when the hook runs. Release blockers stay in `RELEASE_BLOCKERS.md`.

status: active
next: Continue the execution plan above. Do not stop after one deliverable. A blocked component does not stop the others. Do not select an engine. Do not retune generation against the used holdouts.

Product policies and the gates that remain open are in [USER_DECISIONS.md](USER_DECISIONS.md). External release blockers are in [RELEASE_BLOCKERS.md](RELEASE_BLOCKERS.md). The user accepted the Minecraft EULA on 2026-12-02 for disposable official server jars.
