---

name: reviewing-a-graph-for-cuts
description: Run an optional independent scope-trimming or PR-split review on a complex spec before coding or on an oversized branch during build.
---

# Reviewing scope for cuts and clean splits

## Covers

- Auditing a complex spec before implementation to cut unnecessary complexity and reuse existing code.
- Auditing a large or sprawling branch to trim scope first and, if still oversized, split into independent, reviewable PRs.

## Actions

### 1. Pre-build scope review

1. Run a fresh, read-only review on the spec against the repository's base code.
2. Inspect the report for:
   - Requirements or options that do not trace back to the actual user goal.
   - Existing repository utilities or installed libraries that replace custom code.
   - Files or abstractions placed at the wrong architectural layer.
   - Multi-part plans bundling unrelated issues that are cleaner as separate PRs.
3. Apply clear simplifications to the spec before requesting approval; surface any cut that alters an agreed product requirement to the owner.

### 2. Mid-build trim & split review

4. When a branch grows oversized or mixes multiple behaviours, run a fresh, read-only review comparing the spec and `git diff <base>..HEAD` against the repo.
5. Apply clear scope cuts and reuse improvements first, re-run lint/tests (`nosta time -- <cmd>`), and check the diff size (`git diff --numstat <base>..HEAD`).
6. If the review returns `NO SPLIT`, keep the change unified. If it returns `SPLIT`, split along independent user-visible behaviours — each part carrying its own proving tests and standalone verification (never split production code into one PR and its tests into another).

### 3. Reviewer checklist (when acting as the read-only reviewer)

7. Read the spec, branch diff (`git diff <base>`), touched files, surrounding repo utilities, and dependency manifests (`package.json` / `pyproject.toml` / `Cargo.toml` / `go.mod`).
8. Check for unnecessary options, duplicated helpers, native library capabilities, wrong-layer edits, and low-value tests.
9. Cite exact `file:line` or spec lines, explain what can be removed or reused, and conclude with `VERDICT: NO SPLIT` or `VERDICT: SPLIT` (with concrete independent slices). Edit no files.

## Tools

| Tool                  | Responsible for                                              |
| --------------------- | ------------------------------------------------------------ |
| `nosta run review`    | Running a fresh-context review flow against the branch diff  |
| `git diff --numstat`  | Measuring diff size and file spread before and after cuts    |
| `nosta time -- <cmd>` | Re-running timed tests and linters after applying scope cuts |

## References

Project installs place standards under `.nosta/standards/<name>.md`; global installs place them under `~/.nosta/standards/<name>.md`.

| Document                                 | Holds                                                                 |
| ---------------------------------------- | --------------------------------------------------------------------- |
| `.nosta/standards/code-review.md`        | Reuse audit, simplification priorities, and scope/split review rubric |
| `.nosta/standards/spec-and-design.md`    | Spec grounding and incremental slicing principles                     |
| `.nosta/standards/build-and-refactor.md` | Incremental delivery and worktree hygiene                             |
