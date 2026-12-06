# The map names the route being placed

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | The map names the route being placed with the name in the field. Hiding view coordinates keeps that name. That name stays in the infrastructure tool. |
| Result | Infrastructure names a placement Path from 0, 0 to 3, 0, then Span with kind tunnel. Hidden coordinates keep Path and omit the numbers. RTE-04 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 280 tests, exit 0, duration 24.49s.

Localhost check: with Measure open and the saved measurement matching the form, no placing sentence was shown. Opening Infrastructure with a saved route on the same ends also showed no placing sentence. An unsaved end of 4 and the name Span produced "Placing a route on the map: Span, 0, 0 to 4, 0. Horizontal. Not a built route." Reload dropped that unsaved form. Measure was pressed again. Saved routes stayed at their stored ends.
