---
name: create-hooks
description: Audit repos, design approved native harness/git hooks across 5 categories, install, and smoke-test.
---

# Create Hooks

`@nosta/plugin` ships zero native hooks. Hooks use native harness/git formats and always require explicit human approval before creating, editing, or wiring. Use for hook design/review/tightening/install or recurring failures (secret leaks, protected-branch commits/pushes, swallowed test exits, unapproved destructive commands).

## 5 Categories (lightest trigger; `H` = `.claude/settings.json`, `.agents/hooks.json`; `~H` = `~/.claude/settings.json`, `~/.agents/hooks.json`)
| # | Category | Trigger | Target |
|---|---|---|---|
| 1 | Code hygiene: lint/format, forbidden patterns, fn/file caps, linter-exception bans | Git `pre-commit` / `PreToolUse` (edit) | `.git/hooks/pre-commit`, `H` |
| 2 | Git discipline: protected-branch edits/commits, force/wide-push, base sync, pre-push lint/test | Git `pre-push` / `PreToolUse` (shell) | `.git/hooks/pre-push`, `H` |
| 3 | Approval & secrets: block `.env*`, `secrets/**`/keys R/W; confirm deploy/merge/config edits | `PreToolUse` (`deny`, `ask`) | `H`, `.opencode/plugins/` |
| 4 | Proof & ship gates: required evidence, visual/schema proofs, PR invariants pre-open/merge | `PreToolUse`, `Stop` | `H` |
| 5 | Custom repo rules: invariants (`set -o pipefail` piped tests, no `spawnSync` E2E, migrations) | `PreToolUse` / `PostToolUse` / `pre-commit` / `pre-push` | script + config |

## Rubric
- **1 failure/hook:** recurring risk only; no ceremony.
- **Right layer:** repo linters/typecheckers (Biome/ESLint/Ruff/`tsc`) in `pre-commit`/`pre-push` over regexes; `PreToolUse` only for mid-turn stops (secrets, protected branches, destructive approvals).
- **Diff-first:** scope new hygiene to staged/changed lines; warn before hard-blocking noisy patterns.
- **Fast & local:** `PreToolUse` `< ~100ms`, zero network, no backtracking regexes, safe JSON (`jq`, `python3`, `node`, `bun`).
- **Actionable:** print reason + next command/fix on `deny`/`ask`.
- **Failure mode:** fail closed on malformed input (security); fail open on unrelated tools (exact tool/event).
- **Portable:** version scripts in `.nosta/hooks/` (repo), `~/.nosta/hooks/` (personal), or an extension; merge configs without clobbering.
- **No unasked style:** ask before subjective rules (comments, line caps, framework bans).

## Workflow
1. **Audit:** inspect linters, scripts, CI, git hooks (`.git/hooks/`, Husky/Lefthook), protected branches, secrets (`.env*`, `secrets/`, keys), harness configs (`H`, `~H`, OpenCode plugins); ground in repo facts, avoid duplicates.
2. **Design:** category 1–5, trigger/scope (project/global; git or `PreToolUse` / `PostToolUse` / `Stop` / `SessionStart`), script + config diff, block/ask message.
3. **Approve:** never silently create, modify, weaken, or register hooks; show script(s), config diff, block/ask scope, and non-duplication check; wait for explicit approval.
4. **Install & test (post-approval):** `chmod +x` at approved path; merge config keeping existing hooks + timeouts (`>= 30s` multi-check, `5s` fast); smoke-test negative (violating payload/diff → deny/ask + actionable msg) and positive (safe → allow, zero stderr). Never silently weaken, comment out, or delete approved hooks; fix the violation or ask user.

## Legacy `nosta init` Cleanup
`nosta hook` and `nosta check` are unsupported and `nosta init` never edits hooks; with explicit approval, strip only legacy `npx -y @nostadev/mcp hook ...` / `check` entries while keeping unrelated hooks: Claude/Antigravity (`H`, `~H`) → remove `@nostadev/mcp hook`; OpenCode (`~/.config/opencode/plugins/nosta-approve-guard.ts`, `.opencode/plugins/nosta-approve-guard.ts`) → delete plugin; Git (`pre-commit`, `pre-push`) → remove `# nosta-guardrails-hook` / `npx -y '@nostadev/mcp' check ...` block.
