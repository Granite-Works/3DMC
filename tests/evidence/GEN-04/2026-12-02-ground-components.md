# Ground, water, and vegetation split

| Field | Value |
|---|---|
| Date | 2026-12-02 |
| Seed | `7483274039274618531` |
| Worlds | Disposable Java 26.3 and Java 1.21.11 preliminary worlds |
| Method | Highest non-water, non-vegetation block, compared with `heightscan.exe` air Y |
| Result | Ground is approximate. Water and vegetation are not supplied. GEN-04 stays failed. |

Commands, from `prototypes/generation/reference-sample`:

```text
py -3 column_components.py <region> 40
py -3 column_components.py <region> 40 dry
```

The dry run skips columns whose top fluid is water. Both library profiles were run on the same columns.

## Water columns, Java 26.3 world, 40 columns

Both profiles: `ground_within_one=39`, `farthest_ground_delta=2`, `water_rows=40`, `water_equal=0`, `vegetation_rows=14`, `vegetation_equal=5`.

## Dry columns, 40 each

| World | Both profiles |
|---|---|
| Java 26.3 | `ground_within_one=40`, `farthest_ground_delta=1`, `vegetation_rows=15`, `vegetation_equal=2` |
| Java 1.21.11 | `ground_within_one=39`, `farthest_ground_delta=3`, `vegetation_rows=20`, `vegetation_equal=1` |

The library air Y is not the water surface and is not the leaf top. GEN-04 remains the failed surface row.

## Adapter timing

`biomegrid.exe` ground mode, 24 by 16 cells, on this machine (Node v24.13.1, AMD Ryzen 9 7900X):

| Profile | Step | Lines | Elapsed |
|---|---:|---:|---:|
| 26.3 | 64 | 385 | 567 ms |
| 1.21.11 | 8 | 385 | 285 ms |

Deepslate import in this Node environment returned `ERR_MODULE_NOT_FOUND`. The package was not installed.
