# Predicted forest chunk

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The declared chunk is forest. All 256 floors match. The tree draw does not land on a log. |

The seed and the search grid were written down before the probe ran. The search is scale 4 at Y 64, origin -248, -248, 32 by 32 samples, step 16. The first sample named forest was the only chunk generated.

That center is forest in the world. Scale 4 and scale 1 both name forest at Y 64 and at the floor, Y 65. One cell does not pass GEN-02.

The column prototype, given the stored biome, matches the ground height on all 256 columns. It matches the surface name on 252. The other four are dirt in the world and grass in the prototype, and those four columns are the ones that contain a log. The sampler was not changed.

The forest tree draw stays at vegetation step 9, index 2. It produced 10 attempts. None of them shares a column with a log. The nearest attempt is one block from a log column. The trunk placer was not applied, and the index was not changed. GEN-04 stays failed.
