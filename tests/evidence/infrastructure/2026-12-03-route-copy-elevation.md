# Copying a route includes a proposed elevation

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A copied route includes a proposed elevation when one is saved, and does not include terrain. |
| Result | The metadata records proposed Y 70 and has no terrain field. RTE-04 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 90 tests, exit 0, duration 6.80s.
