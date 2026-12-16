---

name: building-a-node
description: Incremental worktree build off origin/staging with tests, reuse checks, base sync.
---

## Covers

- Isolated worktree build off `origin/staging`; tests, reuse, base sync.

## Actions

0. Read `AGENTS.md`, `CODING_STANDARDS.md`, `.nosta/skill-steps/building-a-node.md`.
1. Never edit/commit `main`, `master`, `staging`. Worktree: `git fetch origin staging && git worktree add ../<repo>-worktrees/<branch> -b <branch> origin/staging`.
2. Setup deps + untracked local env via repo script (never put raw secrets in tracked files/chat).
3. Baseline typecheck + targeted tests (`nosta time`) for pre-existing base failures; bind Flow if unbound (`nosta flow start --json '<json>'`).
4. Search repo + installed deps for reusable utilities/components before adding helpers/files.
5. Test alongside code; bug fixes: failing repro test first, watch fail in broken mechanism pre-fix.
6. Keep edits additive, scoped to approved design (no drive-by refactors, unrequested options, weakened tests); follow repo lint/format; 1 branch/PR per issue (code+tests+proof; never split by line/test caps).
7. Commit milestones by explicit path once touched tests + linters (`nosta time -- <lint-cmd>`) pass.
8. If facts invalidate agreed design/contract: pause, update `spec` (`nosta artifact publish --slot spec` + `nosta flow sync`), confirm w/ owner.
9. On `origin/staging` drift: fetch+merge, inspect `git diff <old-base>..<new-base>` (signatures/callers), fix, rerun gates → `closing-a-node`.

## Tools

| Tool                                                         | For                         |
| ------------------------------------------------------------ | --------------------------- |
| `nosta time [--log <path>] [--category <name>] -- <cmd>`     | Timed gates                 |
| `closing-a-node`                                             | Review + draft Ship dossier |
| `nosta flow sync --json '<json>'` / `nosta artifact publish` | Flow/`spec` sync            |
| `git worktree` / `git fetch`                                 | Branch isolation            |

## References

Proj `.nosta/standards/<name>.md`; global `~/.nosta/standards/<name>.md`.

| Doc                                      | Holds                               |
| ---------------------------------------- | ----------------------------------- |
| `.nosta/standards/build-and-refactor.md` | Delivery, shape, secrets, worktrees |
| `.nosta/standards/testing.md`            | Tests, no false-green               |
| `.nosta/standards/e2e-architecture.md`   | Isolated E2E                        |
| `.nosta/standards/spec-and-design.md`    | Invariants, File Tree, scope        |
