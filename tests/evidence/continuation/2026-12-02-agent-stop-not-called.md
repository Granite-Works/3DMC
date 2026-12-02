# Agent stop hook was not called — 2026-12-02

Requirement: explain why the turn that produced commit `6d98fd5` did not continue automatically.

Installed Cursor: `3.32.25`, from `F:\cursor\resources\app\package.json`. The running agent harness is module `894b929a451a`, recorded in `C:\Users\ekfkn\.grok\agent-host-daemon\daemon.log`, built 2026-11-30.

Expected if the stop hook had run: a hooks log line, a changed `.cursor/hooks/state/continuation.json` decision, and a submitted follow-up without a new user message.

Observed:

- The local agent harness source requests `preToolUse`, `postToolUse`, `postToolUseFailure`, `subagentStart`, `subagentStop`, and `afterAgentThought`. It has no call that requests `stop`.
- `C:\Users\ekfkn\AppData\Roaming\Cursor\logs\20261202T161522` has no hooks output. The last 3DMCWorld hooks log is `20261201T111515`, and it says `Failed to parse project hooks configuration` because `hooks.json` was not present then.
- `daemon.log` has no `continue_development` entry.
- After commit `6d98fd53db83f802adc0b668838104c5da790ba7`, the hook state file still records `lastDecision: disabled` from the earlier manual disable-file check. No agent `loop_count` was stored.
- `hooks.json` contains `"loop_limit": 10`. In both `workbench.glass.main.js` and `workbench.desktop.main.js` of this install, the runtime command object is initialized with `loop_limit: null` and the JSON value is not copied. `null` disables Cursor's own cap. The script still enforces 10.
- Reproducing Cursor's Windows pipe from `F:\3DMCWorld` returned a follow-up. The command was `Get-Content -Raw | & { $input | py -3 -u .cursor/hooks/continue_development.py }` with a completed stop payload. Empty input returned `{}`.

The no-progress rule was not applied to `6d98fd5`. The script did not run. Three automatic agent follow-ups were not produced.

After that finding, the configured command was changed to `py -3 -u`. `py -3 tests/continuation/test_continue_development.py` then passed 13 tests. That check does not show Cursor submitting a follow-up.
