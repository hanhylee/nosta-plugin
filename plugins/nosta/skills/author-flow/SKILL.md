---
name: author-flow
description: Author validated verb-named .nosta/flows/ YAML workflows with guards and mandatory evidence.
---

# Author Flow

For an external MCP server or API, start with `author-integration`. Prove the provider read in a standalone extension first. Use an explicit script path in a `kind: command` step with `where: local`. A `kind: call` step requires a registered cloud operation. The hosted sandbox cannot start an external MCP server or inherit a client connection or local credentials.

Repeatable tasks → `.nosta/flows/<verb>.yaml` (`F` = `nosta flow`):

- **Name/path:** lowercase verb (`explore`, `spec`, `debug`, `implement`, `review`, `ship`, `land_pr`), no `nosta` prefix; repo workflow overrides opt-in starter.
- **1. Kinds:** `kind: agent` needs a configured local harness and omits sandbox fields (`hosts`, `secrets`, `mcpServers`, `vmProfileId`). For `kind: restricted_agent` (`runtime: vm | cloud_session | durable`), declare only supported `skills`, `references`, `tools`, `hooks`, `secrets` and `hosts`. Use `kind: command` for scripts and `kind: wait` for human approvals or signals.
- **2. Evidence:** machine-verifiable `evidence: { required: true, checks: [...], artifacts: [...] }` or step `checks` / `outputs`.
- **3. Guards (opt):** `guards: { approvalNodes, allowBeforeApproval, gateBeforeApproval, prGateAfter }` in YAML; never `.nosta/workflow.json`.
- **4. Validate & share:** `F validate --json '{"path":".nosta/flows/<name>.yaml","repoRoot":"<dir>"}'` (MCP `validate_flow_yaml` inline); fix errors (missing skills/refs/secrets/evidence, bad verb) pre-`F start`. Cloud: `F push <path>` (MCP `flows.put_definition`); pull `F pull <name> --global`.
