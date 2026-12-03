# A marker stays when fixture sites are removed

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | PLN-13. Affected results refresh after new data; unrelated results preserved. |
| Result | Clearing the synthetic site list leaves the saved marker in place. PLN-13 stays NOT STARTED because the row also covers terrain data replacing a result. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: after a marker is saved, a site total of 0 says there is no valid match, and the marker is still stored and shown. The suite passes.

Observed: 1 test file passed, 21 tests passed, exit 0. Duration 2.97s.

Browser check at `http://127.0.0.1:5173/`: saving a marker, then applying a site total of 0, showed "No valid match on this fixture." Returning to Markers still showed the saved marker. The marker stayed in local storage.
