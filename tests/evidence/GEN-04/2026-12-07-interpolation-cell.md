# Interpolation cell size

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | Both versions bind the overworld terrain interpolator to a 4 by 8 cell. The sampler was not changed. |

Java 26.3 writes `cell_size_xz` 4 and `cell_size_y` 8 on the interpolated node in `overworld/final_density`. The parser reads those values. The 26.3 noise settings object has no `size_horizontal` or `size_vertical`.

Java 1.21.11 noise settings use `size_horizontal` 1 and `size_vertical` 2. Cell width and cell height are those values shifted left by 2, so 4 and 8. The inline final-density interpolator omits `cell_size_xz` and `cell_size_y`, and the parser defaults both to 4. `RandomState` then calls `withCellSize` with the noise-settings cell size. `mapAll` maps the wrapped child before that call, so the child is bound and the live cell is 4 by 8. `blend_density` returns its input unchanged.

The two tall ocean misses stay positive below the prototype floor. That density was not scaled, and the cell size was not edited.
