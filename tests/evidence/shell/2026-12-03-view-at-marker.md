# The view says when it is at a saved marker

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Local workspace. The simulated view says which saved markers share its coordinates. |
| Result | With marker names shown, the view at Camp says so. Moving away says it is not at a saved marker. Showing Camp returns the sentence. Hiding marker names hides the sentence. The marker stays at its coordinates. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: Camp at 0, 0 matches the view, Lookout at 12, -4 does not, and two markers at 0, 0 are both named. Go to 20, 0 says the view is not at a saved marker. Show Camp restores "View is at Camp. Simulated." Hiding saved markers removes that sentence and leaves the stored marker. The suite passes.

Observed: 2 test files passed, 42 tests passed, exit 0. Duration 4.12s.

Browser check at `http://127.0.0.1:5173/`: with saved markers hidden, neither sentence was present. After showing marker names, the view at 12, -4 said "View is at Camp. Simulated." Go to spawn said "View is not at a saved marker." and "Simulated view X: 0 Z: 0". Show Camp restored the Camp sentence and "Simulated view X: 12 Z: -4". Stored Camp stayed at x 12, z -4.
