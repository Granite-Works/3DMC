# Saved projects that are not all linked from a route are named

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | Saved projects that are not all linked from a route say so. The projects stay. |
| Result | Lookout keeps id a. Also keeps id b. Path keeps its link to a and its end at 3, 0. One saved project does not add the sentence. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/projects.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 197 tests, exit 0, duration 14.43s.
