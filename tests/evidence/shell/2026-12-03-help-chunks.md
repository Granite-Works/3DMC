# Help names which coordinates carry a chunk label

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Local testing copy stays aligned with the shell. |
| Result | Help says a measurement, a route, a marker, and a planning site name their chunk, and that hiding view coordinates hides the view chunk. Sharing and mail stay unconnected. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: Help shows the chunk sentence and "Public sharing and outbound mail are not connected." The suite passes.

Observed: 1 test file passed, 33 tests passed, exit 0. Duration 4.10s.

Browser check at `http://127.0.0.1:5173/`, Help: both sentences were present. The dialog was then closed.
