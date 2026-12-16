---
name: author-flow
description: Author validated verb-named .nosta/flows/ YAML workflows with guards and mandatory evidence.
---

# Author Flow

Repeatable tasks → `.nosta/flows/<verb>.yaml` (`F` = `nosta flow`):

- **Name/path:** lowercase verb (`explore`, `spec`, `debug`, `implement`, `review`, `ship`, `land_pr`), no `nosta` prefix; repo workflow overrides opt-in starter.
- **1. Kinds:** `kind: agent` (local harness, user env; ban sandbox fields `hosts`, `secrets`, `mcpServers`, `vmProfileId`); `kind: restricted_agent` (`runtime: vm | cloud_session | durable`, minimal `skills`, `references`, `tools`, `hooks`, `secrets`, `hosts`, `mcpServers`); `kind: command` / `kind: wait` (checks; human approval/signal gates).
- **2. Evidence:** machine-verifiable `evidence: { required: true, checks: [...], artifacts: [...] }` or step `checks` / `outputs`.
- **3. Guards (opt):** `guards: { approvalNodes, allowBeforeApproval, gateBeforeApproval, prGateAfter }` in YAML; never `.nosta/workflow.json`.
- **4. Validate & share:** `F validate --json '{"path":".nosta/flows/<name>.yaml","repoRoot":"<dir>"}'` (MCP `validate_flow_yaml` inline); fix errors (missing skills/refs/secrets/evidence, bad verb) pre-`F start`. Cloud: `F push <path>` (MCP `flows.put_definition`); pull `F pull <name> --global`.
