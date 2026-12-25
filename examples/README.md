# Free BYO-AI Starter Templates (MIT)

Copy-pasteable, MIT-licensed starter prompts, interactive Living Artifact schemas (`dashboard.yaml`, `nosta.dashboard/v1`), and local agent workflows (`*.yaml`) built for **Nosta Free (`$0/mo`, Bring Your Own AI, no credit card)**.

| Starter                                                                   | Conversational Prompt + Artifact (`dashboard.yaml`)         | Local Agent Workflow (`flow.yaml`)                                                  | Best for                                                                                                               |
| :------------------------------------------------------------------------ | :---------------------------------------------------------- | :---------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------- |
| [BC Strata & Form B Review](./strata-form-b-review/README.md)             | [`dashboard.yaml`](./strata-form-b-review/dashboard.yaml)   | [`review_strata_pack.yaml`](./strata-form-b-review/review_strata_pack.yaml)         | Real estate teams reviewing Form B, AGM minutes, and Depreciation Reports with Inbox sign-off before emailing a buyer. |
| [Interactive Buyer & Listing Dossier](./listing-dossier-portal/README.md) | [`dashboard.yaml`](./listing-dossier-portal/dashboard.yaml) | [`prepare_buyer_dossier.yaml`](./listing-dossier-portal/prepare_buyer_dossier.yaml) | Agents replacing static PDF buyer packets with an interactive property comparison & showing checklist.                 |
| [Weekly Team Operations Brief](./weekly-ops-brief/README.md)              | [`dashboard.yaml`](./weekly-ops-brief/dashboard.yaml)       | [`compile_weekly_brief.yaml`](./weekly-ops-brief/compile_weekly_brief.yaml)         | Any small team turning messy weekly updates into a structured brief with human Inbox approval.                         |

## Two Ways to Run These Starters

### 1. Claude (Desktop or web) or ChatGPT (web) — Zero Terminal (Remote MCP)

Use the **60-second prompt** and **`dashboard.yaml` template** directly over Nosta's Remote MCP server (`https://app.nosta.dev/mcp`):

1. Connect **Nosta** (`https://app.nosta.dev/mcp`) via browser sign-in in **Claude** (Desktop or web) or **ChatGPT** (web) — see [For Teams & Domain Experts](https://docs.nosta.dev/getting-started/for-teams/).
2. Open any starter folder above, copy the prompt from its `README.md`, and attach or paste both your own documents/notes **and** that starter's `dashboard.yaml` as the layout template.
3. Review the created Living Artifact in your **Nosta Inbox** and approve before sending any client-facing follow-up.

### 2. Local Coding Agent Harness — Executable YAML Workflows (`kind: agent`)

The `*.yaml` workflow definitions use `kind: agent` steps, which execute in a configured local coding agent harness (**Claude Code**, **Codex**, **Cursor**, **Antigravity**, or **OpenCode**) after running `npx -y @nostadev/mcp init`:

```bash
# Copy a starter workflow into your project's .nosta/flows/ folder
mkdir -p .nosta/flows
cp examples/strata-form-b-review/review_strata_pack.yaml .nosta/flows/

# Validate the workflow locally
npx -y @nostadev/mcp flow validate --json '{"path":".nosta/flows/review_strata_pack.yaml"}'

# Lint the Living Artifact YAML locally
npx -y @nostadev/mcp artifact lint --file examples/strata-form-b-review/dashboard.yaml
```

## Free vs. Pro Boundary

- **Free (`$0/mo`, Bring Your Own AI, no credit card):** 1 personal workspace, Remote MCP connector, up to 5 private Living Artifacts (50 MiB), and 10 local Flow runs/day with Inbox approval gates.
- **Pro (`$99/mo per team`, no per-seat fees):** Adds public read-only client share links, unlimited team members, isolated cloud sandboxes, and Managed D1 storage.

These starter templates in `examples/` are licensed separately under the [MIT License](./LICENSE).
