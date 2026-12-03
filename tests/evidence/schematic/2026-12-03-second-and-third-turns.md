# Two and three quarter turns keep cell coordinates

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A second and third quarter turn list each hand-written cell and the facing. |
| Result | Two turns place solid at X 1, Y 0, Z 1 and face west. Three turns place solid at X 0, Y 0, Z 1 and face north. SCH-05 stays not started. This is not a schematic file. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/foundation.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 106 tests, exit 0, duration 6.81s.
