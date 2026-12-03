# Site choices can be restored

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A site limit, a preference, and a slope requirement can be restored. The view stays. |
| Result | Restoring returns the fixture list. The view stays. PLN-03 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the fixture sites return, the preference and slope requirement are off, and the view stays. The suite passes.

Observed: 2 test files passed, 79 tests passed, exit 0. Duration 6.05s.

Browser check at `http://127.0.0.1:5173/`, Build planning: after preferring ground-64, restoring showed the fixture sites again and left the view at 12, -4.
