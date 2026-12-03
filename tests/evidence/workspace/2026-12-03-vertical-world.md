# Placement height stays inside the current dimension

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A hand-written placement uses the official vertical span for the current dimension. |
| Result | Overworld accepts -64 through 319. Nether and the End accept 0 through 127. A height outside that span is not applied. SCH-04 stays not started. No engine is selected. |

Commands, from `F:\3DMCWorld`:

```text
py -3 prototypes/generation/deepslate-probe/world_height.py
pnpm exec vitest run src/worldBounds.test.ts src/schematicTransform.test.ts src/projects.test.ts src/App.test.tsx
```

Environment: Windows 10, Python 3, Vitest 5.1.2. Local disposable jars. No seed was printed.

Expected: both versions report the same min_y and height, and the tests pass.

Observed: 1.21.11 and 26.3 each report overworld min_y -64 height 384, and nether and end min_y 0 height 128. The inclusive block ranges are overworld -64 through 319 and nether and end 0 through 127. Vitest passed 4 files and 89 tests, exit 0, duration 6.94s. After the dimension note, the app file passed 82 tests, exit 0, duration 6.75s.
