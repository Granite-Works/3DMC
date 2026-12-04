# Saved elevations that are not all the same as their project placements are named

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | Saved routes whose proposed elevations are not all the same as their linked project placements say so. The lengths stay horizontal. |
| Result | Path keeps a proposed elevation of 70 against a placement of 70. Also keeps a proposed elevation of 80 against a placement of 70. Both lengths stay 3. A route without both values does not add the sentence. RTE-10 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 182 tests, exit 0, duration 13.46s.
