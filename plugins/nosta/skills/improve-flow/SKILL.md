---

name: improve-flow
description: Analyze real Nosta flow run history with `nosta flow history` to diagnose failing steps, close evidence gaps, and remove unnecessary HITL pauses.
---

# Improving a Nosta Flow

Use this skill after one or more runs of a workflow to tighten reliability, evidence coverage, and autonomy based on measured run history.

## Improvement Loop

1. **Pull measured run history:**
   - Run `nosta flow history --json '{"definition":"<verb>","limit":20}'` (with optional `workspace`).
   - Inspect `completeCount`, `failedCount`, `missingEvidenceCount`, `failingSteps` (failures + `medianMs`), `approvalCount`, and `topFailingFlowIds`.
2. **Inspect concrete failures:**
   - Run `nosta flows.get --id <id>` (or `nosta flow get --json '{"flowId":"<id>"}'`) or call Remote MCP `toolkits_call` (`flows.get` and `flows.list_events`) on the top failing flow IDs to find root causes (flaky checks, missing references/skills, overly broad or missing tools, or unclear prompts).
3. **Refine the YAML definition:**
   - Tighten step prompts, add missing `references` or `skills`, add deterministic `checks` to eliminate `missingEvidenceCount`, and remove `approval` gates that no longer need human sign-off.
4. **Re-validate & verify:**
   - Run `nosta flow validate --json '{"path":".nosta/flows/<verb>.yaml"}'` before starting the next run, then re-check `nosta flow history` after the run completes.
