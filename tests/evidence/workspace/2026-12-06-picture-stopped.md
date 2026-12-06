# Map picture safe failure

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | REN-12 informed. The row stays not started. |
| Result | A lost drawing context reports a safe failure. Saved markers are not cleared. |

The status says "The map picture stopped. Saved work stays in this browser." Help says to reload the page to draw the picture again. The handler does not request a restored context. The labelled fixture sentence stays.

Command, from the workspace root:

```text
pnpm exec vitest run src/App.test.tsx -t "says the picture stopped"
```

Observed: 1 passed, 289 skipped, exit 0. The test environment logged `THREE.WebGLRenderer: Error creating WebGL context.` before the event. That log is the existing happy-dom failure, and the status still appeared after the lost-context event. No graphics preset was added.

The full suite was then run from the same directory:

```text
pnpm exec vitest run
```

Observed: 26 files passed, 367 tests passed, duration 40.94 s, exit 0.

On the open localhost page, the Help dialog was opened. Its paragraph was present, and the dialog was open. After closing it, the page still showed Demo terrain, Distance 5, and Camp. The status sentence was absent. The drawing context was not lost on that page.
