# Ground is separate from water, vegetation, and structures

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | PLN-14. Distinguish from ground, report estimates and unknowns. |
| Result | The fixture counts only ground as ground. Water, vegetation, and structures are labelled as not ground. Unknown is not counted as ground. PLN-14 stays NOT STARTED because this is not a world profile. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/foundation.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the five labels appear in that order, and only the ground class counts as ground. The suite passes.

Observed: 2 test files passed, 35 tests passed, exit 0. Duration 3.18s.

Browser check at `http://127.0.0.1:5173/`, Foundation: the panel reads "Ground. Water. Not ground. Vegetation. Not ground. Structure. Not ground. Unknown. Not counted as ground. Not a world profile."
