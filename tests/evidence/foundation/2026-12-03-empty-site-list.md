# An empty site list explains itself

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | FR-SITE-04. An empty fixture list says why. It does not clear the limit or an avoid choice. |
| Result | Avoiding both sites says both are avoided. Adding a total of 0 also names the limit. The checkboxes stay checked and the limit stays 0. PLN-15 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both avoided sites produce the avoid sentence. A total of 0 then names both the avoid choices and the limit. The controls stay as the user set them. The suite passes.

Observed: 2 test files passed, 51 tests passed, exit 0. Duration 5.17s.

Browser check at `http://127.0.0.1:5173/`, Build planning: avoiding both sites showed "No valid match on this fixture. Both sites are avoided. This list does not clear that choice." Both checkboxes stayed checked. Applying a total of 0 showed "No valid match on this fixture. The avoided sites and the total limit removed every site. This list does not change those choices." The avoid checkbox stayed checked and the total stayed 0.
