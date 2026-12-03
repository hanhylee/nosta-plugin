---

name: speccing-a-ticket
description: Design before code: ground in the codebase, align on problem and trade-offs, write a clear spec, run spec review, and confirm approval before building.
---

# Speccing a ticket

## Covers

- Designing a non-trivial feature, architecture change, or multi-part bug fix before writing production code.
- Grounding every design claim in actual repository code, callers, and measurements.
- Aligning with the owner on scope, trade-offs, and optional UI prototypes before locking a spec.
- Running an independent spec review and confirming approval before implementation.

## Actions

### 1. Ground in code and bind the Flow

0. Read the repo's `AGENTS.md` and any project-specific extension (`.nosta/skill-steps/speccing-a-ticket.md`) first.
1. Start or bind a Nosta Flow early (`nosta flow start --json '<json>'`, or bind on first `nosta artifact publish --json '<json>'` with `slot: "alignment"`).
2. Read the ticket and inspect actual code paths, call sites, entry points, and existing utilities. Treat ticket file/symbol hints as leads to verify against current code.
3. For bug fixes, confirm the root cause with a reproduction before designing the fix (see `diagnosing-bugs` and `.nosta/standards/diagnosis.md`).
4. Search the repository and installed dependencies for existing mechanisms that already solve part of the problem.
5. Check every affected entry point (UI, API, CLI, workers, hooks) and any relevant telemetry or usage data when available.

### 2. Align on problem, scope, and open decisions

6. Draft a concise alignment document covering the problem (with observed evidence), current vs. proposed behaviour (using diagrams where helpful), existing code reused, and open questions requiring human judgment.
7. Publish the alignment page to the Flow (`nosta artifact guide` → `nosta artifact publish --json '<json>'` with `slot: "alignment"`, `style: "nosta-editorial"`, `guideRead: true`, plus `nosta flow sync --json '<json>'`).
8. Resolve open product, UX, or architectural trade-offs with balanced options and clear trade-offs. Prove technical unknowns with quick throwaway spikes rather than guessing.
9. For major user-facing UI changes, consider building a quick interactive prototype or preview so layout, states, and edge interactions are agreed before production code.
10. Whenever an agreed decision changes, update the alignment/spec source and re-sync the affected Flow tabs immediately.

### 3. Write and review the spec

11. Write a concise, self-contained spec covering:
    - **Problem** and **Goal / End State**
    - **Design / Diagrams** (architecture, sequence, state machine, or data/API contracts as relevant)
    - **Files & Migrations** (expected file changes plus any schema/data migrations and rollback notes)
    - **Callers & Reuse** (all affected callers and existing repo/library code reused)
    - **Verification Plan** (behaviour tests, E2E journeys, evals, or live checks covering happy and failure paths)
    - **Breakdown** (ordered incremental PRs/milestones if the work is large; isolate preparatory refactors when touching overgrown files)
12. Eliminate unresolved TBDs affecting contracts, schema, or UX before requesting approval.
13. For non-trivial specs, run a fresh read-only spec review against the repo's base code (and optionally a scope/cut review via `reviewing-a-graph-for-cuts` to check for overbuilding or cleaner slice boundaries). Address blocking findings until the spec is clean.
14. Publish the spec to the Flow (`nosta artifact publish --json '<json>'` with `slot: "spec"` and `nosta flow sync --json '<json>'`).
15. Share the Flow link, a concise summary of the design and review outcome, and ask for explicit approval (`Go`) before starting implementation.

## Tools

| Tool                                                                   | Responsible for                                                                  |
| ---------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `nosta flow start --json '<json>'` / `nosta flow sync --json '<json>'` | Binding and syncing the ticket Flow across alignment and spec stages             |
| `nosta artifact guide` / `nosta artifact publish --json '<json>'`      | Publishing Nosta-styled `alignment` and `spec` artifacts with Mermaid validation |
| `nosta run spec` / `nosta run review`                                  | Executing bundled spec and fresh-context review workflows                        |

## References

Project installs place standards under `.nosta/standards/<name>.md`; global installs place them under `~/.nosta/standards/<name>.md`.

| Document                                   | Holds                                                                         |
| ------------------------------------------ | ----------------------------------------------------------------------------- |
| `.nosta/standards/spec-and-design.md`      | Grounding, alignment, spec structure, review checklist, and query tool design |
| `.nosta/standards/writing-and-diagrams.md` | Clear technical writing, Mermaid diagrams, and tabbed artifact delivery       |
| `.nosta/standards/testing.md`              | Behaviour-first test planning                                                 |
| `.nosta/standards/diagnosis.md`            | Root-cause reproduction before designing bug fixes                            |
| `.nosta/standards/e2e-architecture.md`     | Optional monorepo E2E architecture pattern                                    |
