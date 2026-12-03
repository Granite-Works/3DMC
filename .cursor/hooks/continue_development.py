"""Project stop hook for ordinary roadmap continuation.

Reads the local queue and returns a follow-up only when the current run is
still eligible. It does not open a network connection, start another agent,
or change Cursor's approval and usage controls.
"""

from __future__ import annotations

import hashlib
import json
import os
import re
import subprocess
import sys
from pathlib import Path

# Safety stop for one conversation. It is not product completion.
MAX_FOLLOWUPS = 100
STALL_LIMIT = 2
ROOT = Path(__file__).resolve().parents[2]
QUEUE_PATH = ROOT / "docs" / "coordination" / "ACTIVE_TASKS.md"
STATUS_PATH = ROOT / "docs" / "coordination" / "PROJECT_STATUS.md"
STATE_PATH = Path(
    os.environ.get(
        "3DMC_CONTINUATION_STATE",
        str(ROOT / ".cursor" / "hooks" / "state" / "continuation.json"),
    )
)


def decide(
    payload: dict,
    *,
    queue_text: str,
    status_text: str,
    head: str | None,
    disabled: bool,
    prior: dict,
) -> tuple[dict, dict]:
    """Return hook JSON and the state to persist. Never raises for a bad payload."""
    status_in = str(payload.get("status") or "")
    try:
        loop_count = int(payload.get("loop_count") or 0)
    except (TypeError, ValueError):
        loop_count = MAX_FOLLOWUPS
    conversation = str(payload.get("conversation_id") or "default")[:120]

    updated = dict(prior)
    entry = dict(updated.get(conversation) or {})
    response: dict = {}

    def finish(decision: str) -> tuple[dict, dict]:
        entry["lastDecision"] = decision
        updated[conversation] = entry
        return response, updated

    if disabled:
        return finish("disabled")
    if status_in == "aborted":
        return finish("aborted")
    if status_in == "error":
        entry["errorCount"] = int(entry.get("errorCount") or 0) + 1
        return finish("error")
    if status_in != "completed":
        return finish("unknown-status")
    if loop_count < 0 or loop_count >= MAX_FOLLOWUPS:
        return finish("loop-limit")
    if not queue_text.strip() or not status_text.strip():
        return finish("missing-authority")

    queue_status, nxt = continuation_fields(queue_text)
    if queue_status != "active":
        return finish(f"queue-{queue_status or 'missing'}")
    if not eligible_next(nxt):
        return finish("no-next")

    fingerprint = hashlib.sha256(
        f"{head or 'unmeasured'}\n{queue_text}".encode("utf-8")
    ).hexdigest()
    if entry.get("fingerprint") == fingerprint and loop_count > 0:
        stalls = int(entry.get("stalls") or 0) + 1
    else:
        stalls = 0
    entry["fingerprint"] = fingerprint
    entry["stalls"] = stalls
    entry["errorCount"] = 0
    if stalls >= STALL_LIMIT:
        return finish("no-progress")

    if head is None:
        unmeasured = int(entry.get("unmeasured") or 0) + 1
        entry["unmeasured"] = unmeasured
        if unmeasured > 1:
            return finish("unmeasured")
    else:
        entry["unmeasured"] = 0

    response["followup_message"] = followup(nxt, loop_count)
    return finish("continue")


def continuation_fields(queue_text: str) -> tuple[str, str]:
    match = re.search(
        r"^## Continuation\s*$([\s\S]*?)(?:\n## |\Z)",
        queue_text,
        re.MULTILINE,
    )
    section = match.group(1) if match else ""
    status = ""
    nxt = ""
    for line in section.splitlines():
        if line.startswith("status:"):
            status = line.split(":", 1)[1].strip().lower()
        elif line.startswith("next:"):
            nxt = line.split(":", 1)[1].strip()
    return status, nxt


def eligible_next(nxt: str) -> bool:
    if not nxt:
        return False
    lowered = nxt.lower()
    if lowered in {"none", "stop"}:
        return False
    return not nxt.upper().startswith("BLOCKED:")


def followup(nxt: str, loop_count: int) -> str:
    task = nxt.replace("\n", " ")[:500]
    return (
        "The project stop hook is continuing eligible roadmap work. "
        "Read docs/coordination/ACTIVE_TASKS.md, docs/coordination/PROJECT_STATUS.md, "
        "docs/coordination/USER_DECISIONS.md, and docs/coordination/RELEASE_BLOCKERS.md. "
        f"Continue the eligible work: {task} "
        "Do not end the turn after a commit while eligible work remains. "
        "A blocked component does not stop the others. "
        "Follow the Autonomous Project Development Mandate and the Final Product "
        "Decision Resolution. Stop if this item is a user-owned blocker, the queue "
        "status is not active, the work is complete, or an error needs intervention. "
        "Do not bypass a security check, an approval prompt, or a usage limit. "
        "Do not enable paid usage. Do not create an agent, workspace, or repository. "
        "Do not send telemetry. Update the Continuation section when the increment "
        "is committed. A follow-up count is not a quota and is not completion. "
        f"This is automatic follow-up {loop_count + 1}."
    )


def git_head(root: Path) -> str | None:
    try:
        result = subprocess.run(
            ["git", "-C", str(root), "rev-parse", "HEAD"],
            capture_output=True,
            text=True,
            timeout=10,
            check=False,
        )
    except (OSError, subprocess.TimeoutExpired):
        return None
    if result.returncode != 0:
        return None
    value = result.stdout.strip()
    return value or None


def disabled() -> bool:
    flag = os.environ.get("3DMC_DISABLE_CONTINUATION", "")
    if flag.strip() in {"1", "true", "TRUE", "yes", "YES"}:
        return True
    return (ROOT / ".cursor" / "hooks" / "DISABLE_CONTINUATION").is_file()


def load_state(path: Path) -> dict:
    try:
        loaded = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        return {}
    return loaded if isinstance(loaded, dict) else {}


def save_state(path: Path, state: dict) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(state, indent=2) + "\n", encoding="utf-8")


def main() -> int:
    try:
        raw = sys.stdin.read()
        payload = json.loads(raw) if raw.strip() else {}
        if not isinstance(payload, dict):
            raise ValueError("hook input must be an object")
        queue_text = QUEUE_PATH.read_text(encoding="utf-8")
        status_text = STATUS_PATH.read_text(encoding="utf-8")
        response, state = decide(
            payload,
            queue_text=queue_text,
            status_text=status_text,
            head=git_head(ROOT),
            disabled=disabled(),
            prior=load_state(STATE_PATH),
        )
        save_state(STATE_PATH, state)
    except Exception as error:  # noqa: BLE001 — a hook crash must stop, not block the user
        sys.stderr.write(f"continuation hook failed open: {error}\n")
        response = {}
    sys.stdout.write(json.dumps(response) + "\n")
    sys.stdout.flush()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
