---

name: reviewing-code-quality
description: Run one unified, fresh, read-only Ship Review covering production code quality, test behaviour rigor, and Ship proof freshness against blast radius.
---

# Unified Ship Review (Code, Tests, and Proof)

## Covers

- Running **one unified, fresh, read-only review** (`nosta run review`) on a branch diff against `origin/staging` — consolidating production code quality, test rigor, and Ship proof/blast-radius verification into a single pass.
- Catching logic bugs, security/auth flaws, structural regressions, duplicated utilities, mock-echoing or false-green tests, and unproved High/Medium blast-radius surfaces.
- Triaging findings cleanly and fixing defect classes across the whole diff until `P1: 0 / P2: 0`.

## Actions

### 1. Run deterministic checks and the single unified Ship Review

0. Read any project-specific extension (`.nosta/skill-steps/reviewing-code-quality.md`) first.
1. Run deterministic checks before invoking LLM review: run the repo's linters, typechecks, and test suite (`nosta time -- <cmd>`). Fix everything they flag first.
2. Run **one fresh, read-only unified Ship Review** (never self-grade in the build session), via `nosta run review` or a clean read-only reviewer session with zero author-chat bias.
3. Keep the base ref (`origin/staging`) consistent on follow-up passes so incremental fix commits are audited against prior `P1`/`P2` findings.

### 2. Triage and fix findings

4. Verify each finding against actual code and runtime behaviour before changing code (check whether hypothetical edge cases can occur).
5. Fix every valid in-scope **P1** and **P2** finding cleanly at its owning module — and search the rest of the branch diff for sibling occurrences of the same defect class.
6. Defer unrelated pre-existing issues to follow-up tickets rather than ballooning PR scope.
7. Only decline a blocking finding with a clear technical reason and explicit owner confirmation.
8. Re-run deterministic gates, refresh any affected `ProofBundle` captures at the new `HEAD`, and run a follow-up review pass when Pass 1 found blocking `P1`/`P2` issues (keep review passes bounded).

### 3. Unified reviewer checklist (when acting as the read-only reviewer)

9. Read the repo's `AGENTS.md` and `CODING_STANDARDS.md` alongside the full branch diff (`git diff origin/staging...HEAD`), surrounding callers (`git grep`), and the published `ProofBundle` / `ship` tab.
10. **Production code (`.nosta/standards/code-review.md`)**: audit correctness & edge cases, root-cause fixes, security/error hygiene (no raw internal errors exposed, no silently dropped errors), type/boundary clarity, reuse of existing repo utilities and installed libraries, concurrency/atomicity, and high-impact simplifications.
11. **Test behaviour & rigor (`.nosta/standards/testing.md`)**: audit added and changed tests (`git diff -U0 origin/staging -- <test-file>`). Flag mock-echoing tests, brittle internal assertions, fixture mirrors, and false-green traps (expected output computed from code under test, missing two prerequisites in a negative test, shared mutable state). Classify test fixes as `Keep`, `Fix`, `Merge`, `Replace`, or `Delete`.
12. **Blast radius & Ship proof freshness (`.nosta/standards/evidence.md`)**: trace every changed symbol, route, slot, schema, and config flag across callers (`git grep`). Confirm every High/Medium surface has fresh `ProofBundle` evidence (`command-trace`, `visual-diff`, `schema-diff`, `latency-benchmark`) that actually traversed the changed code at or equivalent to the current `HEAD`. Flag stale or missing proof as `P1`/`P2` with the minimal proof required to close it.
13. Quote the exact failing snippet (`file:line`), state severity (`P1`, `P2`, `P3`), explain the real-world failure, test flaw, or proof gap, and provide a concrete fix sketch. Edit no files.

## Tools

| Tool                             | Responsible for                                                              |
| -------------------------------- | ---------------------------------------------------------------------------- |
| `nosta run review`               | Running the single unified fresh-context Ship Review flow on the branch diff |
| `git diff origin/staging...HEAD` | Inspecting the exact branch diff, test changes, and incremental fix commits  |
| `git grep`                       | Auditing repo-wide callers and blast radius of changed symbols               |
| `nosta time -- <cmd>`            | Timing deterministic lint, typecheck, and test checks between review passes  |

## References

Project installs place standards under `.nosta/standards/<name>.md`; global installs place them under `~/.nosta/standards/<name>.md`.

| Document                                 | Holds                                                                 |
| ---------------------------------------- | --------------------------------------------------------------------- |
| `.nosta/standards/code-review.md`        | Unified Ship Review standards, reuse audit, naming, and severities    |
| `.nosta/standards/testing.md`            | Behaviour-first testing principles and false-green traps              |
| `.nosta/standards/evidence.md`           | Single Ship tab `ProofBundle` components and blast-radius proof rules |
| `.nosta/standards/build-and-refactor.md` | Code shape and incremental delivery guidelines                        |
