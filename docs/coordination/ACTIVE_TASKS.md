# Development queue

Ordinary roadmap work proceeds without a separate task approval. A row in the user-decision queue waits for the user.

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

Ore, chest contents, and buried treasure stay out of every comparison. Contract 0.1 stays unchanged until a task needs a new field.

## Continuation

The project stop hook reads only this section. `status: active` allows another eligible increment. Any other status, a `next` of `none`, or a `next` that starts with `BLOCKED:` ends the run. Release blockers stay in `RELEASE_BLOCKERS.md` and are not eligible next items.

status: active
next: Run a bounded GEN-03 false-positive check on the existing preliminary seed for village, ocean ruin, ruined portal, shipwreck, and mineshaft candidates. Compare candidates with chunks that contain no such structure. Do not query buried treasure, ore, or loot. Do not select an engine.

Product policies and the gates that remain open are in [USER_DECISIONS.md](USER_DECISIONS.md). External release blockers are in [RELEASE_BLOCKERS.md](RELEASE_BLOCKERS.md). The user accepted the Minecraft EULA on 2026-12-02 for disposable official server jars.
