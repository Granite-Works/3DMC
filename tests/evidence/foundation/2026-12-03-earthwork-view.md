# A virtual earthwork readout stays in this browser

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | The terraforming readout can return to the virtual change, and the map stays the synthetic picture. |
| Result | A stored virtual readout shows ground Y 66 with cut 30 and fill 30 on the next render. A malformed record shows the original fixture. PLN-14 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/earthworkView.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 88 tests, exit 0, duration 6.96s.
