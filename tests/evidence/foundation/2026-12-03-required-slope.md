# A required slope removes sites when the slope is unknown

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | FR-SITE-04. A must-have with unknown evidence is not a verified match. The list does not drop the requirement. |
| Result | Requiring a classified slope removes both fixture sites and a linked route says the site is not listed. Reload keeps the requirement. Clearing it restores the cut-and-fill list. PLN-04 stays passed on the earlier footprint fixture. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/siteChoices.test.ts src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the empty sentence names the unknown slope. The checkbox stays checked. A linked route stays and says the site is not listed. Reload keeps the requirement. The suite passes.

Observed: 3 test files passed, 56 tests passed, exit 0. Duration 5.53s.

Browser check at `http://127.0.0.1:5173/`, Build planning: checking Require classified slope showed "No valid match on this fixture. Classified slope is required and the slope is unknown. This list does not drop that requirement." Show ground-66 was gone. Reload kept the checkbox checked. Clearing it restored the site list.
