# Underwater beach floor

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Edition / version | Java 26.3 |
| World | `tests/fixtures/reference-worlds/disposable/java-26.3-fresh-2026-12-07` |
| Seed | `6291048573361902745` |
| Result | The water condition now reads `add_stone_depth`. Two beach floors match. One does not. The rule thresholds were not fitted to those columns. |

`not_underwater` and `not_under_deep_water` are water conditions. Their JSON field is `add_stone_depth`. The parser was reading `add_surface_depth`, so the flag stayed false. `y_above` had the same wrong field. Stone-depth conditions still read `add_surface_depth`, which is the field those conditions use.

Before the correction, both underwater floors below were gravel. After it:

| X | Z | Supplied biome | World floor | Prototype | Water Y |
|---:|---:|---|---|---|---:|
| 10008 | 10040 | beach | sand at 53, then dirt | sand at 53 | 62 |
| 10008 | 10044 | beach | sand at 53, then dirt | sand at 53 | 62 |
| 10028 | 10004 | beach | gravel at 53, not dirt under it | sand at 53 | 62 |
| 0 | 0 | deep_ocean | gravel at 34, then stone | gravel at 34 | 62 |

The deep-ocean floor still matches. The sampler was not changed. GEN-04 stays failed.
