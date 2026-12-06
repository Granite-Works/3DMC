# The marker pin appears before it is saved

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | A right-click while Markers is selected drops a pin before it is saved. The map names that pin and its colour. Cancelling removes the pin. |
| Result | The unsaved pin is named Camp, White, and uses a dashed outline. Measure hides it. Cancel removes it. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 283 tests, exit 0, duration 24.46s.

Localhost check: a right-click with Markers selected opened the dialog and showed a dashed pin named Camp, White. Stored markers stayed at 1. Cancel removed the pin and left the saved Camp pin. Measure was pressed again.
