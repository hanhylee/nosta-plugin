---

name: create-hooks
description: Audit a repository, design high-signal native harness or git hooks across Nosta's five hook categories, obtain explicit user approval, install them cleanly into the chosen harness or repository, and verify them end to end.
---

# Creating Good Hooks

`@nosta/plugin` ships **zero native hooks**. Hooks belong to the user and the repository, are authored directly in standard harness or git hook formats, and **always require explicit human approval** before creating, editing, or wiring any hook file.

## When to use

- The user asks to create, review, tighten, or install hooks for a repository or personal harness setup.
- A recurring failure happened (secret exposure, accidental commit or push to a protected branch, silently swallowed test exit codes, unapproved destructive commands) and the user wants a deterministic hook to prevent repeats.

## The five defined hook types

Organize every hook into one of five clear categories and pick the lightest-weight trigger that stops the failure mode:

| Hook type                           | What it guards                                                                                                         | Recommended trigger                                                      | Typical target files                                                   |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| **1. Code hygiene**                 | Linter/formatter checks, forbidden patterns, function/file caps, linter-exception bans                                 | Git `pre-commit` or `PreToolUse` (edit)                                  | `.git/hooks/pre-commit`, `.claude/settings.json`, `.agents/hooks.json` |
| **2. Git discipline**               | Protected branch edits/commits, force-push / wide-push blocks, base-branch sync, pre-push lint/test gates              | Git `pre-push` or `PreToolUse` (shell)                                   | `.git/hooks/pre-push`, `.claude/settings.json`, `.agents/hooks.json`   |
| **3. Approval & secret boundaries** | Blocking reads/writes to `.env*` / `secrets/**` / keys, requiring human confirmation before deploy/merge/config edits  | Harness `PreToolUse` (`deny` or `ask`)                                   | `.claude/settings.json`, `.agents/hooks.json`, `.opencode/plugins/`    |
| **4. Proof & ship gates**           | Checking required evidence, visual/schema proofs, or PR description invariants before opening or merging a PR          | Harness `PreToolUse` / `Stop`                                            | `.claude/settings.json`, `.agents/hooks.json`                          |
| **5. Custom repo rules**            | Repo-specific invariants (e.g., `set -o pipefail` on piped tests, no `spawnSync` in E2E specs, schema/migration rules) | Matching trigger (`PreToolUse`, `PostToolUse`, `pre-commit`, `pre-push`) | Project hook script + harness or git hook config                       |

## What makes a good hook

Apply this quality rubric to every hook you propose:

- **One concrete failure mode per hook:** Every hook must stop a real, recurring mistake — never add ceremony hooks without a demonstrated risk.
- **Right layer first:** Prefer existing repo linters/typecheckers (Biome, ESLint, Ruff, `tsc`) invoked in `pre-commit` / `pre-push` over fragile regexes. Use harness `PreToolUse` hooks only when stopping an agent mid-turn matters (secrets, protected branches, destructive approvals).
- **Diff-first on existing repos:** Scope new code-hygiene checks to staged or changed lines first so legacy files do not immediately block unrelated work. Start noisy pattern checks in warning mode before turning them into hard blocks.
- **Fast and local:** Keep `PreToolUse` hooks under ~100ms with zero network calls. Avoid catastrophic backtracking regexes and parse tool JSON safely (`jq` / `python3` / `node` / `bun`).
- **Actionable error messages:** When a hook denies or asks, print the exact reason and the exact next command or fix so neither the user nor the agent has to guess.
- **Fail closed on malformed input for security hooks, fail open cleanly on unrelated tools:** Match only the specific tool/event needed so unrelated actions stay fast and unaffected.
- **Portable & installable:** Store reusable hook scripts in a versioned folder (for example `.nosta/hooks/` in the repo, `~/.nosta/hooks/` for personal hooks, or inside a personal/team extension pack) and wire them cleanly into the user's chosen harness config without overwriting existing user hooks.
- **Never bake in personal opinions unasked:** Ask the user before adding subjective style constraints (comment policies, line-count limits, framework bans).

## Workflow

### 1. Audit the repository and harness first

1. Inspect the repository's existing linters, package scripts, CI checks, git hooks (`.git/hooks/`, Husky/Lefthook), protected branches, and secret paths (`.env*`, `secrets/`, key files).
2. Inspect the user's active harness hook config (`.claude/settings.json`, `~/.claude/settings.json`, `.agents/hooks.json`, `~/.agents/hooks.json`, or OpenCode plugins) so new entries merge cleanly without duplicating or clobbering existing hooks.
3. Ground every proposed hook in observed repository facts.

### 2. Design minimal, high-signal hooks

For each proposed hook, specify:

- **Type** (one of the 5 defined categories above),
- **Trigger & scope** (project vs personal global; git hook vs harness `PreToolUse`/`PostToolUse`/`Stop`/`SessionStart`),
- **Exact script & config diff**, and
- **Expected block/ask message**.

### 3. Present the exact proposal and wait for explicit approval

Never silently create, modify, weaken, or register hooks. Before writing any file:

1. Show the exact hook script(s) and exact harness / `.git/hooks/` config diff.
2. Explain what each hook blocks or asks on, and confirm it will not duplicate existing hooks.
3. Wait for explicit human approval before writing or installing anything.

### 4. Install and smoke-test

Only **after** the user explicitly approves:

1. Write the executable hook script(s) (`chmod +x`) to the approved location (repo `.nosta/hooks/`, personal `~/.nosta/hooks/`, or `.git/hooks/`).
2. Merge the hook registration into the approved harness config (preserving all existing user hooks and setting safe timeouts, e.g. `>= 30s` for multi-check hooks or `5s` for fast guards).
3. Smoke-test every installed hook with two real inputs:
   - **Negative case:** feed a representative violating payload/diff and verify it exits/returns `deny` or `ask` with the expected actionable message.
   - **Positive case:** feed a normal safe payload/diff and verify it allows cleanly with zero stderr noise.

### Hook discipline

Never silently weaken, comment out, or delete an approved hook to get past a failing check. Fix the underlying violation or ask the user explicitly to revise the hook.

### Cleaning up legacy Nosta hooks

Earlier versions of `nosta init` wrote unpinned `npx -y @nostadev/mcp hook ...` / `check` entries. Because `nosta hook` and `nosta check` are removed and `nosta init` never modifies hook files automatically, audit and (with explicit user approval) remove only legacy Nosta-generated entries while preserving all unrelated user hooks:

- Claude Code (`~/.claude/settings.json`, `.claude/settings.json`): remove hook entries invoking `@nostadev/mcp hook`.
- Antigravity (`~/.agents/hooks.json`, `.agents/hooks.json`): remove hook entries invoking `@nostadev/mcp hook`.
- OpenCode (`~/.config/opencode/plugins/nosta-approve-guard.ts`, `.opencode/plugins/nosta-approve-guard.ts`): remove the legacy generated plugin file if present.
- Git hooks (`.git/hooks/pre-commit`, `.git/hooks/pre-push`): remove the `# nosta-guardrails-hook` / `npx -y '@nostadev/mcp' check ...` block if present.
