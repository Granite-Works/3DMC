# M0-10 generation gate

Written 2026-12-07 from existing evidence. No generator was run. No acceptance row moved. ADR 0008 already assigns the Java roles. This note does not treat that assignment as a GEN-02 or GEN-04 pass.

## Recommendation

A support claim for block-accurate biomes, terrain, water, vegetation, or structures is not credible on the recorded comparisons. Broad v1.0 parity is not credible on the same evidence. The approximate Java biome path and the approximate Overworld density ground remain the selected roles.

## Candidates

| Candidate | Status | Evidence |
|---|---|---|
| Xpple Cubiomes `c4d818d` | Selected for Java biomes and approximate Overworld density ground. | `docs/development/dependency-evaluations/xpple-cubiomes.md`, `tests/evidence/O-01/2026-12-03-engine-roles.md` |
| Cubitect Cubiomes `e61f905` | Not selected. The retrieved header does not name 1.21.11 or 26.3. | `docs/development/dependency-evaluations/cubiomes.md` |
| Chunker-worldgen `f9296e3` | Not selected. The retrieved README names Java 26.3 only. | `docs/development/dependency-evaluations/chunker-worldgen.md` |
| Deepslate `ee4a40f` | Selected for the Java column prototype in `prototypes/` only. | `docs/development/dependency-evaluations/deepslate.md` |
| Helix worldgen `79cccac` | Not selected. PolyForm Noncommercial, Bedrock-only, not downloaded. | `docs/development/dependency-evaluations/helix-worldgen.md` |

## What was measured

Java 26.3 biomes: 15 of 16 samples match. The miss is one tuning column. `tests/evidence/GEN-02/2026-12-02-java-26.3.md`.

Java 1.21.11 biomes: 15 of 16 samples match. The same border column misses. `tests/evidence/GEN-02/2026-12-02-java-1.21.11.md`.

Java 26.3 surface: not block-accurate. Water, snow, and short grass are not the density surface. `tests/evidence/GEN-04/2026-12-02-java-26.3-surface.md`.

Structure survey: checked chunks had no false positive. Unchecked regions remain, so GEN-03 stays not started. `tests/evidence/GEN-03/2026-12-02-unchecked-candidates.md`.

Bedrock: no world was generated. `tests/evidence/GEN-09/2026-12-02-priority-versions.md`.

## Still unproven

GEN-02 and GEN-04 stay failed. Water, vegetation, structures, and Bedrock have no selected provider. The used holdouts are not a reason to retune the sampler.

The release question for the user is whether v1.0 ships without a support claim for those failed rows. This note does not answer it.
