# Spec, Alignment, and Design Standard

Reference guide for grounding changes in code, aligning on scope and trade-offs, writing clear specs, and reviewing designs before implementation.

---

## 1. Grounding Before Design

Before proposing architecture or writing code for non-trivial changes:

- **Read actual code first**: Verify call sites, data flow, entry points, and installed library behaviour directly in the repository. Treat stale ticket references as leads to verify, not truth.
- **Check existing pathways**: Look for existing utilities, components, routes, and patterns in the codebase before proposing new abstractions.
- **Map full scope**: Identify every entry point (UI, API, CLI, background jobs, hooks), configuration/settings store, and caller affected by the change.
- **Ground claims in evidence**: Cite code paths, telemetry, or local reproduction runs. Resolve answerable technical questions through code reads or quick throwaway spikes rather than guessing.
- **Keep scope tight**: Separate unrelated improvements or independent subsystems into follow-up tickets so each design stays focused.

---

## 2. Alignment Before Locking Specs

For complex features, refactors, or multi-part bug fixes, align on the problem and goals before drafting detailed implementation specs:

- **Problem & goal**: State what users experience today (with concrete counts, traces, or reproductions where available) and the target behaviour after the change.
- **How it works today vs. after**: Use concise diagrams (`sequenceDiagram` or `flowchart`) when call paths, ownership, or state transitions change.
- **Open questions**: List only genuine product, UX, scope, or trade-off decisions that lack an established default in the codebase. Explain the technical context and trade-offs clearly before asking.
- **Interactive UI spikes (recommended for major UI work)**: For new screens, complex forms, or layout overhauls, consider building a quick throwaway prototype or preview so layout, states, and edge interactions are agreed before writing production code.
- **Keep Flow tabs current**: When bound to a Nosta Flow, publish alignment docs (`slot: "alignment"`) and re-sync whenever agreed decisions change.

---

## 3. Writing a Clear Spec

Keep specs concise enough to review in a few minutes while leaving zero ambiguity on behaviour, interfaces, or verification.

### Recommended Sections

| Section                  | Contents                                                                                            |
| ------------------------ | --------------------------------------------------------------------------------------------------- |
| **Problem**              | What is broken or missing, with concrete evidence or user impact                                    |
| **Goal / End State**     | Plain-language description of what users/callers observe after the change                           |
| **Design / Diagrams**    | Key architecture, sequence, state, or data diagrams plus any API/schema/type contracts              |
| **Files & Migrations**   | Expected added/modified/removed files and any schema/data migrations (with rollback notes)          |
| **Callers & Reuse**      | Affected callers across entry points and existing code/libraries reused                             |
| **Verification Plan**    | Concrete tests, E2E journeys, evals, or live checks proving both happy paths and failure/edge cases |
| **Breakdown (if large)** | Ordered incremental PRs/milestones with dependencies when work spans multiple steps or repos        |

### Spec Quality Checklist

1. **Zero unresolved TBDs**: Decisions affecting contracts, schema, or UX are settled before coding.
2. **Existing code checked**: Reuses existing utilities, patterns, and library features instead of duplicating them.
3. **All callers accounted for**: Every route, CLI, worker, or consumer of changed symbols is identified.
4. **Right storage & layering**: Avoids unnecessary tables, duplicated state, or cross-layer leaks; keeps state machines explicit.
5. **Clear verification**: Names concrete behaviour tests and non-test proof matched to risk.
6. **Incremental slices**: Large work splits along independent, verifiable behaviours (each carrying its own tests), not into separate "code PR" and "tests PR".
7. **Preparatory refactors first**: When changes touch overgrown files or need structural cleanup, land the behaviour-preserving refactor before layering new features.

---

## 4. Reviewing Specs Before Build

For significant specs, run a fresh read-only review before implementation:

- Audit the spec against the repository's base code (verifying file paths, callers, existing utilities, and missing edge cases).
- For multi-part plans, audit scope for overbuilding, duplication, and clean slice boundaries before coding.
- Publish the reviewed spec to the Flow (`nosta artifact publish`, `slot: "spec"`) and confirm explicit approval before starting implementation.

---

## 5. Analytical & Query Tool Design (Optional Pattern)

When designing read/query tools for agents or analytics:

1. Start from real user questions rather than synthetic examples.
2. Decompose each question into **Fetch → Filter → Label → Split → Measure** and expose only the inputs that vary across questions.
3. Verify underlying tables, columns, and query latency directly against real data before locking the tool schema.
4. Keep read tools focused on returning accurate facts; avoid mixing mutations into read endpoints.
