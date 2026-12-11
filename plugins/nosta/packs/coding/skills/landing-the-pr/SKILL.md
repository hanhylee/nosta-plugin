---

name: landing-the-pr
description: Land an open PR cleanly: track CI and review comments, fix root-cause issues, resolve merge conflicts safely, verify up-to-date preconditions before merge, and tear down.
---

# Landing the PR

## Covers

- Monitoring an open PR's CI checks, review threads, and mergeability without foreground sleep loops.
- Tracking and resolving review comments cleanly.
- Resolving merge conflicts hunk-by-hunk (`diff3`) without reverting landed base changes.
- Verifying merge preconditions, merging on approval, and cleaning up worktrees/flows.

## Actions

### 1. Track reviews and CI

0. Read the repo's `AGENTS.md` and any project-specific extension (`.nosta/skill-steps/landing-the-pr.md`) first.
1. Inspect live PR checks, review threads, and mergeability via `gh pr view <N>` and `gh pr checks <N>` (or your host's PR tools). Pair with your host's PR watcher rather than polling in foreground `sleep` loops.
2. Triage every open review comment and thread into fix, reply/clarify, or escalate.
3. Fix valid in-scope findings cleanly — searching the full branch diff for sibling instances of the same defect class rather than patching only one line.
4. When you disagree with a reviewer suggestion or face a product/behaviour trade-off, escalate clearly to the owner with options and concrete trade-offs instead of silently skipping or complying.
5. Only when new commits were pushed to address review findings or conflicts, re-run affected repo linters/tests (`nosta time -- <cmd>`) and the unified Ship Review (`nosta run review`), then update the PR body if behaviour changed.
6. If a CI check fails, inspect the logs (`gh run view --log-failed`): fix PR-caused failures on the branch; for infra flakes or pre-existing base failures (confirmed on `origin/<base>`), rerun failed jobs once (`gh run rerun --failed`) and report persistent base/infra blockers explicitly.
7. Confirm all review threads are addressed and required checks are green before moving to merge.

### 2. Resolve merge conflicts cleanly

8. On an open PR, prefer merging `origin/<base>` over force-rebasing so review comments stay anchored to commits:

   ```bash
   git fetch origin <base>
   git merge --no-commit --no-ff origin/<base>
   git checkout --conflict=diff3 -- $(git diff --name-only --diff-filter=U)
   ```
9. Inspect recent base commits on conflicting files (`git log --oneline HEAD..origin/<base> -- <files>`), resolve hunk by hunk (never blindly `git checkout --ours`/`--theirs` on whole files), verify zero conflict markers remain, re-run linters/typechecks/tests at the new `HEAD`, commit, and push.

### 3. Verify preconditions, merge, and tear down

10. Check the classified risk tier (`nosta classify-risk --repo <worktree> --base origin/staging --gate ship`):
    - **`leaf` / `medium`**: Auto-merge into `staging` once timed gates, `ProofBundle` verification, and the single unified Ship Review (`P1: 0 / P2: 0`) pass.
    - **`critical` (`hitl`) or `staging → main` Release PRs**: Pause and merge **only** on explicit human approval. Never bypass branch protection with `--admin`.
11. Read live PR state right before merging (`gh pr view <N> --json state,isDraft,baseRefName,mergeable,mergeStateStatus,statusCheckRollup,headRefOid`) and confirm `mergeable === "MERGEABLE"`, `behindBy === 0`, not draft, and all required checks green.
12. Merge using the repository's configured merge method (`--squash`, `--merge`, or `--rebase`), confirm the merge commit landed on `staging` (or `main` for a Release PR), and sync local `<base>` (`git fetch origin <base> && git pull --ff-only origin <base>`).
13. Watch any post-merge CI/deploy workflow (`gh run list --branch <base> --commit <sha>`) and run configured post-deploy/staging verification checks when applicable.
14. Update linked tracker tickets, complete the bound Nosta Flow (`nosta flow sync --json '<json>'` with `status: "complete"`), stop ticket-only local servers/containers, and remove completed temporary worktrees (`git worktree remove <path>`).

## Tools

| Tool                                                                         | Responsible for                                                             |
| ---------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `nosta run review`                                                           | Single unified fresh-context Ship Review on updated commits                 |
| `nosta time -- <cmd>`                                                        | Running timed lint/test gates                                               |
| `nosta flow sync --json '<json>'` / `nosta classify-risk`                    | Syncing PR/completion state to the Flow and checking risk-gated merge tiers |
| `gh pr view` / `gh pr edit` / `gh pr merge` / `gh run view` / `gh run rerun` | Checking PR state, merging, and inspecting/rerunning CI                     |

## References

Project installs place standards under `.nosta/standards/<name>.md`; global installs place them under `~/.nosta/standards/<name>.md`.

| Document                             | Holds                                                                     |
| ------------------------------------ | ------------------------------------------------------------------------- |
| `.nosta/standards/pr-and-landing.md` | Conflict resolution, safe force-with-lease, merge preconditions, teardown |
| `.nosta/standards/code-review.md`    | Review severities, finding triage, and sibling-fix discipline             |
| `.nosta/standards/evidence.md`       | Merge evidence and post-deploy verification                               |
| `.nosta/standards/flows.md`          | Risk-tiered shipping and flow completion                                  |
