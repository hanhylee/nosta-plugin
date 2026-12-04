---

trigger: always_on
description: Never edit, commit, or push directly on the default branch.
---

# Never edit, commit, or push directly on the default branch

Never make edits, local commits, non-fast-forward merges (`git merge` without `--ff-only`), `git revert`, `git cherry-pick`, or direct pushes on the repository's configured protected `<base>` branch (e.g. `main`, `master`, or `staging`) in a project repository.

## Required workflow

1. Keep the primary checkout clean on `<base>` and synced with `origin/<base>` (`git fetch origin <base> && git pull --ff-only origin <base>`).
2. Start every change in a fresh branch or isolated git worktree off `origin/<base>`.
3. Run required lint, typecheck, test, and review gates, open a PR, and wait for explicit approval before merging into `<base>`.
4. After merge, sync local `<base>` (`git fetch origin <base> && git pull --ff-only origin <base>`) and remove the completed temporary worktree.
