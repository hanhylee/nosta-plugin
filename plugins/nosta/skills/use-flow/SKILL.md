---

name: use-flow
description: Discover, validate, start, sync evidence for, inspect, and control Nosta YAML workflows via the Nosta CLI and Remote MCP tools.
---

# Using Nosta Flows

Use this skill to run any workflow in `.nosta/flows/<verb>.yaml` or `~/.nosta/flows/<verb>.yaml` (or the bundled blank-slate `explore` flow) and keep the Nosta flow page updated with verifiable evidence.

## Core Lifecycle

1. **Bind on turn 1:**
   - Start or bind a Nosta Flow on turn 1 of every ticket or feature (`nosta flow start` or `nosta artifact publish` with `slot: "alignment"`) so every decision, spec, diff, and check lands in one live Flow URL from the beginning.
   - Re-sync affected Flow tabs (`alignment`, `spec`) immediately whenever an agreed decision changes.
2. **Discover & validate:**
   - Inspect `.nosta/flows/*.yaml` in the repo or `~/.nosta/flows/*.yaml` (or start `explore` for blank-slate work).
   - Run `nosta flow validate --json '{"path":".nosta/flows/<name>.yaml","repoRoot":"<dir>"}'` (or Remote MCP `validate_flow_yaml` for inline YAML) before starting a modified or unfamiliar workflow.
3. **Start idempotently:**
   - Run `nosta flow start --json '{"workflow":"<name>","repoRoot":"<dir>"}'` (with optional `values`).
   - Active bindings on `(commonRepo, branch)` are reused automatically across retries and git worktrees unless `forceNew: true` is passed.
4. **Record evidence & sync:**
   - Run `nosta flow sync --json '{"flowId":"<id>","repoRoot":"<dir>"}'` to publish check results, artifacts, and diff snapshots as steps complete.
   - Inspect status via `nosta flow get --json '{"flowId":"<id>"}'` or Remote MCP `flows_get`, `flows_list_events`, and `flows_list`.
5. **Control & human gates:**
   - Use `nosta flow advance` locally, or Remote MCP `flows_signal`, `flows_start`, `flows_cancel`, and `wait_for_flow` as needed.
   - Never run `nosta flow approve`, `nosta flow bypass`, or Remote MCP `flows_approve` without explicit confirmation from the human owner.
