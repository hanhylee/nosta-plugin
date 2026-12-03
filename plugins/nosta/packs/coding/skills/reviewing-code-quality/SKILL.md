---

name: reviewing-code-quality
description: Run a fresh, read-only code review of a branch diff for bugs, security issues, design quality, reuse of existing code, and simplifications.
---

# Reviewing code quality

## Covers

- Running an independent, read-only code audit on a branch diff before push or merge.
- Catching logic bugs, security/auth flaws, structural regressions, duplicated utilities, and missed simplifications.
- Triaging findings cleanly, fixing defect classes across the whole diff, and codifying recurring issues into lint rules or tests.

## Actions

### 1. Run deterministic checks and independent review

0. Read any project-specific extension (`.nosta/skill-steps/reviewing-code-quality.md`) first.
1. Run deterministic checks before invoking LLM review: run the repo's linters and typechecks (`nosta time -- <lint-cmd>`). Fix everything they flag first.
2. Run a fresh, read-only code review (never self-grade in the build session), for example via `nosta run review` or a clean read-only reviewer session (optionally alongside `reviewing-new-tests`).
3. Keep the base ref consistent on follow-up passes so incremental fix commits are audited against prior `P1`/`P2` findings.

### 2. Triage and fix findings

4. Verify each finding against actual code and runtime behaviour before changing code (check whether hypothetical edge cases can occur).
5. Fix every valid in-scope **P1** and **P2** finding cleanly at its owning module — and search the rest of the branch diff for sibling occurrences of the same defect class.
6. Defer unrelated pre-existing issues to follow-up tickets rather than ballooning PR scope.
7. Only decline a blocking finding with a clear technical reason and explicit owner confirmation.
8. Codify recurring defect classes into durable lint rules or regression tests inside the repository.
9. Re-run deterministic gates and a follow-up review pass when Pass 1 found blocking `P1`/`P2` issues (keep review passes bounded).

### 3. Reviewer checklist (when acting as the read-only reviewer)

10. Read the repo's `AGENTS.md` and `CODING_STANDARDS.md` alongside the diff and surrounding callers.
11. Audit against `.nosta/standards/code-review.md`: correctness & edge cases, root-cause fixes, security/error hygiene, type/boundary clarity, reuse of existing repo utilities and installed libraries, concurrency/atomicity, and high-impact simplifications.
12. Check for raw internal errors exposed to users or caught errors silently dropped without logging/re-raising.
13. Quote the exact failing snippet (`file:line`), state severity (`P1`, `P2`, `P3`), explain the real-world failure or simplification, and provide a concrete fix sketch. Edit no files.

## Tools

| Tool                       | Responsible for                                                 |
| -------------------------- | --------------------------------------------------------------- |
| `nosta run review`         | Running a fresh-context code review flow on the branch diff     |
| `git diff <base>..HEAD`    | Inspecting the exact branch diff and incremental fix commits    |
| `nosta time -- <lint-cmd>` | Timing deterministic lint and test checks between review passes |

## References

Project installs place standards under `.nosta/standards/<name>.md`; global installs place them under `~/.nosta/standards/<name>.md`.

| Document                                 | Holds                                                                 |
| ---------------------------------------- | --------------------------------------------------------------------- |
| `.nosta/standards/code-review.md`        | Code-review standards, reuse audit, naming guidelines, and severities |
| `.nosta/standards/testing.md`            | Behaviour-first testing principles                                    |
| `.nosta/standards/build-and-refactor.md` | Code shape and incremental delivery guidelines                        |
