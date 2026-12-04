---

trigger: always_on
description: Classify and ship automated work through risk-zones tiers.
---

# Risk-gated shipping for automated issues

Use the repository's `.nosta/risk-zones.yaml` classification whenever handling an `auto`-labelled issue or automated shipping workflow.

## Queue states

Keep automated queues non-blocking so one parked human-in-the-loop item never stalls other work:

- **Queued (`auto`, no status label):** Eligible for pickup when concurrency slots are available.
- **In Progress:** Claimed by one worker in its own git worktree.
- **Needs Human:** Parked after `hitl` or `escalate`, releasing its concurrency slot immediately.
- **Closed:** Merged after passing `leaf` or the repository's configured review workflow (`flow:<name>`), with the completed worktree removed and the bound Flow marked `complete`.

## Risk tiers

Run `nosta classify-risk --repo <worktree> --base origin/<base> --gate ship` (where `<base>` is the repository's configured default branch) after all required checks and fresh code reviews pass:

- **`leaf` (`auto`):** Open the ready PR, verify `mergeability === "mergeable"` and `behindBy === 0`, squash-merge, sync `<base>`, remove the worktree, and complete the Flow.
- **`medium` (`flow:<name>`):** Run the review flow named by `.nosta/risk-zones.yaml` (`nosta run <flow> --repo <worktree> --value base=origin/<base> --value gate=ship`). Proceed only when the flow approves; fix findings and re-run on `iterate` (bounded rounds); park for human review on `escalate`.
- **`critical` (`hitl`):** Never auto-merge. Publish all Ship subtabs, park for explicit owner approval, and wait for human sign-off.
