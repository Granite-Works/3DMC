# Automatic continuation

Cursor ends an agent turn when the model sends its final response. The standing mandate authorizes the next increment, but it is text inside the conversation. It does not submit another user message. That is why completed increments stopped even though no project approval was waiting.

## What was inspected

- `.cursor/rules/` authorizes ordinary roadmap work and tells the agent not to wait for a separate task approval. None of those rules keeps a Cursor turn alive after the response.
- `docs/development/AUTHORIZATION.md` records the same boundary. It does not install a continuation loop.
- The repository had no `.cursor/hooks.json` and no hook script. A user-level `hooks.json` was not present under the Cursor user directory.
- Cursor's current hooks documentation defines the `stop` event. Input includes `status` (`completed`, `aborted`, or `error`) and `loop_count`. Output may include `followup_message`. Cursor submits that string as the next user message. `loop_limit` defaults to 5 and caps how many follow-ups one script may cause. `failClosed` defaults to false.
- Shell notifications about exited preview servers and Minecraft servers are separate turns. Their instruction is to report the exit. They are not an approval gate. Exit code 4294967295 on those processes was the agent stopping them after the check.
- Usage limits, the context window, safety checks, and command-approval prompts are Cursor controls. This hook does not change them.

The stops were normal turn completion, plus separate notification turns. They were not a project approval requirement and not a usage block recorded in this repository.

## Mechanism

`.cursor/hooks.json` registers one `stop` command:

`py -3 .cursor/hooks/continue_development.py`

`loop_limit` is 10. `failClosed` is false, so a crashed hook does not trap the user in the turn. The script also refuses a follow-up when `loop_count` is 10 or more.

On `completed`, the script reads:

- `docs/coordination/ACTIVE_TASKS.md`, section `## Continuation`
- `docs/coordination/PROJECT_STATUS.md`, which must be present and non-empty

It continues only when the continuation status is `active`, `next` names eligible work, and the run is still making a measurable change. The follow-up tells the agent to read the queue, the status file, `USER_DECISIONS.md`, and `RELEASE_BLOCKERS.md`, then do that one increment.

It returns no follow-up when:

- the status is `aborted` (manual cancellation) or `error`
- a second error has been counted for the same conversation
- continuation status is anything other than `active`
- `next` is empty, `none`, `stop`, or begins with `BLOCKED:`
- either authority file is missing or empty
- `loop_count` has reached 10
- git HEAD and the queue text are unchanged for two observations after the baseline
- git HEAD cannot be read on a second observation
- continuation is disabled locally

Progress is the git commit id plus the queue file. Editing files without a commit and without a queue change counts as no progress. The local state file is `.cursor/hooks/state/continuation.json`. It stays untracked and is not sent anywhere.

## Local disable

Create an empty file:

`.cursor/hooks/DISABLE_CONTINUATION`

or set `3DMC_DISABLE_CONTINUATION=1` in the environment that launches Cursor. Remove the file, or unset the variable, to allow continuation again. Both are local. The disable file is gitignored.

## Limits

- The hook cannot continue a turn that Cursor never delivers to the `stop` event. A usage limit, a closed chat, or a client failure still stops the run.
- It cannot approve a prompt, pass a safety check, buy capacity, or open another agent, workspace, or repository.
- It does not judge the quality of the work beyond the commit id and the queue text.
- The command was tested locally with the documented JSON input. The Cursor application invokes that same command when a turn ends; the test runner cannot fire the application event itself.
- The script needs the Python launcher `py -3` on `PATH`.
- Project hooks run only in a trusted workspace.

## Check

```text
py -3 tests/continuation/test_continue_development.py
```

Evidence: `tests/evidence/continuation/2026-12-02-stop-hook.md`.
