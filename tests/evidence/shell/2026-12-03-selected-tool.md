# The open tool stays in this browser

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | The open tool returns on the next render. An unknown stored tool opens Explore. |
| Result | A stored foundation tool shows the cut plus fill field. Choosing Markers stores that tool. An unknown name opens Explore. PLN-10 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/selectedTool.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 92 tests, exit 0, duration 7.04s.
