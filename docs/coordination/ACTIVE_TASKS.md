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

Ore, chest contents, and buried treasure stay out of every comparison. Contract 0.1 stays unchanged until a task needs a new field.

## Continuation

The project stop hook reads only this section. `status: active` allows another eligible increment. Any other status, a `next` of `none`, or a `next` that starts with `BLOCKED:` ends the run. Release blockers stay in `RELEASE_BLOCKERS.md` and are not eligible next items.

status: active
next: Measure the recorded GEN-02 scale-4 beach miss at block (248, 62, 16) and the GEN-04 water and canopy gap with a fresh labelled comparison. Keep the existing failed rows unless the new measurement changes them. Do not tune the library to hide the miss.

Product policies and the gates that remain open are in [USER_DECISIONS.md](USER_DECISIONS.md). External release blockers are in [RELEASE_BLOCKERS.md](RELEASE_BLOCKERS.md). The user accepted the Minecraft EULA on 2026-12-02 for disposable official server jars.
