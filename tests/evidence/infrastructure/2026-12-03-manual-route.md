# Manual horizontal route

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | FR-ROUTE-01 and the distance half of FR-ROUTE-03. Elevation, construction effort, and scenic value stay unknown. |
| Result | A saved route reports horizontal length, including one waypoint. Two routes name the shorter horizontal length and say effort and scenic value are unknown. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: a direct route of length 3 and a waypoint route of length 9 are stored, and the shorter name is Path. A non-integer or half-filled waypoint is dropped. The suite passes.

Observed: 2 test files passed, 25 tests passed, exit 0. Duration 3.15s.

Browser check at `http://127.0.0.1:5173/`, Infrastructure: saving the default route showed "Path: length 3. Elevation unknown." A waypoint at X 0 Z 4 saved "Bent: length 9. Elevation unknown." and "Shortest horizontal length: Path. Construction effort and scenic value are unknown." The notice was "Saved a simulated route in this browser."
