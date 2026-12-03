# Measure names a horizontal distance and unknown elevation

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Geographical analysis. Horizontal distance stays separate from elevation. |
| Result | The measure panel says elevation is unknown before and after a distance is calculated. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the default measure reports Distance 5 and "Elevation is unknown." The suite passes.

Observed: 1 test file passed, 31 tests passed, exit 0. Duration 3.86s.

Browser check at `http://127.0.0.1:5173/`, Measure: "Elevation is unknown." was visible before measuring. After Measure distance, the panel showed Distance 5 and still showed "Elevation is unknown."
