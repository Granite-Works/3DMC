# Saved routes with different proposed elevations say so

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A horizontal length comparison names when the saved routes do not all name a proposed elevation, and when those proposed elevations differ. Ground elevation stays unknown. The lengths stay horizontal. |
| Result | Path at proposed Y 70 and Also at proposed Y 80 say the proposed elevations differ. A route with no proposal says the saved routes do not all name one. Ground elevation stays unknown. RTE-04 and RTE-09 stay not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 116 tests, exit 0, duration 8.86s.
