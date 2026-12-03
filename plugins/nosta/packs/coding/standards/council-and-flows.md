# Flows, Risk-Tiered Shipping, and Escalation Standard

Reference guide for ticket flows (`nosta flow`), risk-tiered shipping (`nosta classify-risk`), multi-branch coordination, and clear recommendation hygiene.

---

## 1. Ticket Flows & Multi-Branch Coordination

A Nosta Flow tracks one ticket or feature end to end (`overview`, `alignment`, `spec`, `diff`, and `ship` subtabs `proof`, `rollout`, `code-health`, `verdict`).

- **Single-branch flow**: Bind the flow early (`nosta flow start` or `nosta artifact publish`), keep `alignment` and `spec` updated when decisions change, and sync cumulative `diff` + Ship subtabs before asking to ship.
- **Multi-branch / parent-child flows**: For large work split across multiple independent worktrees or repos, create a Parent Flow and link child Flows (`parentId`). Assign non-overlapping scopes across parallel workers, simulate pairwise merges with `git merge-tree --write-tree` to catch file clashes early, and assemble one consolidated release review before merging.
- **Pre-ship file check**: Before requesting ship approval, review every modified file in the diff and revert any unrelated or unnecessary edits.

---

## 2. Risk-Tiered Shipping (`nosta classify-risk`)

Repos using `.nosta/risk-zones.yaml` classify branch diffs into risk tiers via `nosta classify-risk --repo <dir> --base origin/<base> --gate ship`:

- **`leaf`**: Low-blast-radius changes (for example tests or isolated docs) eligible for streamlined verification per repo policy.
- **`medium`**: Moderate-risk code changes that require independent review and primary behavior proof (or a repo-configured review flow via `nosta run`) before shipping.
- **`critical` (`hitl`)**: High-blast-radius or sensitive changes (auth, billing, schema, large diffs, core config) that always require explicit human ship/merge approval.

---

## 3. Presenting Options & Recommendations Clearly

When escalating a design or engineering decision to a human owner:

1. **Do the homework first**: Check callers, blast radius, existing libraries/mechanisms, and constraints before proposing options.
2. **Avoid weak justifications**: Do not recommend an option solely because effort was already spent, because usage looks low without checking user impact, or because a bug pre-dated the branch on a surface the PR owns.
3. **Include the minimal / no-new-code option**: Whenever feasible, include keeping existing behaviour or reusing an existing mechanism (or explain briefly why it does not solve the problem).
4. **Keep comparisons balanced**: Describe each option's concrete changes, trade-offs, and risks evenly, then state your recommendation clearly with its rationale.
5. **Respect settled conventions**: Follow established codebase conventions without asking; escalate genuine product, UX, or architectural trade-offs.
