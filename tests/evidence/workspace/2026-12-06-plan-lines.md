# The measure line and the route line follow the chosen points

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | The measure line follows the chosen horizontal points. The route line follows the chosen ends. Neither line is a path through the world. |
| Result | Measure shows one segment for the current ends, and a waypoint splits that line into two. Infrastructure shows one segment for the route being placed. PLN-08 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 271 tests, exit 0, duration 23.41s.
