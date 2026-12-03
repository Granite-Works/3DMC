# A measurement keeps its distance when the seed changes

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | PLN-13 on a saved horizontal measurement. A different seed does not silently recalculate the distance. |
| Result | Measuring stores the current decimal seed. Changing the seed to another decimal seed leaves the distance and says the measurement was saved for a different seed. Restoring the same seed removes that sentence. A measurement with no seed does not invent a difference. PLN-13 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/searchScope.test.ts src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: distance 7 stays after the seed changes, the difference sentence appears, and returning the original seed removes it. The suite passes.

Observed: 3 test files passed, 57 tests passed, exit 0. Duration 5.49s.

Browser check at `http://127.0.0.1:5173/`, Measure: measuring the default plan showed distance 5. Changing the seed showed "This measurement was saved for a different seed. The distance was not recalculated." Distance 5 stayed, and the saved marker stayed.
