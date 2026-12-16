---

name: reviewing-a-release
description: Staging-to-main Release PR review on Ship tab: difit diff, child proofs, SHAs, checks, rollback.
---

## Covers

- Audit `staging` pre-`approve_release` to `main`/deploy; aggregate child `ship`/legacy `proof` tabs.

## Actions

1. Confirm release tickets merged cleanly to `staging` (passed unified Ship Review + timed gates) and Release PR (`staging` → `main`) matches `origin/main` (`behindBy === 0`). Run release checks (`nosta time -- <release-check-cmd>`); record staging + main SHAs.
2. Audit every changed surface vs `evidence.md`:
   - **Proven**: fresh runtime `ProofBundle` capture, matrix, trace, or visual proof at `HEAD`.
   - **Testable Pre-Merge Gap**: close pre-approval.
   - **Post-Deploy Only**: list w/ exact post-deploy verification commands.
3. Review open escalations/deferred items (zero hidden blockers).
4. Sync cumulative `difit` diff, aggregated child proofs (`aggregateChildProofs: true`), timings (`nosta flow sync`); publish release `ship` (`slot: "ship"`, `style: "nosta-diagnostic"`, `guideRead: true`) via `nosta artifact guide` + publish (incl. rollback plan).
5. Pause at `approve_release` for explicit owner approval pre-`main` merge/deploy; if either SHA changes, refresh proof + review + fresh approval. Require checks passed + reviews resolved.

## Tools

| Tool                                                         | For                           |
| ------------------------------------------------------------ | ----------------------------- |
| `nosta flow sync --json '<json>'` / `nosta artifact publish` | `difit`, child proofs, `ship` |
| `nosta run review`                                           | Ship Review                   |
| `nosta time -- <cmd>`                                        | Release checks                |

## References

Proj `.nosta/standards/<name>.md`; global `~/.nosta/standards/<name>.md`.

| Doc                                  | Holds                               |
| ------------------------------------ | ----------------------------------- |
| `.nosta/standards/evidence.md`       | `ProofBundle`, blast-radius, rubric |
| `.nosta/standards/flows.md`          | `staging`, merges, `main`           |
| `.nosta/standards/pr-and-landing.md` | Preconditions, post-deploy          |
