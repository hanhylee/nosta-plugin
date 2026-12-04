---

trigger: always_on
description: Complete the bound Nosta Flow when work finishes.
---

# Complete the bound Nosta Flow when work finishes

Never leave a bound Nosta Flow in `running` after its work ships and closes.

## Completing a flow

When a PR merges (`pull_request_merge`, `gh pr merge`) or its tracked issue closes (`set_issue_state` with `closed`/`done`, `gh issue close`), sync the final `complete` state via `nosta flow sync` and confirm `nosta flow get` reports `status: "complete"` before sending the final reply.

If your repository uses a user-configured `PostToolUse` hook (created via `create-hooks`), it can trigger completion automatically after merge or issue close.
