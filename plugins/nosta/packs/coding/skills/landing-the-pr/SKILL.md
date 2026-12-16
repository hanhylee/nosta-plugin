---

name: landing-the-pr
description: Land PR: track CI/reviews, fix root causes, diff3 conflicts, verify preconditions, merge, tear down.
---

## Covers

- CI/review tracking, `diff3` conflicts, merge preconditions, staging merge, teardown.

## Actions

0. Read `AGENTS.md`, `.nosta/skill-steps/landing-the-pr.md`.
1. Reviews & CI: check `gh pr view <N>`/`gh pr checks <N>` (or host tools); use host PR watcher (no foreground `sleep` loops). Triage threads: fix, reply/clarify, escalate. Fix valid in-scope findings + diff-wide siblings; escalate disagreements/trade-offs w/ options (never silently skip/comply). Failed CI (`gh run view --log-failed`): fix PR failures; infra flakes or `origin/<base>` failures → rerun once (`gh run rerun --failed`), report persistent blockers. Confirm threads addressed + checks green.
2. Conflicts: merge `origin/<base>` (not force-rebase) keeping comments anchored: `git fetch origin <base> && git merge --no-commit --no-ff origin/<base> && git checkout --conflict=diff3 -- $(git diff --name-only --diff-filter=U)`. Check `git log --oneline HEAD..origin/<base> -- <files>`, resolve hunk-by-hunk (never whole-file `git checkout --ours`/`--theirs`), zero markers, rerun gates at `HEAD`, commit, push.
3. Preconditions: auto-merge only authorized `staging` deliveries; honor custom approvals + branch protection (`main`/prod require owner `release_review`; never `--admin`). Verify passing review matches `HEAD`, base, Spec, evidence (Ship/Land PR reuse). Check live head+base SHAs right pre-merge: open, ready, targets `staging`, matches reviewed `HEAD`, mergeable, `behindBy === 0`, zero unresolved reviews, required checks passed (stop on failed/pending/unknown/stale; on `HEAD`/base change, refresh proof, rerun timed checks+review, update PR+Flow, re-verify).
4. Merge & teardown: squash-merge pinned to head (`gh pr merge <N> --squash --match-head-commit <sha>` or host equiv.); confirm commit on `staging` pre-Flow completion/worktree removal (stop+report if unconfirmed). Watch post-merge CI/deploy (`gh run list --branch <base> --commit <sha>`) + post-deploy/staging checks. Update tickets, complete Flow (`nosta flow sync`, `status: "complete"`), stop ticket-only servers/containers, remove worktrees (`git worktree remove <path>`).

## Tools

| Tool                                                                         | For                  |
| ---------------------------------------------------------------------------- | -------------------- |
| `closing-a-node`                                                             | Review changed build |
| `nosta time -- <cmd>`                                                        | Timed gates          |
| `nosta flow sync --json '<json>'`                                            | PR/completion sync   |
| `gh pr view` / `gh pr edit` / `gh pr merge` / `gh run view` / `gh run rerun` | PR/merge/CI          |

## References

Proj `.nosta/standards/<name>.md`; global `~/.nosta/standards/<name>.md`.

| Doc                                  | Holds                                                |
| ------------------------------------ | ---------------------------------------------------- |
| `.nosta/standards/pr-and-landing.md` | Conflicts, force-with-lease, preconditions, teardown |
| `.nosta/standards/code-review.md`    | Severities, triage, siblings                         |
| `.nosta/standards/evidence.md`       | Merge/post-deploy proof                              |
| `.nosta/standards/flows.md`          | Auto staging, completion                             |
