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

## Continuation

The project stop hook reads only this section. `status: active` allows another eligible increment. Any other status, a `next` of `none`, or a `next` that starts with `BLOCKED:` ends the run. Release blockers stay in `RELEASE_BLOCKERS.md` and are not eligible next items.

status: active
next: Draft the single-player consent options note. No mod toolchain, no disk scan, and no claim that a Java mod serves Bedrock. Do not select an engine.

Product policies and the gates that remain open are in [USER_DECISIONS.md](USER_DECISIONS.md). External release blockers are in [RELEASE_BLOCKERS.md](RELEASE_BLOCKERS.md). The user accepted the Minecraft EULA on 2026-12-02 for disposable official server jars.
