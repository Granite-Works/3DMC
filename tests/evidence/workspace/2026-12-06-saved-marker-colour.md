# The map names a saved marker's colour

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | The map names a saved marker's colour. Hiding marker names hides that sentence. A stored marker with no colour keeps its name only. |
| Result | A saved white marker is named Camp, White. Two white markers are named Camp 1, White and Camp 2, White. A marker with no stored colour stays Camp. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 284 tests, exit 0, duration 25.45s.

Localhost check: the saved marker has no stored colour, so the map says "Saved markers: Camp. Simulated." Measure stayed pressed. The marker was not edited.
