# Schematic reference and intentional gaps

| Field | Value |
|---|---|
| Date | 2026-12-02 |
| Tests | SCH-07 and SCH-10 |
| Fixture | Hand-written cells. Not a Minecraft schematic file. |
| Result | Passed for these two rules. |

Command, from `F:\3DMCWorld`:

```text
pnpm test
```

Environment: Windows 10, Vitest 5.1.2.

Expected: a box whose bottom layer is air uses the first solid layer, layer 1. A bridge of solid, air, solid does not require fill. An unknown cell stays unknown.

Observed: 3 test files passed, 19 tests passed, exit 0. Duration 1.02s.

PLN-02 and PLN-04 stay not started. The footprint helper rejects a missing edge column, and unknown constraints stay listed, but orientation and the full constraint interface are not tested.
