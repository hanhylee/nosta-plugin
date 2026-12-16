---

name: workspace-status
description: Find a Nosta Living Artifact, check a workflow’s progress or summarize pending inbox decisions when the user asks about their Nosta workspace.
---

# Check workspace status

Use only the reads needed to answer the request.

- For an artifact, use `artifacts_list` to locate it and `artifacts_get` for its link, status and revision.
- For a workflow, use `flows_list` to find its flow ID and `flows_get` to check progress and direct children.
- For decisions, use `inbox_list` with open status and `inbox_get` to read the relevant question.

When an ID is already known, skip the list. Follow the returned cursor with the same filters when more matches are needed. If names are ambiguous, ask which record the user means. When results are truncated, say what is missing and include the available Nosta link.

If sign-in expired, ask the user to reconnect Nosta in the host’s settings. If a record is unavailable, ask them to check the workspace and their access. A failed read says nothing about whether an item exists.

Report the relevant status and any pending decision. Leave drafts, workflows, permissions, schedules and decisions unchanged.
