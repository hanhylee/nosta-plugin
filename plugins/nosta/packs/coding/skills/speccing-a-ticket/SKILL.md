---

name: speccing-a-ticket
description: Design before code: ground in the codebase, draft the Spec in slot "spec" with end-state invariants and a nested File Tree, run objective Spec Review on medium/critical or cross-boundary specs (P1/P2 = 0), and confirm human approval before building.
---

# Speccing a ticket

## Covers

- Designing a feature, architecture change, or multi-part bug fix inside the single **Spec** tab (`slot: "spec"`) — skip full spec ceremony for small, single-surface `leaf` fixes where requirements and blast radius are already obvious.
- Grounding every design claim in actual repository code, callers, and measurements.
- Running a fresh, read-only, objective **Spec Review** (`review_spec`, `P1: 0 / P2: 0`) on `medium`/`critical` or cross-boundary specs before asking the human owner to approve (`approve_spec`).

## Actions

### 1. Ground in code and bind the Flow

0. Read the repo's `AGENTS.md` and any project-specific extension (`.nosta/skill-steps/speccing-a-ticket.md`) first.
1. Start or bind a Nosta Flow on turn 1 (`nosta flow start --json '<json>'` with flat tabs `overview`, `spec`, `diff`, `ship`, or bind on first `nosta artifact publish --json '<json>'` with `slot: "spec"`).
2. Read the ticket and inspect actual code paths, call sites, entry points, and existing utilities on `origin/staging`. Treat ticket file/symbol hints as leads to verify against current code.
3. For bug fixes, confirm the root cause with a reproduction before designing the fix (see `diagnosing-bugs` and `.nosta/standards/diagnosis.md`).
4. Search the repository and installed dependencies for existing mechanisms (`difit`, `ProofBundle` components, shared helpers) that already solve part of the problem.
5. Check every affected entry point (UI, API, CLI, workers, hooks) and any relevant telemetry or usage data when available.

### 2. Draft the Spec (`slot: "spec"`) and spike UI if frontend

6. Resolve open product, UX, or architectural trade-offs with balanced options and clear trade-offs. Prove technical unknowns with quick throwaway spikes rather than guessing.
7. For user-facing UI changes, build an interactive UI sandbox spike first and embed screenshots directly in the Spec before locking design or writing production code.
8. Write a concise, self-contained Spec using **specific nouns everywhere** (explicitly naming whether each identifier is a flow, state, slot, table, route, or command — never unexplained shorthand):
   - **Problem & Context** (observed behaviour and why it matters)
   - **End-State Invariants** (concrete, testable invariants — not vague "decisions")
   - **Design & Diagrams** (architecture, sequence, state machine, or data/API contracts)
   - **UI Spike** (embedded sandbox screenshots when frontend changes)
   - **File Tree & Migrations** (nested **File Tree** with `├──`/`└──`, `+`/`~`/`-`, plain `#` comments, `Data migrations:` — **never a File Plan table**)
   - **Callers & Reuse** (every affected caller and existing repo/library code reused)
   - **Proof Plan** (behaviour tests plus existing `ProofBundle` components: `command-trace`, `visual-diff`, `schema-diff`, `latency-benchmark`)
   - **Subflows (optional, if complex)** (internal subflow breakdown within the single Flow — still landing as 1 issue = 1 spec = 1 flow = 1 PR)
9. Eliminate unresolved TBDs affecting contracts, schema, or UX before requesting approval.
10. Whenever an agreed decision changes, update the Spec source and re-publish `slot: "spec"` immediately.

### 3. Run objective Spec Review (`review_spec`) when warranted and request approval (`approve_spec`)

11. For `medium`/`critical` or cross-boundary specs (schema, auth, API contracts, multi-file refactors, or UI architecture), run a **fresh, read-only, objective Spec Review** (`nosta run spec`'s `review_spec` step or an independent read-only reviewer session with zero author-chat bias). For small, single-surface `leaf` changes, skip the separate reviewer pass and rely on the final unified Ship Review. When `review_spec` runs, it grades the Spec directly against `origin/staging` (`P1: 0 / P2: 0`) — verifying real file paths, callers, specific nouns, end-state invariants, nested File Tree, UI spike screenshots, and Proof Plan reuse.
12. Fix every valid `P1` and in-scope `P2` finding (re-running Spec Review if blocking findings were fixed) until `P1: 0 / P2: 0`.
13. Publish the reviewed Spec to the Flow (`nosta artifact guide` → `nosta artifact publish --json '<json>'` with `slot: "spec"`, `style: "nosta-editorial"`, `guideRead: true`, plus `nosta flow sync --json '<json>'`).
14. Share the Flow link, a concise summary of the design and Spec Review outcome (when run), and ask for explicit approval (`Go`) before starting implementation.

## Tools

| Tool                                                                   | Responsible for                                                                      |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `nosta flow start --json '<json>'` / `nosta flow sync --json '<json>'` | Binding and syncing the 4-tab ticket Flow (`overview`, `spec`, `diff`, `ship`)       |
| `nosta artifact guide` / `nosta artifact publish --json '<json>'`      | Publishing the Nosta-styled `spec` artifact (`slot: "spec"`) with Mermaid validation |
| `nosta run spec`                                                       | Executing `write_spec` → objective `review_spec` → human `approve_spec`              |

## References

Project installs place standards under `.nosta/standards/<name>.md`; global installs place them under `~/.nosta/standards/<name>.md`.

| Document                                   | Holds                                                                         |
| ------------------------------------------ | ----------------------------------------------------------------------------- |
| `.nosta/standards/spec-and-design.md`      | Grounding, Spec structure, File Tree rule, risk-scoped objective Spec Review  |
| `.nosta/standards/writing-and-diagrams.md` | Specific nouns, File Tree convention, Mermaid diagrams, and artifact delivery |
| `.nosta/standards/testing.md`              | Behaviour-first test planning                                                 |
| `.nosta/standards/diagnosis.md`            | Root-cause reproduction before designing bug fixes                            |
| `.nosta/standards/e2e-architecture.md`     | Optional monorepo E2E architecture pattern                                    |
