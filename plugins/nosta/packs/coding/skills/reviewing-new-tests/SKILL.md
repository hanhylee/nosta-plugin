---

name: reviewing-new-tests
description: Audit added or changed tests with a fresh reviewer to verify they prove real behaviour and avoid brittle mocks or false-green traps.
---

# Reviewing new tests

## Covers

- Running an independent, read-only test audit on tests added or modified by a branch diff.
- Verifying each new test fails on broken behaviour and exercises real boundaries rather than echoing mocks.
- Catching false-green traps, leaked shared state, and duplicated test setup.

## Actions

### 1. Run independent test review

0. Read any project-specific extension (`.nosta/skill-steps/reviewing-new-tests.md`) first.
1. Run a fresh, read-only test audit alongside code review (for example in a clean read-only reviewer session inspecting `git diff -U0 <base> -- <test-files>`).
2. Review every `Fix`, `Merge`, `Replace`, or `Delete` finding against the real behaviour contract.

### 2. Reviewer checklist (when acting as the read-only test auditor)

3. Scope the audit to tests added or modified by the diff (`git diff -U0 <base> -- <file>`), reading each touched test and any local helpers in full.
4. For each touched test, verify:
   - **Real behaviour**: What user-, API-, CLI-, or storage-visible failure turns this test red?
   - **Boundary placement**: Prefer local full-stack journeys or boundary tests for integration behaviour, and focused unit tests for pure logic.
   - **No mock-echoing**: Flag tests that mock an internal repo module you own and only assert the mock's configured return value (prefer running real internal code against fake external boundaries).
   - **No false-green traps**: Check for expected values computed from production code, missing error-code checks when multiple guards share an HTTP status, negative tests omitting two prerequisites at once, multi-tenant tests where other tenants also fail, or leaked global/sync context.
   - **Clean reuse**: Flag copy-pasted setup across tests that should use an existing fixture or shared builder, and separate tests for the same behaviour that belong in a parametrized `test.each` / `@pytest.mark.parametrize` table.
5. Assign a clear action (`Keep`, `Fix`, `Merge`, `Replace`, or `Delete`) with `file:line`, the specific flaw, and a concise rewrite sketch. Report pre-existing test issues outside the diff separately without asking to expand PR scope. Edit no files.

### 3. Apply fixes

6. Apply valid in-scope test improvements cleanly and re-run the test suite via `nosta time -- <test-cmd>`.

## Tools

| Tool                            | Responsible for                                      |
| ------------------------------- | ---------------------------------------------------- |
| `git diff -U0 <base> -- <file>` | Isolating exact added and modified test hunks        |
| `nosta time -- <test-cmd>`      | Re-running and timing test suites after improvements |

## References

Project installs place standards under `.nosta/standards/<name>.md`; global installs place them under `~/.nosta/standards/<name>.md`.

| Document                               | Holds                                                                   |
| -------------------------------------- | ----------------------------------------------------------------------- |
| `.nosta/standards/testing.md`          | Behaviour-first testing, low-value anti-patterns, and false-green traps |
| `.nosta/standards/e2e-architecture.md` | Isolated E2E testing patterns                                           |
| `.nosta/standards/code-review.md`      | Independent review workflow and finding triage                          |
