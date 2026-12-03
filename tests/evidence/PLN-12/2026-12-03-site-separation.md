# Nearby synthetic sites

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | PLN-12. Meaningfully different candidate areas; dedup policy tested. |
| Result | A site 4 blocks from a kept site is removed. A site 80 blocks away stays. PLN-12 stays NOT STARTED because the separation distance is not calibrated against real sites. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the ranked fixture keeps `low` and `far` and drops `near`. The panel shows ground-66 and ground-64, says one nearby duplicate was removed, and hides that sentence when a total limit removes every site. The suite passes.

Observed: 2 test files passed, 24 tests passed, exit 0. Duration 3.02s.

Browser check at `http://127.0.0.1:5173/`, Build planning: the panel showed the two grounds and "1 nearby duplicate on this fixture was removed." A maximum total of 0 replaced that with "No valid match on this fixture." and the duplicate sentence was gone.
