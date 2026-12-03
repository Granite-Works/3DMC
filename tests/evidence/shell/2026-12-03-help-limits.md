# Help states the local route and measurement limits

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Local testing copy stays aligned with the shell. |
| Result | Help says a route and a measurement use horizontal length, one waypoint is allowed, elevation is unknown, and the chunk label is not a generated chunk. Sharing and mail stay unconnected. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: Help shows the horizontal-length sentence and "Public sharing and outbound mail are not connected." The suite passes.

Observed: 1 test file passed, 31 tests passed, exit 0. Duration 3.98s.

Browser check at `http://127.0.0.1:5173/`, Help: both sentences were present. The dialog was then closed.
