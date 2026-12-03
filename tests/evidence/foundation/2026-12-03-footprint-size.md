# Foundation footprint size

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | FR-SITE-08. Report the fixture footprint dimensions. Slope is not a classified measure. |
| Result | The panel says width 10, depth 5, and 50 columns. PLN-05 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/foundation.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the specification footprint is five heights each repeated ten times, so width 10 and depth 5. The sentence says slope is not classified. The suite passes.

Observed: 2 test files passed, 48 tests passed, exit 0. Duration 4.21s.

Browser check at `http://127.0.0.1:5173/`, Foundation: the panel showed "Footprint width 10, depth 5. 50 columns. Slope is not classified."
