# A linked project in another dimension is named

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A route, measurement, or marker names a linked project saved in another dimension. The saved record stays. |
| Result | A Nether route, measurement, and marker linked to an Overworld project name the difference. The project stays Overworld. RTE-10 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/projects.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 110 tests, exit 0, duration 8.77s.
