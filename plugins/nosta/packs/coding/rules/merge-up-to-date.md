---

trigger: always_on
description: Require up-to-date, conflict-free branches before merging or deploying.
---

# Require up-to-date, conflict-free branches before merging or deploying

Never merge a PR that has merge conflicts or sits behind its base branch. Never deploy from a stale default-branch checkout.

## Required checks before merging a PR

1. Read the PR state right before merging (`pull_request_read` or equivalent).
2. Require `mergeability === "mergeable"` and `behindBy === 0`.

### When a branch is behind or has conflicts

1. Fetch the latest base branch with `git fetch origin <base>`.
2. Rebase onto or merge `origin/<base>` and resolve conflicts without reverting work that another PR landed.
3. Re-run all required verification gates at the new `HEAD` and push the updated branch.
4. Re-confirm `mergeability === "mergeable"` and `behindBy === 0` before merging.

## Required check before deploying

Before running any deploy command, run `git fetch origin <base> && git pull --ff-only origin <base>` (for the repository's configured default branch) and verify `HEAD` matches `origin/<base>` so a deploy never rolls back a newer merged commit.
