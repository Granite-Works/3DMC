# The route dialog kind is the kind on the map

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | While the route dialog is open, the map uses the kind chosen there. Cancelling returns to the kind in the field. |
| Result | A dock kind of road is named before the dialog. The open dialog starts with no kind, then names bridge. Cancel returns to road. RTE-04 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 281 tests, exit 0, duration 24.48s.

Localhost check: two right-clicks opened the route dialog and the placing sentence had no kind. Choosing bridge added bridge. Cancel removed bridge and closed the dialog. The stored route count stayed 4. Reload restored the route form. Measure was pressed again.
