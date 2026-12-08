# Code Review, Unified Ship Review, and Design Quality Standard

Reference guide for the two independent read-only review gates in a Flow — **objective Spec Review** (`review_spec`) before build and the **single unified Ship Review** (`nosta run review`) after build — plus practical design, reuse, and finding-triage standards.

---

## 1. Single Unified Ship Review (`nosta run review`)

Post-build review is **one unified, fresh, read-only pass** covering production code, tests, and Ship proof together. Do not split it into separate code-quality, test-audit, and merge-evidence passes.

| Area                               | What to check                                                                                                                             |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| **Correctness & edge cases**       | Logic bugs, error handling, null/boundary cases, race conditions, partial writes, and broken invariants                                   |
| **Root-cause fixes**               | Bug fixes address the underlying cause at the owning layer rather than masking symptoms downstream with brittle workarounds               |
| **Simplicity & structure**         | Look for simplifications that remove unnecessary branches, layers, thin pass-through wrappers, or duplicated conditionals                 |
| **Module & file size**             | Keep files and functions cohesive; decompose overgrown files or deeply nested blocks into well-named modules/helpers per repo lint limits |
| **Type safety & clear boundaries** | Avoid loose `any`/`unknown` casts, leaky abstractions, or silent fallbacks that hide contract mismatches                                  |
| **Reuse of existing code**         | Prefer existing repository utilities and installed library features over hand-rolled duplicates                                           |
| **Concurrency & atomicity**        | Avoid needless sequential awaits for independent I/O, non-atomic multi-step state mutations, or event-loop blocking                       |
| **Security & privacy**             | Check auth/permission boundaries, tenant isolation, input validation, secret exposure, and safe user-facing error messages                |
| **Test behaviour & rigor**         | Verify added/changed tests prove real behaviour at real boundaries — flag mock-echoing tests, fixture mirrors, and false-green traps      |
| **Ship proof & blast radius**      | Verify every High/Medium blast-radius surface (`git grep` callers) has fresh `ProofBundle` proof matching the current `HEAD`              |

### Review Quality Principles

- **Cite concrete evidence**: Quote the exact failing snippet with `file:line`, explain the impact, and suggest a concrete fix or before/after sketch.
- **Prioritize high-conviction findings**: Report structural bugs, security/data risks, false-green tests, missing blast-radius proof, and meaningful simplifications first; avoid noisy cosmetic nitpicks.
- **Respect deterministic checks**: Run the repo's linters, formatters, and typecheckers before invoking LLM review. Do not burn review passes on issues already caught by deterministic tools.
- **Check sibling occurrences**: When fixing a defect class, inspect the rest of the branch diff for other instances of the same mistake.
- **Respect repo standards**: Follow the repository's `AGENTS.md`, `CODING_STANDARDS.md`, and configured repo linters/hooks (including comment, docstring, and formatting conventions).

---

## 2. Design, Reuse, and Naming Guidelines

### Clean Control Flow & Structure

- Prefer straightforward conditionals and shallow nesting; extract complex multi-part conditions into clearly named predicate functions when it improves readability.
- Remove dead or unreachable branches rather than guarding impossible states.
- Keep diagnostics and failure causes in structured logs or traces rather than smuggling error metadata into normal return shapes.
- Avoid introducing single-use wrapper layers that add indirection without clarifying invariants or boundaries.

### Reuse & Duplication Audit

Before introducing a new helper, hook, component, or constant:

1. Search shared utilities and packages (`rg` / `git grep`) for an existing implementation and reuse it directly.
2. Check whether an installed library already provides the capability natively (validation, date math, retries, query caching, schema parsing).
3. When the diff duplicates logic already copied in nearby code within the same feature, extract a shared utility with a clear, domain-appropriate name.

### Clear Naming

- Use concrete domain nouns that communicate purpose to a newcomer without reading the implementation.
- Avoid vague placeholder names (`data`, `result`, `item`, `info`, `tmp`, `helper`, `util`, `wrapper`) when a specific domain term exists.
- Keep naming consistent across code, tests, docs, and UI (one term per concept; match vendor/product terminology).
- Include units in numeric constants where helpful (`REQUEST_TIMEOUT_MS`, `MAX_RETRY_ATTEMPTS`).

---

## 3. Finding Classification & Review Workflow

### Finding Severities & Scope (Used by Both Spec Review & Ship Review)

| Severity | Meaning                                                                                                                | Action                                                    |
| -------- | ---------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| **P1**   | Correctness bug, security/auth/data-loss risk, broken invariant, missing proof on a critical path, or false-green test | Must fix before proceeding (`approve_spec` or `ship`)     |
| **P2**   | Significant design regression, missing edge-case handling, duplication, brittle test, or maintainability gap           | Fix in scope (or explicitly decline with recorded reason) |
| **P3**   | Minor polish, optional cleanup, or non-blocking suggestion                                                             | Advisory; fix if cheap or defer                           |

- **In-scope vs. pre-existing**: Fix defects introduced by the branch (and pre-existing faults directly on the bug's path). File unrelated pre-existing issues separately rather than ballooning the PR.
- **Verify hypotheticals**: Before adding defensive code for a hypothetical edge case, check whether it can actually occur in the codebase or runtime.

### Fresh Independent Review

- Run both **Spec Review** (`review_spec`) and **Unified Ship Review** (`nosta run review`) in a clean, read-only session with zero author-chat bias — never self-grade in the authoring/build context.
- Keep the base ref (`origin/staging`) consistent across rounds so follow-up passes inspect incremental fix commits and verify prior `P1`/`P2` findings are resolved.
- Keep review rounds bounded (typically 2-3 passes) and let recurring patterns surface in Insights rather than auto-mutating lint rules at the end of a flow.
- Declining a blocking finding requires explicit owner confirmation and a concrete technical rationale.

---

## 4. Optional Scope-Trimming Reviews

When a spec or branch feels overbuilt, run an independent scope-trimming review in a clean, read-only session to look for cuts — never to split one issue into multiple PRs or flows:

- **Premise & scope**: Does every proposed component, option, and file serve a real requirement of the issue?
- **Existing repo & library code**: Can existing modules or installed dependencies replace custom code?
- **Layer & blast radius**: Is each change placed at the owning architectural layer without leaking across boundaries?
- **Keep unified**: One issue = one spec = one flow = one PR. Trim unnecessary complexity rather than splitting by line cap or test cap.
