# A collapsed sidebar and search stay in this browser

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A collapsed tools sidebar and a collapsed search stay collapsed after reload. |
| Result | Both controls say Expand and report aria-expanded false. A malformed record leaves both panels open. PLN-10 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/panelLayout.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 90 tests, exit 0, duration 6.89s.
