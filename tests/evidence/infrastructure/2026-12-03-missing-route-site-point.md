# A saved route with a linked site and no saved point says so

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved route with a linked site and no saved point says so when another saved route has a point. The ends stay. |
| Result | Path keeps ground-66 and gains no point. Also is saved with the current ground-66 point and the same ends. RTE-10 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 150 tests, exit 0, duration 12.97s.
