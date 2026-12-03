# A quarter turn lists each hand-written cell

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A quarter turn reports the world coordinates of the hand-written cells at the current placement. |
| Result | Zero turns keep solid at X 0, Y 0, Z 0. One turn moves solid to X 1, Y 0, Z 0. SCH-05 stays not started. This is not a schematic file. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/foundation.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass, and the one-turn cell list matches the existing layer rotation.

Observed: Vitest passed 2 files and 103 tests, exit 0, duration 6.74s. A horizontal mirror lists solid at X 1, Y 0, Z 0 before any turn.
