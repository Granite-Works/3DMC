# A saved route kind stays on its line

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | A saved road, bridge, or tunnel keeps that kind on its line. The line being placed is dashed. The length stays horizontal. |
| Result | A saved bridge line is marked bridge. The route being placed is dashed. The length is not changed. RTE-04 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 271 tests, exit 0, duration 23.36s.
