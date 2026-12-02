# Structure candidate survey

Problem: a library candidate in an ungenerated region looks like a false positive if the chunk was never stored.

Cause: `getStructurePos` names an attempt chunk. The world files only contain the chunks the disposable server generated. `isViableStructurePos` returns a raw integer, not a count of structures. Mineshaft region size is 1, so each generated chunk is its own region.

Fix: count a false positive only when that candidate chunk exists, the viable return is non-zero, and the chunk has no allowlisted start. Leave ungenerated candidates unchecked. Do not query buried treasure, chests, or ore.

Verify: `falsepos.exe` summaries in `tests/evidence/GEN-03/2026-12-02-false-positive-survey.md`. Both seeds reported `false_positive=0` on the generated chunks. GEN-03 stays not started until the unchecked regions are generated and compared.
