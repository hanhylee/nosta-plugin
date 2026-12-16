# Pull Requests, Conflict Resolution, and Landing Standard

Reference guide for writing clear PR descriptions, trimming PRs to their minimal fix, resolving merge conflicts cleanly, triaging review notes, and safely merging and cleaning up.

---

## 1. Pull Request Titles & Bodies

Write PR descriptions for a busy reviewer who has zero session context and wants to understand the problem, solution, risk, and verification quickly.

### Conventional Titles

Use `<type>(<scope>): <what changes>` (following any repo convention for ticket IDs):

- `feat` (new capability), `fix` (bug fix), `refactor` (behaviour-preserving restructure), `chore` (cleanup/maintenance), `docs`, `test`, `perf`, `ci`, `build`, `revert`.

### Recommended Body Structure

Follow the repository's `.github/pull_request_template.md` when present; otherwise organize cleanly:

1. **Summary / Problem**: What users or callers hit today (with concrete numbers/examples), the cause, and what this PR changes. Include a brief **Diagnosis** subsection for `fix` PRs.
2. **What Changed**: Concise bullets describing behaviour and architecture changes (add a small Mermaid diagram when call flow, architecture, or state machines change meaningfully).
3. **Data / Schema Changes** (when applicable): Tables, columns, migrations, backfill notes, and compatibility with existing data.
4. **Verification / Evidence**: How behaviour was verified — linked traces, matrices, commands, screenshots, or short recordings for user-facing changes (matching `evidence.md`).
5. **Merge Risk & Rollback**: Highlight High/Medium risk surfaces (auth, billing, migrations, hot paths) and whether rollback is a clean revert or requires extra steps.
6. **Open Questions / Feedback** (when needed): Explicit trade-offs or follow-ups the reviewer should weigh in on.

### Quality Checks Before Posting

- Describe the **final branch state** cleanly (keep intermediate debug history and review round logs out of the PR body).
- Verify every claim against current code and telemetry (no separate PR-body-only reviewer pass; Ship Review covers accuracy).
- Ensure any linked screenshots or media use durable URLs accessible to reviewers (never localhost or private-network URLs).
- Open ready PRs only when ready for review/approval; use `--draft` for work in progress.

---

## 2. Trimming a PR to Its Minimal Fix

Before requesting review on a bug-fix PR, audit every hunk:

1. **Root cause first**: Confirm the change fixes the fault at its origin rather than adding downstream workarounds or bumped limits.
2. **Revert unrelated churn**: Drop unrequested refactors, drive-by edits, and unused helpers; file unrelated pre-existing issues separately.
3. **Reuse existing code**: Replace duplicated helpers with existing repo utilities or library calls.
4. **Proportional tests**: Keep tests focused on the reported broken behaviour, reusing existing fixtures and test files.

---

## 3. Merge Conflict Resolution & Safe Force-With-Lease

### Resolving Conflicts Cleanly

On an open PR, prefer **merging** `origin/<base>` (rather than force-rebasing) when review comments are already anchored to commits:

1. Fetch and inspect: `git fetch origin <base>` and check conflicting commits (`git log --oneline HEAD..origin/<base> -- <files>`).
2. Merge with diff3 context so you see the merge base alongside both sides:

   ```bash
   git merge --no-commit --no-ff origin/<base>
   git checkout --conflict=diff3 -- $(git diff --name-only --diff-filter=U)
   ```
3. Resolve hunk by hunk without blindly running `git checkout --ours` or `--theirs` on whole files (preserve landed work from other PRs, keep needed imports, update renamed symbols across callers).
4. Verify zero conflict markers remain, run linters/typechecks/tests at the new `HEAD`, commit, and push.

### Safe Force-With-Lease (Push a Verified SHA)

When rewriting history on a feature branch is required, local branch refs can be stale and bare `--force-with-lease` only checks your local tracking ref. Lock the lease explicitly to the verified remote SHA:

```bash
git fetch origin
# 1. Read <EXPECTED_REMOTE_SHA> directly from the code host (PR head SHA)
git merge-base --is-ancestor <EXPECTED_REMOTE_SHA> <FINAL_SHA> && echo ok
git push --force-with-lease=refs/heads/<branch>:<EXPECTED_REMOTE_SHA> origin <FINAL_SHA>:refs/heads/<branch>
# 2. Re-read the PR head SHA from the code host to confirm it equals <FINAL_SHA>
```

---

## 4. Triaging Reviews and CI Checks

Track PR review notes, CI checks, and mergeability cleanly:

- Inspect live PR checks, review threads, and mergeability via your code host CLI (`gh pr view`, `gh pr checks`) or PR tools; pair with your host's PR watcher rather than polling in foreground `sleep` loops.
- Record each finding, escalate disagreements cleanly with concrete options and trade-offs, and fix the root defect class across the whole branch diff (not just one line).
- If an external CI check fails: inspect failure logs, distinguish PR-caused failures from base/infra flakes (re-run flaky infra jobs once via `gh run rerun --failed`), and never silently ignore real test failures.

---

## 5. Merge Preconditions and Teardown

### Preconditions Before Merging

1. Only auto-merge authorized deliveries to `staging`. Honor explicit custom approvals and branch protection. Promotion to `main` and production deployment require explicit owner approval through `release_review`. Never bypass protection with `--admin`.
2. Verify the passing end-of-build review against the exact HEAD, base, approved Spec and current evidence. Ship and Land PR reuse that result without another reviewer. If HEAD or the base changes, refresh proof, rerun timed checks and independent review, and verify the new pair before merging.
3. For staging, check live state immediately before merging. Verify the PR is open, ready, targets `staging`, matches the reviewed HEAD, is mergeable with `behindBy === 0`, has no unresolved reviews and has passed all required checks. Stop on failed, pending, unknown or stale results. Squash-merge with the verified head SHA as a precondition. Confirm the merge commit landed on `staging` before completing the Flow or removing the worktree.

### Post-Merge Verification & Teardown

1. Sync local `<base>` (`git fetch origin <base> && git pull --ff-only origin <base>`).
2. Watch any post-merge deploy/CI workflow and run configured staging/post-deploy checks when applicable.
3. Update linked tracker tickets and close the bound Nosta Flow (`nosta flow sync` with `status: "complete"`).
4. Stop ticket-only local servers/containers, remove completed temporary worktrees (`git worktree remove <path>`), and clean up temporary logs (preserving any worktree with uncommitted changes).
