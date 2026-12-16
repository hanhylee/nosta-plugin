# Flows, Staging Merges, and Escalation

This guide covers ticket Flows, automatic staging merges, release approval and escalation.

---

## 1. Ticket Flows (1 Issue = 1 Spec = 1 Flow = 1 PR)

A Nosta Flow tracks one issue end to end across **four flat tabs**:

| Tab (`slot`)   | Purpose                                                                                                                                                                                                                                                       |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`overview`** | Status, objective, PR/branch links, and timeline                                                                                                                                                                                                              |
| **`spec`**     | Problem, end-state invariants, diagrams, UI spike screenshots (when frontend changes), nested File Tree, and Proof Plan — the **only human approval gate** (`write_spec` → objective `review_spec` → `approve_spec`)                                          |
| **`diff`**     | Cumulative code diff rendered via **`difit`** (`parseUnifiedDiffToDifit`)                                                                                                                                                                                     |
| **`ship`**     | Single verification record (`slot: "ship"`): existing `ProofBundle` components (`command-trace`, `visual-diff`, `schema-diff`, `latency-benchmark`, `spec-diagrams`), timed gates, unified review verdict, verified head and base, and rollout/rollback notes |

Steps and raw Artifacts live in the Flow's docked split-pane drawer, not as extra top-level tabs.

- **One issue, one flow, one PR**: Every ticket maps 1:1 to one spec, one Nosta Flow, and one PR. Do not split a ticket into multiple flows or multiple PRs based on line caps, test caps, or arbitrary diff-size limits.
- **Subflows for complexity**: When an issue is complex enough to benefit from structured decomposition, organize the work as subflows inside the single parent Flow (still landing as one unified PR for the issue).
- **Flow lifecycle**: Bind the flow early (`nosta flow start` or `nosta artifact publish` with `slot: "spec"`), run fresh read-only objective `review_spec` (`P1: 0 / P2: 0`) before human `approve_spec`, keep `spec` updated when decisions change, and sync cumulative `difit` `diff` + the single `ship` tab before shipping.
- **Pre-ship file check**: Before shipping, review every modified file in the diff and revert any unrelated or unnecessary edits.

---

## 2. Automatic staging merges

Every ticket branches off `origin/staging` and opens its PR against **`staging`**. `ship` is a verification record, not an unconditional human gate.

Only auto-merge authorized deliveries to `staging`. Honor explicit custom approvals and branch protection. Promotion to `main` and production deployment require explicit owner approval through `release_review`.

Verify the passing end-of-build review against the exact HEAD, base, approved Spec and current evidence. Ship and Land PR reuse that result without another reviewer. Verify the PR is open, ready, targets `staging`, matches the reviewed HEAD, is mergeable with `behindBy === 0`, has no unresolved reviews and has passed all required checks. Stop on failed, pending, unknown or stale results.

If HEAD or the base changes, refresh proof, rerun timed checks and independent review, and verify the new pair before merging. Squash-merge with the verified head SHA as a precondition. Confirm the merge commit landed on `staging` before completing the Flow or removing the worktree.

### Custom approvals

Replace `extends: gate` with explicit steps. Remove calls to the retired classifier and references to its outputs. Use `wait` for a decision, `signal` to deliver it and `choose` to continue only on approval. Validate before running. Existing custom files stay unchanged.

### Releasing `staging` → `main`

Code merged into `staging` is promoted to `main` and deployed only through an explicit human-approved **Release PR** (`workflows/release_review.yaml`), which aggregates child Flow `ship` tabs into one release `ship` tab and pauses at `approve_release`.

---

## 3. Presenting Options & Recommendations Clearly

When escalating a design or engineering decision to a human owner:

1. **Do the homework first**: Check callers, blast radius, existing libraries/mechanisms, and constraints before proposing options.
2. **Avoid weak justifications**: Do not recommend an option solely because effort was already spent, because usage looks low without checking user impact, or because a bug pre-dated the branch on a surface the PR owns.
3. **Include the minimal / no-new-code option**: Whenever feasible, include keeping existing behaviour or reusing an existing mechanism (or explain briefly why it does not solve the problem).
4. **Keep comparisons balanced**: Describe each option's concrete changes, trade-offs, and risks evenly, then state your recommendation clearly with its rationale.
5. **Respect settled conventions**: Follow established codebase conventions without asking; escalate genuine product, UX, or architectural trade-offs.
