# Spec and Design Standard

Reference guide for grounding changes in code, writing clear specs inside the single **Spec** tab (`slot: "spec"`), running risk-scoped objective Spec Review, and locking approval before implementation.

---

## 1. Grounding Before Design

Before proposing architecture or writing code for non-trivial changes:

- **Read actual code first**: Verify call sites, data flow, entry points, and installed library behaviour directly in the repository. Treat stale ticket references as leads to verify, not truth.
- **Check existing pathways**: Look for existing utilities, components, routes, and patterns in the codebase before proposing new abstractions.
- **Map full scope**: Identify every entry point (UI, API, CLI, background jobs, hooks), configuration/settings store, and caller affected by the change.
- **Ground claims in evidence**: Cite code paths, telemetry, or local reproduction runs. Resolve answerable technical questions through code reads or quick throwaway spikes rather than guessing.
- **Keep scope tight**: Separate unrelated improvements or independent subsystems into follow-up tickets so each design stays focused.

---

## 2. Writing a Clear Spec (`slot: "spec"`)

There is no separate `alignment` tab or gate. Problem alignment, open questions, UI spikes, end-state invariants, architecture, file tree, and proof plan all live inside the single **Spec** tab (`slot: "spec"`), which is the **only human approval gate** for the Flow.

Keep specs concise enough to review in a few minutes while leaving zero ambiguity on behaviour, interfaces, or verification.

### Required Sections

| Section                     | Contents                                                                                                                      |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| **Problem & Context**       | What is broken or missing today, with concrete counts, traces, or reproductions and why it matters                            |
| **End-State Invariants**    | Plain, testable invariants that must hold after the change (concrete observable outcomes, not vague "decisions")              |
| **Design & Diagrams**       | Concise Mermaid diagrams (`sequenceDiagram`, `flowchart`, `stateDiagram-v2`, `erDiagram`) and exact API/schema/type contracts |
| **UI Spike (if frontend)**  | Interactive UI sandbox spike screenshots captured and embedded directly in the Spec before writing production code            |
| **File Tree & Migrations**  | Nested **File Tree** (`├──`/`└──`, `+`/`~`/`-`, plain `#` comments, `Data migrations:`) — **never a flat File Plan table**    |
| **Callers & Reuse**         | Every affected caller across entry points and every existing module/component reused                                          |
| **Proof Plan**              | Concrete tests plus existing `ProofBundle` components (`command-trace`, `visual-diff`, `schema-diff`, `latency-benchmark`)    |
| **Open Questions (if any)** | Only genuine product, UX, or architectural trade-offs lacking a repo default — resolved before `approve_spec`                 |

### Spec Quality Checklist

1. **Specific nouns everywhere**: Always name what every identifier is on first use (for example: "`stale-active-flows` flow", "`in_progress` and `awaiting_verify` states", "`flows` table", "`/api/pages` route"). Never leave cryptic shorthand unexplained.
2. **End-state invariants, not vague decisions**: Express settled choices as verifiable invariants of the end state.
3. **Zero unresolved TBDs**: Decisions affecting contracts, schema, or UX are settled before coding.
4. **Always File Tree, never File Plan**: Show changed paths as a nested tree with `+` (add), `~` (edit), `-` (delete), plain `#` comments, and a `Data migrations:` line.
5. **Existing code checked**: Reuses existing utilities, patterns, `difit`, `ProofBundle` components, and library features instead of duplicating them.
6. **All callers accounted for**: Every route, CLI, worker, or consumer of changed symbols is identified.
7. **Right storage & layering**: Avoids unnecessary tables, duplicated state, or cross-layer leaks; keeps state machines explicit.
8. **One issue = one spec = one flow = one PR**: Keep the full issue (code, tests, and proof) in one spec, one Flow (with subflows if complex enough), and one PR — never split by line cap or test cap.
9. **Clean structure first**: When changes touch overgrown files or need structural cleanup, apply the behaviour-preserving cleanup in earlier commits on the same branch before layering new features.
10. **Keep `spec` current**: Whenever an agreed decision changes, update the Spec source and re-publish `slot: "spec"` immediately.

---

## 3. Objective Spec Review (`review_spec`)

Before asking a human to approve a `medium`/`critical` or cross-boundary Spec (`approve_spec` — touching schema, auth, contracts, multi-file architecture, or user-facing UI), run a fresh, read-only, objective **Spec Review** (`review_spec` in `flows/spec.yaml`) at `P1: 0 / P2: 0` rigor. Small, single-surface `leaf` changes can skip `review_spec` and rely on the single unified Ship Review after implementation.

- **Zero author-chat bias**: Run in a clean read-only context that receives only the Spec artifact and the repository base code (`origin/staging`), never the author's scratchpad or persuasive framing.
- **Verify against real code**: Confirm every cited file path, symbol, caller, state transition, storage column, and reuse claim directly in the repository.
- **Check clarity & testability**: Flag unexplained shorthand (missing concrete nouns), non-testable invariants, flat File Plan tables instead of a nested File Tree, missing UI spike screenshots on frontend changes, or a Proof Plan that omits existing `ProofBundle` components.
- **Check scope & risk**: Flag overbuilding, duplication, boundary leaks, or missing edge/failure cases.
- **Gate on `P1: 0 / P2: 0`**: Fix every `P1` and in-scope `P2` finding and re-publish `slot: "spec"` before opening `approve_spec` for human sign-off.

---

## 4. Analytical & Query Tool Design (Optional Pattern)

When designing read/query tools for agents or analytics:

1. Start from real user questions rather than synthetic examples.
2. Decompose each question into **Fetch → Filter → Label → Split → Measure** and expose only the inputs that vary across questions.
3. Verify underlying tables, columns, and query latency directly against real data before locking the tool schema.
4. Keep read tools focused on returning accurate facts; avoid mixing mutations into read endpoints.
