# Site choices stay in this browser

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A site limit, an avoid choice, and a preference are kept locally. They are not a world search. |
| Result | Preferring ground-64, avoiding both sites, and a total of 0 survive a reload. The empty list still names those choices. An id other than the two fixture sites is dropped. PLN-05 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/foundation.test.ts src/siteChoices.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the three choices restore together, including the empty-list sentence and a total field of 0. A malformed record returns the default. The suite passes.

Observed: 3 test files passed, 61 tests passed, exit 0. Duration 5.52s.

Browser check at `http://127.0.0.1:5173/`, Build planning: the saved record was `{"limit":0,"avoided":["ground-66","ground-64"],"preferredId":"ground-64"}`. Reload kept both avoid checkboxes, the preference, the total 0, and the sentence that names the avoided sites and the limit.
