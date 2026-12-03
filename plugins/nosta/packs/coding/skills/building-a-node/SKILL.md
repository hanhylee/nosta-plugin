---

name: building-a-node
description: Implement an approved change incrementally in an isolated git worktree with tests, reuse checks, and base drift verification.
---

# Building incrementally in a worktree

## Covers

- Setting up an isolated git worktree from fresh `origin/<base>` without editing protected branches.
- Implementing an approved spec or scoped milestone cleanly with tests alongside code.
- Reusing existing repo utilities, keeping diffs focused, and staying synced with base changes.

## Actions

### 1. Start from a clean worktree

0. Read the repo's `AGENTS.md`, `CODING_STANDARDS.md`, and any project-specific extension (`.nosta/skill-steps/building-a-node.md`).
1. Never edit or commit directly on protected branches (`main`, `master`, `staging`). Fetch the latest base and create a dedicated worktree:

   ```bash
   git fetch origin <base>
   git worktree add ../<repo>-worktrees/<branch> -b <branch> origin/<base>
   ```
2. Install dependencies and configure local untracked environment files using the repo's setup script (never copy raw secrets into tracked files or chat).
3. Run baseline typecheck and targeted tests (`nosta time -- <cmd>`) so any pre-existing base failures are known up front.
4. Bind the worktree to its Nosta Flow if not already bound (`nosta flow start --json '<json>'`).

### 2. Implement cleanly with tests

5. Before creating new helpers or files, search the codebase and installed dependencies for existing utilities or components to reuse.
6. Write tests alongside the implementation. For bug fixes, write a failing test reproducing the reported fault first and watch it fail inside the broken mechanism before applying the fix.
7. Keep changes additive and tightly scoped to the approved design. Avoid drive-by refactors, unrequested options, or weakening tests to reach green.
8. Follow the repository's lint and formatting rules. If a change grows large or crosses multiple independent behaviours, run a fresh read-only scope/split review (`reviewing-a-graph-for-cuts`) to trim or split cleanly.
9. Commit logical milestones by explicit file path once touched tests and repo linters (`nosta time -- <lint-cmd>`) are green.
10. If new facts during implementation invalidate an agreed design decision or contract, pause, update the spec/Flow tabs (`nosta artifact publish` + `nosta flow sync`), and confirm with the owner before proceeding.

### 3. Stay synced with base

11. When `origin/<base>` advances during work: fetch and merge `origin/<base>`, inspect changed signatures or callers (`git diff <old-base>..<new-base>`), fix any drift, and re-run verification gates.
12. Hand off to `closing-a-node` when implementation is complete.

## Tools

| Tool                                                         | Responsible for                                                                     |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------- |
| `nosta time [--log <path>] [--category <name>] -- <cmd>`     | Running timed lint, typecheck, and test commands with recorded wall-clock durations |
| `nosta run review`                                           | Optional fresh-context review when a branch grows oversized                         |
| `nosta flow sync --json '<json>'` / `nosta artifact publish` | Keeping Flow state and spec/alignment tabs synced when decisions change             |
| `git worktree` / `git fetch`                                 | Isolating feature branches from fresh `origin/<base>`                               |

## References

Project installs place standards under `.nosta/standards/<name>.md`; global installs place them under `~/.nosta/standards/<name>.md`.

| Document                                 | Holds                                                                 |
| ---------------------------------------- | --------------------------------------------------------------------- |
| `.nosta/standards/build-and-refactor.md` | Incremental delivery, code shape, secrets hygiene, and worktree setup |
| `.nosta/standards/testing.md`            | Behaviour-first tests and avoiding false-green test patterns          |
| `.nosta/standards/e2e-architecture.md`   | Isolated E2E testing patterns                                         |
| `.nosta/standards/spec-and-design.md`    | Spec alignment and scope discipline                                   |
