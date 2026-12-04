# Saved projects that are not all linked from a marker are named

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | Saved projects that are not all linked from a marker say so. The projects stay. |
| Result | Lookout stays unlinked. Also stays unlinked from the preloaded pair, while Camp is linked only to Lookout. One saved project does not add the sentence. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/projects.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 186 tests, exit 0, duration 13.68s.
