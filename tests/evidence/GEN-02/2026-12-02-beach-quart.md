# Beach quart remeasure — 2026-12-02

| Field | Value |
|---|---|
| Tests | GEN-02 |
| Seed | `7483274039274618531` |
| Worlds | Disposable Java 26.3, data version 5023, and Java 1.21.11, data version 4671 |
| Library | Existing `quartscan.exe` for Xpple Cubiomes `c4d818d`. The library was not changed. |
| Result | The scale-4 miss remains. GEN-02 stays failed. |

The official chunks were read again with `prototypes/generation/reference-sample/fresh_column.py`. Twenty-eight cells around block (248, 62, 16) were then passed to `quartscan.exe`. Both versions returned the same game biomes and the same library result.

Command shape:

```text
py -3 fresh_column.py <overworld-region-directory>
quartscan.exe 26.3 7483274039274618531 < beach-cells.txt
quartscan.exe 1.21.11 7483274039274618531 < beach-cells.txt
```

Environment: Windows 10, Python 3.13.12, the already built probe executables. The region files stayed in the disposable fixture directory.

Expected: a changed cell would be recorded as a new measurement. An unchanged beach-versus-ocean cell would leave the failed row in place.

Observed for the stored cell at (248, 62, 16): the game biome is `beach` and the block is `water`. Y=63 in that column is `air`. Y=60 is also `beach`. The quart corner (251, 62, 19) is `beach`. Scale 4 and scale 1 both return `ocean` for those four samples, on both game versions.

The other 24 sampled cells matched at scale 4, including the adjacent beach cell (252, 62, 16). Five of those matching beach cells were `ocean` at scale 1: (252, 62, 16), (256, 62, 16), (248, 62, 20), (252, 62, 20), and (244, 62, 24). Summary line for each version: `compared=28 scale4_match=24 scale1_match=19`.

The miss is one stored quart, and it is the same quart as the earlier scan. No library input was adjusted to remove it.
