# Test evidence

Evidence is an output of a command or a documented manual procedure that was actually performed. Initialization produced no test evidence. The completion ledger remains the status register, and every row is `NOT STARTED`.

## Where files go

| Kind | Path |
|---|---|
| Written report of a run | `tests/evidence/<test-id>/<date>-<short-slug>.md` |
| Machine-readable stdout or comparison the report cites | next to that report, or under `tests/evidence/local/` if it may contain restricted terrain |
| Benchmark measurement | `tests/benchmarks/results/<benchmark-id>-<date>.md` |
| Logs that may contain secrets or restricted terrain | `tests/evidence/local/`, which is gitignored |

Do not place evidence in the specification directory.

## Report fields

Use this block. Leave unknown fields as `not recorded` rather than guessing.

```text
Requirement IDs:
Test or benchmark IDs:
Milestone:
Status observed: NOT STARTED | IN PROGRESS | IMPLEMENTED | TESTING | PASS | FAILED | BLOCKED
Date:
Executor:
Commit:
Engine or adapter revision:
Browser and version:
Game edition, version, build, data version:
Profile and fixture ID:
Hardware and OS:
Command or manual steps:
Expected result:
Observed result:
Evidence files:
Failure detail:
Regression risk:
Blocker:
Follow-up:
Independent review: none
Ledger updated: no
```

`PASS` is valid only when the applicable acceptance condition is true and the expected and observed results are both present. `VERIFIED` is not set by the same person or agent run that produced the implementation, and it needs a review note. A prototype that builds is `IMPLEMENTED` or `TESTING` only after that status is earned. A document that describes a future test is not evidence.

## Ledger rules

- Update `COMPLETION_LEDGER.md` in the same change as the evidence file when a run changes status.
- Do not delete a failed row's history. Add the new observation and keep the prior evidence path.
- Do not mark a compatibility-matrix cell `EXACT`, `APPROXIMATE`, or `UNSUPPORTED` without the evidence path. `UNTESTED` is the default.
- Do not mark `N/A` without the approval and rationale required by the acceptance criteria.
- Screenshots are allowed when they contain no secrets and no excluded discovery data. Record the browser and viewport with them.

## What initialization verified

Initialization checked tool versions and hashed the specification. Those notes live in `docs/development/README.md` and `SPEC_BASELINE_SHA256.txt`. They are not acceptance results and were not written into the ledger.
