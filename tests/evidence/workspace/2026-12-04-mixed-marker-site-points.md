# Saved markers that are not all at a site point are named

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | Saved markers that are not all at a site point say so. The markers stay. A site without both coordinates is not a point. |
| Result | Camp stays at 12, -4. Also stays at 1, 2, which is the saved site point. A linked site with no saved point does not add the sentence. One marker does not add the sentence. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 192 tests, exit 0, duration 13.47s.
