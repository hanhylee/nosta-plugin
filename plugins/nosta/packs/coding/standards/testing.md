# Behaviour-First Testing & Test-Audit Standard

Reference guide for writing high-signal behaviour tests, avoiding brittle or green-on-broken-behaviour tests, and running independent test audits.

---

## 1. Test Behaviour, Not Implementation Details

A good test fails when real user- or caller-visible behaviour breaks, and stays green across clean internal refactors.

### Prefer Real Boundaries

1. **Full-stack local journeys** (first choice for user-facing workflows): Exercise real UI/HTTP/DB/auth locally with zero external network calls (loopback fakes for external services).
2. **Boundary / integration tests**: Call real HTTP routes, CLI commands, tool handlers, or storage queries when a full browser journey is unnecessary.
3. **Pure-logic unit tests**: Ideal for parsers, state machines, policy evaluators, pricing math, and algorithmic edge cases with multiple input classes.

### Common Low-Value Test Anti-Patterns

Flag or rewrite tests that prove structure rather than behaviour:

- **Mock-echoing tests**: Mocking an internal service/reader you own and asserting the mock returned what you configured it to return (fake external HTTP/provider boundaries instead, and run the real internal code).
- **Brittle internal assertions**: Asserting internal call counts, private method names, raw CSS class strings, or exact marketing/toast prose when a status code, error code, or semantic outcome is the real contract.
- **Fixture mirrors**: Copying a static config list or route allowlist verbatim into a test so every legitimate addition forces a mechanical test edit.
- **Over-testing framework primitives**: Writing tests that only verify a third-party schema library enforces its own built-in validation rules.

---

## 2. Clean Test Design & Reuse

- **Prove the exact fault**: For bug fixes, write the smallest test that fails on the base commit for the reported wrong behaviour and passes after the fix.
- **One clear behaviour per test**: Keep tests focused and named for the behaviour they verify; use parametrized cases (`test.each` / `@pytest.mark.parametrize`) for multiple inputs exercising the same behaviour.
- **Shared builders and fixtures**: When multiple tests construct the same domain object or repeat setup boilerplate, extract a shared builder/factory with sensible defaults under the repo's fixtures directory so schema additions update one place.
- **Proportional test diffs**: Extend existing test files and fixtures rather than duplicating large setup scaffolds.

---

## 3. Catching Tests That Pass for the Wrong Reason

Watch for these common false-green traps:

| Anti-pattern                                         | Better practice                                                                               |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Expected value computed from the code under test     | Write independent, concrete expected outputs by hand                                          |
| Asserting HTTP status alone when two guards share it | Assert the specific error code, detail, or reason                                             |
| Negative test missing two prerequisites at once      | Omit only the single prerequisite the test claims to verify                                   |
| Multi-tenant test where other tenants also fail      | Seed the ambient/other tenant to succeed so reading the wrong tenant turns the test red       |
| Shared mutable context leaking across tests          | Reset global/sync user or workspace context in teardown fixtures                              |
| Suppressed exceptions inside test helpers            | Let unexpected errors fail loudly                                                             |
| Cold-import flakes on lazy modules                   | Use explicit condition waits and realistic timeouts rather than assuming warmed module caches |

---

## 4. Independent Test Audits

Run a fresh, read-only test audit alongside code review to inspect added and modified tests in a clean session:

- Focus on tests added or modified by the branch diff (`git diff -U0 <base> -- <file>`).
- Classify each finding clearly (`Keep`, `Fix`, `Merge`, `Replace`, or `Delete`) with the concrete behaviour risk or false-green flaw.
- Keep audit recommendations concise and actionable; note pre-existing issues outside the diff separately rather than expanding PR scope.
