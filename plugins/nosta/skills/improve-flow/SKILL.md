---
name: improve-flow
description: Use flow history to diagnose failing steps, close evidence gaps, and drop extra HITL pauses.
---

# Improve Flow

Post-run reliability/evidence/autonomy loop (`F` = `nosta flow`):

1. `F history --json '{"definition":"<verb>","limit":20}'` (opt `workspace`) → `completeCount`, `failedCount`, `missingEvidenceCount`, `failingSteps` (failures + `medianMs`), `approvalCount`, `topFailingFlowIds`.
2. Diagnose failures (`nosta flows.get --id <id>`, `F get --json '{"flowId":"<id>"}'`, MCP `toolkits_call`: `flows.get`, `flows.list_events`) → flaky checks, missing skills/refs, overbroad/missing tools, unclear prompts.
3. Edit YAML: tighten prompts; add `references`, `skills`, deterministic `checks` (0 missing evidence); drop extra `approval` gates.
4. `F validate --json '{"path":".nosta/flows/<verb>.yaml"}'` pre-run; re-check history post-run.
