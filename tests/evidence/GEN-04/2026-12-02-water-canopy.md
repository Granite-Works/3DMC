# Water and canopy remeasure — 2026-12-02

| Field | Value |
|---|---|
| Tests | GEN-04, with a surface observation beside GEN-09 |
| Seed | `7483274039274618531` |
| Worlds | Disposable Java 26.3, data version 5023, and Java 1.21.11, data version 4671 |
| Library | Existing `heightscan.exe`. It prints density air Y only. The library was not changed. |
| Result | Water and canopy still differ from the game. GEN-04 stays failed. |

`fresh_column.py` re-read the original 16 surface columns. `heightscan.exe` was run for both library versions. A block-state reader bug was fixed first: some official palettes store the block under `id` rather than `Name`. `palette_name` now accepts `id`. `py -3 test_read_chunk.py` passed 2 tests. The 16 Java 26.3 surface rows were read again after that fix and still match the earlier table.

## Java 26.3 water

These five columns are water at Y=62 in the chunk. The library air Y is not that surface. Both library versions return the same numbers, and those numbers match the earlier 26.3 table.

| X | Z | Game Y | Library air Y |
|---:|---:|---:|---:|
| 31 | -17 | 62 | 56 |
| 1000 | 1000 | 62 | 52 |
| 255 | -1 | 62 | 49 |
| 8 | -8 | 62 | 64 |
| -2048 | 2048 | 62 | 52 |

The other eleven recorded columns also kept their earlier 26.3 surface block and Y. None of those sixteen columns contains a log or a leaf on 26.3.

## Canopy

The same seed on Java 26.3 does have oak trees beside those columns. In chunks around the origin, 1,024 columns were counted and 281 contain leaves. Three columns that contain both logs and leaves:

| X | Z | Leaf surface Y | Logs | Leaves | Library air Y |
|---:|---:|---:|---:|---:|---:|
| -16 | 6 | 81 | 1 | 5 | 72 |
| -15 | 6 | 81 | 1 | 5 | 72 |
| -15 | 9 | 78 | 5 | 2 | 72 |

The library call does not return `oak_leaves` or a log. The leaf surface is 6 to 9 blocks above its air Y.

## Same coordinates on Java 1.21.11

The library air Y values are identical to 26.3. Four game columns are not. Their surface biome names match 26.3, and the surface block does not:

| X | Z | 26.3 surface | 1.21.11 surface |
|---:|---:|---|---|
| 0 | 0 | grass at 69 | birch leaves at 74, 1 leaf |
| 15 | 0 | grass at 70 | oak leaves at 74, 3 leaves |
| -100 | 64 | short grass at 64 | oak leaves at 68, 2 leaves |
| 8 | -8 | water at 62 | oak leaves at 78, 7 leaves |

GEN-09 stays open. This is a surface difference, not a stored-biome difference. No engine is selected.
