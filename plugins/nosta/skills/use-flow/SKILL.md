---
name: use-flow
description: Discover, validate, run, sync evidence for, inspect, and control Nosta YAML workflows via CLI or MCP.
---

# Use Flows

Run `.nosta/flows/<verb>.yaml`, `~/.nosta/flows/<verb>.yaml`, or bundled blank-slate `explore`; sync verifiable evidence (`F` = `nosta flow`):

1. **Bind turn 1:** `F start` or `nosta artifact publish` (`slot: "spec"`) so `spec`, `difit` diff, checks, and single `ship` tab share 1 URL; re-sync `spec` on invariant/design change.
2. **Discover/pull/validate:** local `.nosta/flows/*.yaml`, `~/.nosta/flows/*.yaml`, or blank-slate; cloud via MCP `toolkits_call` (`flows.list_definitions`, `flows.get_definition`) or `F list [--query <text>]`, pull `F pull <name> [--global | --repo <dir>]`. Validate modified/unfamiliar YAML: `F validate --json '{"path":".nosta/flows/<name>.yaml","repoRoot":"<dir>"}'` (MCP `validate_flow_yaml` inline).
3. **Start idempotently:** `F start --json '{"workflow":"<name>","repoRoot":"<dir>"}'` (opt `values`); reuses `(commonRepo, branch)` across retries/worktrees unless `forceNew: true`.
4. **Sync & inspect:** `F sync --json '{"flowId":"<id>","repoRoot":"<dir>"}'` (checks/artifacts/diffs). Inspect: `F get --json '{"flowId":"<id>"}'`, `nosta flows.get --id <id>`, MCP (`flows.get`, `flows.list_events`, `flows.list` w/ `flat: true` paging; discover `toolkits_search` or offline `nosta search <query>`).
5. **Control & gates:** `F advance` or MCP (`flows.signal`, `flows.start`, `flows.cancel`) + `wait_for_flow`. Never run `F approve`, `F bypass`, `flows_approve`, or `toolkits_call({ toolkit: "flows", tool: "approve" })` without explicit human confirmation.
