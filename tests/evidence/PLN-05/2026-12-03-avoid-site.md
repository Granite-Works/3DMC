# An avoided site leaves the list

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | FR-SITE-04. An avoid choice excludes a candidate. A linked route is not discarded. |
| Result | Avoiding ground-66 removes it and its Show control. ground-64 stays. The saved route stays at length 3 and says ground-66 is not in the current list. Clearing the avoid restores ground-66. PLN-05 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the site sentence no longer names ground-66, Show ground-66 is gone, and the route remains. Unchecking the avoid puts ground-66 back. The suite passes.

Observed: 1 test file passed, 39 tests passed, exit 0. Duration 4.96s.

Browser check at `http://127.0.0.1:5173/`: after Avoid ground-66, the list no longer included "ground-66: cut 30, fill 30", ground-64 remained, and Show ground-66 was gone. Infrastructure showed "Linked site ground-66 is not in the current list." and "Path: length 3. Elevation unknown."
