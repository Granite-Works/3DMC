# Water, trees, and structures on the foundation fixture

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | FR-SITE-08. Count water interference, tree removal, and existing structures apart from ground. |
| Result | The fifty solid columns are 0, 0, and 0. The labelled sample is 1, 1, and 1 and is not the footprint. PLN-14 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/foundation.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: ground and unknown do not increment the three counts. The foundation panel shows both sentences. The suite passes.

Observed: 2 test files passed, 55 tests passed, exit 0. Duration 4.94s.

Browser check at `http://127.0.0.1:5173/`, Foundation: the panel showed "Water interference 0. Tree removal 0. Existing structures 0. The fifty columns are ground." and "Water interference 1. Tree removal 1. Existing structures 1. That labelled sample is not the footprint."
