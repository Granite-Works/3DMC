# A right-click drops a marker

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | Choosing Markers lets a right-click drop a marker and open its name, colour, and coordinates. Y and biome stay unknown until a sample covers that point. |
| Result | The dialog stays closed until the map is right-clicked. The saved marker keeps X 0, Z 0, and the colour red. Y and biome read unknown. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 266 tests, exit 0, duration 20.63s.
