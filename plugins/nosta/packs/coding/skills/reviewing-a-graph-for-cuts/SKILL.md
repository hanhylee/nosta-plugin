---

name: reviewing-a-graph-for-cuts
description: Run an optional independent scope-trimming review on a spec before coding or on a branch during build to cut unnecessary complexity and reuse existing code.
---

# Reviewing scope for cuts

## Covers

- Auditing a spec before implementation to cut unnecessary complexity and reuse existing code.
- Auditing a branch during build to trim scope and remove duplication without splitting one issue into multiple PRs or flows.

## Actions

### 1. Pre-build scope review

1. Run a fresh, read-only review on the spec against the repository's base code.
2. Inspect the report for:
   - Requirements or options that do not trace back to the actual user goal.
   - Existing repository utilities or installed libraries that replace custom code.
   - Files or abstractions placed at the wrong architectural layer.
3. Apply clear simplifications to the spec before requesting approval; surface any cut that alters an agreed product requirement to the owner.

### 2. Mid-build trim review

4. When a branch feels overbuilt, run a fresh, read-only review comparing the spec and `git diff <base>..HEAD` against the repo.
5. Apply clear scope cuts and reuse improvements, then re-run lint/tests (`nosta time -- <cmd>`).
6. Keep the issue unified: **1 issue = 1 spec = 1 flow (with subflows if complex enough) = 1 PR**. Never split an issue into multiple PRs or flows based on line caps or test caps.

### 3. Reviewer checklist (when acting as the read-only reviewer)

7. Read the spec, branch diff (`git diff <base>`), touched files, surrounding repo utilities, and dependency manifests (`package.json` / `pyproject.toml` / `Cargo.toml` / `go.mod`).
8. Check for unnecessary options, duplicated helpers, native library capabilities, wrong-layer edits, and low-value tests.
9. Cite exact `file:line` or spec lines and explain what can be removed or reused. Edit no files.

## Tools

| Tool                  | Responsible for                                              |
| --------------------- | ------------------------------------------------------------ |
| `nosta run review`    | Running a fresh-context review flow against the branch diff  |
| `nosta time -- <cmd>` | Re-running timed tests and linters after applying scope cuts |

## References

Project installs place standards under `.nosta/standards/<name>.md`; global installs place them under `~/.nosta/standards/<name>.md`.

| Document                                 | Holds                                                       |
| ---------------------------------------- | ----------------------------------------------------------- |
| `.nosta/standards/code-review.md`        | Reuse audit, simplification priorities, and scope trimming  |
| `.nosta/standards/spec-and-design.md`    | Spec grounding and unified 1-issue/1-spec/1-flow/1-PR rules |
| `.nosta/standards/build-and-refactor.md` | Focused delivery and worktree hygiene                       |
