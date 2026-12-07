# 1.21.11 temperature noise sources

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-06 diagnostic. The row stays not started. |
| Result | The octave lists were not sampled, and the prototype was not changed. |

The 1.21.11 biome static initializer uses the same three legacy seeds, in the same order, as the 26.3 temperature, frozen, and biome-info noises. The objects are octave lists, not the 26.3 simplex stack.

| Order | Legacy seed | Octave list |
|---|---|---|
| First | 1234 | 0 |
| Second | 3456 | -2, -1, 0 |
| Third | 2345 | 0 |

Each list is handed to one noise object whose random is the legacy source of that seed, wrapped by the class that extends it. These three lists are contiguous and their highest octave is 0, so every octave unit is created from that original random. The skip of 262 and the derived-seed branch are not used.

One unit allocates 512 integers, stores three double draws multiplied by 256, fills indices 0 through 255 with their own index, then swaps index i with index i plus a bounded draw of 256 minus i. The constructor does not copy the table into the upper half. A later lookup reads the index masked by 255.

No sample was taken. GEN-04 stays failed.
