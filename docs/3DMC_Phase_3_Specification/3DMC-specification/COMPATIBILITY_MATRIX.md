# 3DMC | Compatibility matrix

Initial state: UNTESTED everywhere. Priority version identifiers are from user research and must be checked against actual Minecraft releases/builds; no version support claim is made. Expand version rows as fixtures are validated. Feature-level statuses: EXACT (evidence-backed at stated resolution), APPROXIMATE (known limitations labelled), UNSUPPORTED (explicit reason), UNTESTED (not marketed as supported). Actual-world data availability is separate from predictive engine support.

| Profile | Biomes | Structures | Surface Y | Vegetation | Overworld | Nether | End | Site analysis |
|---|---|---|---|---|---|---|---|---|
| Java 1.21.11 (priority) | U | U | U | U | U | U | U | U |
| Java 26.3 (priority) | U | U | U | U | U | U | U | U |
| Other Java versions (individual rows TBD) | U | U | U | U | U | U | U | U |
| Bedrock (individual version rows TBD) | U | U | U | U | U | U | U | U |
| Validated datapack profiles (individual rows TBD) | U | U | U | U | U | U | U | U |
| Arbitrary modified prediction | U | U | U | U | U | U | U | U |

U = untested; no tested profiles yet. Each release row must identify version/build, edition, dimension, profile hash, engine revision, feature/locator, supported detail, source, limitations and evidence/test IDs. Maintain separate rows for all DISC-01–09 individual features; a biome pass cannot imply structure or terrain pass. Approximate vegetation cannot imply exact tree removal count. Unsupported/unknown mandatory evidence cannot satisfy a site filter as verified.

Measured fixtures stay untested in this table. On 2026-12-02, stored overworld biome cells matched scale 4 on 4463 of 4464 preliminary columns and 4016 of 4016 holdout columns. One beach cell missed. Density height missed water, and no production engine is selected. Those measurements are in `tests/evidence/GEN-02/2026-12-02-biome-cells.md`. They do not move a row to EXACT.

| Companion profile | Transport | Actual terrain | Modded blocks | Sync | Permission filtering | Generation history |
|---|---|---|---|---|---|---|
| Java dedicated server (loader TBD) | U | U | U | U | U | U |
| Java single-player (loader TBD) | U | U | U | U | U | U |
| Bedrock actual-world companion (feasibility TBD) | U | U | U | U | U | U |

| Schematic format | Parse | Block states | Multi-region | Transforms | Air/clearance |
|---|---|---|---|---|---|
| Litematica .litematic | U | U | U | U | U |
| WorldEdit .schem | U | U | U | U | U |
| Minecraft structure .nbt | U | U | U | U | U |
| Legacy .schematic (secondary) | U | U | U | U | U |

| Browser environment | Rendering | Input/DPI | Workers/cache | Auth | End-to-end |
|---|---|---|---|---|---|
| Chrome (supported desktop OS builds TBD) | U | U | U | U | U |
| Edge (supported desktop OS builds TBD) | U | U | U | U | U |
| Firefox (supported desktop OS builds TBD) | U | U | U | U | U |
| Native Safari macOS | U | U | U | U | U |

Windows/macOS/Linux representative combinations required; mobile excluded from initial release. Record hardware, driver, browser version, test ID, date and result. No exact support badges before evidence.
