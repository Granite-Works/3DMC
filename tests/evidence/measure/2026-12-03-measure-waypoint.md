# A measurement can include one waypoint

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Geographical analysis. Horizontal length can follow one intermediate point. Elevation stays unknown. |
| Result | A blank waypoint keeps the 3-4-5 distance of 5. Waypoint 0, 4 makes the length 7. One filled waypoint coordinate leaves the previous length in place. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: two points from 0, 0 to 3, 4 measure 5. Adding 0, 4 measures 7. A half-filled waypoint reports "Enter both waypoint coordinates or leave both blank." and leaves Distance 7. The suite passes.

Observed: 2 test files passed, 38 tests passed, exit 0. Duration 3.82s.

Browser check at `http://127.0.0.1:5173/`, Measure: waypoint 0, 4 showed Distance 7 and "Elevation is unknown." Clearing waypoint Z showed the same notice and left Distance 7.
