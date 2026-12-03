# Saved projects with different placements say so

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Saved projects saved with different placements say so. The projects were not changed. |
| Result | Lookout keeps placement Y 70 and its seed. Also keeps placement Y 80 and the same seed. One project has no sentence. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/projects.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 155 tests, exit 0, duration 12.02s.
