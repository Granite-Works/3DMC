# Saved markers that are not all at a waypoint are named

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | Saved markers that are not all at a waypoint say so. The markers stay. A route end is not a waypoint. |
| Result | Camp stays at 12, -4. Also stays at 1, 0, which is the saved waypoint and not a route end. Markers that sit only on route ends do not add the sentence. One marker does not add the sentence. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 191 tests, exit 0, duration 13.60s.
