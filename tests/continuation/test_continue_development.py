import importlib.util
import json
import os
import subprocess
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
MODULE_PATH = ROOT / ".cursor" / "hooks" / "continue_development.py"


def load_hook():
    spec = importlib.util.spec_from_file_location("continue_development", MODULE_PATH)
    module = importlib.util.module_from_spec(spec)
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module


hook = load_hook()

QUEUE = """
## Continuation

status: active
next: M0-11 synthetic render slice
"""

STATUS = "# Project status\n\nWorkspace remains F:\\3DMCWorld.\n"


def run_decide(**overrides):
    payload = {"status": "completed", "loop_count": 0, "conversation_id": "test"}
    payload.update(overrides.pop("payload", {}))
    arguments = {
        "queue_text": QUEUE,
        "status_text": STATUS,
        "head": "abc123",
        "disabled": False,
        "prior": {},
    }
    arguments.update(overrides)
    return hook.decide(payload, **arguments)


class ContinueDevelopmentTests(unittest.TestCase):
    def test_completed_active_queue_continues(self):
        response, state = run_decide()
        self.assertIn("followup_message", response)
        self.assertIn("M0-11 synthetic render slice", response["followup_message"])
        self.assertIn("automatic follow-up 1.", response["followup_message"])
        self.assertIn("not a quota", response["followup_message"])
        self.assertEqual(state["test"]["lastDecision"], "continue")

    def test_aborted_cancelled_and_error_do_not_continue(self):
        for status in ("aborted", "error", "unknown"):
            response, state = run_decide(payload={"status": status, "loop_count": 0})
            self.assertEqual(response, {})
            expected = "unknown-status" if status == "unknown" else status
            self.assertEqual(state["test"]["lastDecision"], expected)

    def test_repeated_error_is_counted_and_still_stops(self):
        _, first = run_decide(payload={"status": "error", "loop_count": 1})
        response, second = run_decide(
            payload={"status": "error", "loop_count": 2},
            prior=first,
        )
        self.assertEqual(response, {})
        self.assertEqual(second["test"]["errorCount"], 2)

    def test_disable_flag_stops(self):
        response, state = run_decide(disabled=True)
        self.assertEqual(response, {})
        self.assertEqual(state["test"]["lastDecision"], "disabled")

    def test_loop_limit_is_a_safety_stop(self):
        response, state = run_decide(payload={"status": "completed", "loop_count": hook.MAX_FOLLOWUPS})
        self.assertEqual(response, {})
        self.assertEqual(state["test"]["lastDecision"], "loop-limit")

    def test_followup_before_the_safety_stop_is_not_labelled_as_completion(self):
        response, _state = run_decide(payload={"status": "completed", "loop_count": hook.MAX_FOLLOWUPS - 1})
        self.assertIn(f"automatic follow-up {hook.MAX_FOLLOWUPS}.", response["followup_message"])
        self.assertNotIn("of 10", response["followup_message"])

    def test_inactive_queue_and_blocked_next_stop(self):
        blocked = QUEUE.replace("status: active", "status: blocked")
        response, state = run_decide(queue_text=blocked)
        self.assertEqual(response, {})
        self.assertEqual(state["test"]["lastDecision"], "queue-blocked")

        stopped = QUEUE.replace(
            "next: M0-11 synthetic render slice",
            "next: BLOCKED: O-04",
        )
        response, state = run_decide(queue_text=stopped)
        self.assertEqual(response, {})
        self.assertEqual(state["test"]["lastDecision"], "no-next")

    def test_missing_authority_stops(self):
        response, state = run_decide(queue_text="", status_text="")
        self.assertEqual(response, {})
        self.assertEqual(state["test"]["lastDecision"], "missing-authority")

    def test_two_unchanged_observations_stop_for_no_progress(self):
        _, first = run_decide(payload={"status": "completed", "loop_count": 0})
        response, second = run_decide(
            payload={"status": "completed", "loop_count": 1},
            prior=first,
        )
        self.assertIn("followup_message", response)
        self.assertEqual(second["test"]["stalls"], 1)
        response, third = run_decide(
            payload={"status": "completed", "loop_count": 2},
            prior=second,
        )
        self.assertEqual(response, {})
        self.assertEqual(third["test"]["lastDecision"], "no-progress")

    def test_changed_head_resets_the_stall(self):
        _, first = run_decide(payload={"status": "completed", "loop_count": 0})
        response, second = run_decide(
            payload={"status": "completed", "loop_count": 1},
            head="def456",
            prior=first,
        )
        self.assertIn("followup_message", response)
        self.assertEqual(second["test"]["stalls"], 0)

    def test_unmeasured_head_allows_one_followup_only(self):
        response, first = run_decide(head=None)
        self.assertIn("followup_message", response)
        response, second = run_decide(
            payload={"status": "completed", "loop_count": 1},
            head=None,
            prior=first,
        )
        self.assertEqual(response, {})
        self.assertEqual(second["test"]["lastDecision"], "unmeasured")

    def test_configured_command_continues_and_abort_stops(self):
        completed = invoke_hook(
            {"status": "completed", "loop_count": 0, "conversation_id": "script-test"},
            "completed",
        )
        self.assertEqual(completed.returncode, 0, completed.stderr)
        payload = json.loads(completed.stdout)
        queue = (ROOT / "docs" / "coordination" / "ACTIVE_TASKS.md").read_text(encoding="utf-8")
        nxt = hook.continuation_fields(queue)[1]
        self.assertIn(nxt[:80], payload["followup_message"])

        aborted = invoke_hook({"status": "aborted", "loop_count": 0}, "aborted")
        self.assertEqual(aborted.returncode, 0, aborted.stderr)
        self.assertEqual(json.loads(aborted.stdout), {})

    def test_environment_disable_stops_the_configured_command(self):
        result = invoke_hook(
            {"status": "completed", "loop_count": 0},
            "env-disabled",
            extra_env={"3DMC_DISABLE_CONTINUATION": "1"},
        )
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(json.loads(result.stdout), {})


def invoke_hook(payload: dict, state_name: str, extra_env: dict | None = None):
    directory = ROOT / "tests" / "continuation" / "state"
    directory.mkdir(parents=True, exist_ok=True)
    env = dict(os.environ)
    env.pop("3DMC_DISABLE_CONTINUATION", None)
    env["3DMC_CONTINUATION_STATE"] = str(directory / f"{state_name}.json")
    if extra_env:
        env.update(extra_env)
    return subprocess.run(
        ["py", "-3", "-u", ".cursor/hooks/continue_development.py"],
        input=json.dumps(payload),
        text=True,
        capture_output=True,
        cwd=ROOT,
        check=False,
        env=env,
    )


if __name__ == "__main__":
    unittest.main(verbosity=2)
