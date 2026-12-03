# Build, Incremental Delivery, Worktrees, and Refactoring Standard

Reference guide for incremental implementation, clean code shape, git worktree hygiene, merge simulation, metric-driven refactors, and behaviour-preserving refactoring.

---

## 1. Implementation & Code Shape Principles

### Incremental Delivery

- **Align before building complex work**: Agree on scope, edge cases, and verification criteria before writing code.
- **Small, focused changes**: Keep each PR or milestone scoped to one coherent behaviour or fix so reviewers can inspect it quickly and revert cleanly if needed.
- **Additive first**: Give new parameters defaults so existing callers keep working. When a signature change would ripple across unrelated modules, consider an additive path or a dedicated preparatory refactor PR.
- **Match repository conventions**: Follow the repo's `AGENTS.md`, `CODING_STANDARDS.md`, lint rules, and any user-configured repo hooks.

### Practical Code Shape

- **Prefer plain, readable constructs**: Favor straightforward control flow, simple data structures, and direct functions over unnecessary indirection or speculative abstractions.
- **Avoid unrequested extras**: Do not introduce flags, modes, fallbacks, or configuration layers not needed by the task.
- **Reuse existing utilities**: Search the repository and installed dependencies before writing new helpers for parsing, formatting, retries, pagination, or validation.
- **Deep modules with clear ownership**: Group related logic behind cohesive entry points rather than scattering conditionals across unrelated callers. Place new files alongside existing modules owning the same concept.
- **Follow the repo's comment and docstring policy**: Respect repo linters and style rules. Express intent through clear names and small functions; avoid redundant comments that merely restate what code does, and preserve existing helpful comments in untouched areas.
- **Handle errors explicitly**: Avoid silently swallowing errors or masking broken invariants with defensive fallbacks. Log diagnostic context rather than leaking raw internals into user-facing outputs.

### Test vs. Eval Boundary

- **Deterministic tests**: Run locally and in CI with zero external network calls (unit, integration, and local full-stack/loopback E2E tests).
- **Evals**: Checks that require live models, external providers, or rubric judging of generated output. Do not replace an external-behaviour eval with a mock that only echoes fixture data.

### Secrets Hygiene

- Never print, log, commit, or pass raw secret values (API keys, tokens, credentials, `.env` contents) in CLI arguments, commit messages, PR descriptions, artifacts, or chat.
- Pass secrets via environment variables, stdin, or untracked secret files excluded from version control. Verify required secrets by **key name** only.

---

## 2. Worktrees, Branching, and Merge Hygiene

### Isolated Worktrees

```bash
git fetch origin <base>
git worktree add <path> -b <branch> origin/<base>
```

- Start every change from a fresh `origin/<base>` (never branch from an un-fetched local base or commit directly on protected branches like `main` or `staging`).
- Fresh worktrees contain only tracked files — install dependencies and configure untracked local `.env` files per the repo's setup script before running tests.
- Before pushing or opening a PR, sync with `origin/<base>`, run typechecks, tests, repo linters,. Conflict-free merges can still break changed function signatures or imports.
- Recover safely from remote refs (`git worktree add <path> -b recover/<branch> origin/<branch>`) instead of force-resetting shared branches.

### Branch & Shell Hygiene

- Never edit, commit, merge, revert, or cherry-pick directly on protected branches like `main` or `staging`; work in a feature branch or isolated worktree.
- Follow shell safety practices: preserve test exit codes across pipes (`set -o pipefail` or `PIPESTATUS`), avoid self-matching `pgrep` patterns (`pgrep -f '[m]y-proc'`), and prefer async `spawn` over blocking `spawnSync` in E2E specs. If you want automated enforcement, author explicit repo hooks with the `create-hooks` skill.

### Simulating Parallel Branch Merges

Before planning merge order across multiple active branches, test pairwise mergeability without mutating any worktree:

```bash
# Check if one branch is already an ancestor of the other
git merge-base --is-ancestor <tipA> <tipB>

# Simulate merge without touching the working tree (exit 0 = clean, exit 1 = clash)
git merge-tree --write-tree --name-only --no-messages <tipA> <tipB>
```

- Two individually green branches can still conflict; a three-dot diff (`base...tip`) does not prove mergeability.
- When branches clash, pick a deterministic merge order (foundational changes underneath, smaller overlapping diffs on top) and resolve conflicts explicitly.

---

## 3. Metric-Driven ("Hill-Climb") Refactors

Use a hill-climb workflow for large migrations with one measurable objective (for example, migrating views onto a shared UI package or eliminating legacy API callers):

1. **Inventory first**: List the sites counted by the objective metric, which existing shared component/utility replaces each, and any genuinely needed additions to shared packages.
2. **Define a deterministic score command**: One command printing a numeric score (typically targeting `0`), scoped to explicit paths, plus baseline parity captures (tests and/or screenshots for UI states).
3. **Iterate in small verified steps**: Each step strictly improves the score while preserving 100% feature parity (controls, states, routes, accessibility, and behaviour).
4. **Verify each step**: Re-run the score command (`nosta time -- <score-cmd>`), capture before/after proof (`nosta proof capture-visual` for UI), and run an independent parity review in a clean read-only session until clean (bounded rounds per step).
5. **Avoid scope creep**: Keep unrelated bug fixes and unapproved shared-primitive changes out of the migration; fix pre-existing bugs in separate follow-up PRs.

---

## 4. Behaviour-Preserving Refactors

A pure refactor moves, renames, or simplifies structure without changing observable behaviour.

1. **Keep behaviour unchanged**: Do not mix feature additions or bug fixes into a pure refactor PR.
2. **Record baseline contracts**: Capture existing test results, exported public signatures/types, and API schemas (when applicable) before modifying code (`nosta proof capture`).
3. **Prove equivalence with existing suites**: Existing behaviour tests should continue passing (updating import paths only where modules moved). Avoid adding redundant unit tests that merely mirror moved internal code.
4. **Clean up completely**: Remove dead files, stale exports, and obsolete references across the repository (verify with `git grep`), and confirm lint and architecture checks pass.
