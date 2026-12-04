# Saved projects that are not all linked from the measurement are named

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | Saved projects that are not all linked from the measurement say so. The projects stay. |
| Result | Lookout keeps id a. Also keeps id b. The measurement keeps its link to a. A measurement with no linked project does not add the sentence. One saved project does not add the sentence. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/projects.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 194 tests, exit 0, duration 14.28s.
