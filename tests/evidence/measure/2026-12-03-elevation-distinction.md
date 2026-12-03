# Proposed and ground elevation stay unknown

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | FR-ROUTE-01. Distinguish proposed elevation from ground elevation. |
| Result | Measure and Infrastructure both say "Proposed elevation is unknown. Ground elevation is unknown." No elevation was invented. RTE-04 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the distinction is a fixed sentence. The horizontal distance stays 5 for the default measurement. The suite passes.

Observed: 2 test files passed, 46 tests passed, exit 0. Duration 4.72s.

Browser check at `http://127.0.0.1:5173/`: Measure showed the distinction with "Simulated distance. Not a measured Minecraft path." Infrastructure showed it with "Manual route. Horizontal length only. Elevation is unknown." The measure panel was not still open.
