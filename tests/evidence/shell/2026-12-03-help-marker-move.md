# Help states the marker move and the linked-site chunk

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Local testing copy stays aligned with the shell. |
| Result | Help says the view can move to a saved marker without moving the marker, and that a route names a linked site's chunk only while that site is listed. Sharing and mail stay unconnected. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: Help shows that sentence and "Public sharing and outbound mail are not connected." The suite passes.

Observed: 1 test file passed, 34 tests passed, exit 0. Duration 4.20s.

Browser check at `http://127.0.0.1:5173/`, Help: both sentences were present. The dialog was then closed.
