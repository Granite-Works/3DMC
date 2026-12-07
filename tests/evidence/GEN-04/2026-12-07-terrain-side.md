# Terrain side of the ocean density

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| World | The 1.21.11 box declared before generation. |
| Result | The cave term stays positive. The terrain term crosses zero at the prototype floor. That term was not scaled. |

The final density is a minimum of a terrain term and a cave term. The terrain term is a squeeze of 0.64 times the interpolated value. The squeeze and the 0.64 factor do not move the zero crossing. A Y gradient from -64 to -40 is already saturated at 1 above Y -40, so it does not move the ocean floor.

| X | Z | Y | Terrain | Cave | Which block |
|---:|---:|---:|---:|---:|---|
| -16 | 48 | 48 | -0.0002 | 0.1915 | One above the prototype floor |
| -16 | 48 | 47 | 0.0353 | 0.1958 | Prototype floor |
| -16 | 48 | 46 | 0.0707 | 0.2001 | World floor |
| 16 | 64 | 48 | -0.0023 | 0.7124 | One above the prototype floor |
| 16 | 64 | 47 | 0.0367 | 0.6871 | Prototype floor |
| 32 | 32 | 50 | -0.0021 | 0.6794 | One above the prototype floor |
| 32 | 32 | 49 | 0.0089 | 0.6551 | Prototype floor |
| 48 | 48 | 49 | -0.0055 | 0.2116 | One above the prototype floor |
| 48 | 48 | 48 | 0.0061 | 0.1918 | Prototype floor |
| 48 | 48 | 47 | 0.0438 | 0.1763 | World floor |
| 0 | 0 | 54 | -0.0069 | 0.7789 | One above a matched floor |
| 0 | 0 | 53 | 0.0050 | 0.7763 | Matched floor |
| 64 | 64 | 48 | -0.0143 | 0.1461 | One above a matched floor |
| 64 | 64 | 47 | 0.0149 | 0.1175 | Matched floor |

The minimum uses the terrain side on every one of these samples. The matched columns cross zero in the same way. The world floors that sit below the prototype floor are still on the positive side of the terrain term. GEN-04 stays failed.
