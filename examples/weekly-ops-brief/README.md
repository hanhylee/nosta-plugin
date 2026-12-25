# Weekly Team Operations Brief Starter (MIT)

An industry-neutral starter for any small team: turn messy weekly updates, blockers, and metrics into a clean interactive **Weekly Operations Brief** Living Artifact (`dashboard.yaml`) with an **Inbox approval gate** before publishing or sending out the recap.

- **Works on Nosta Free (`$0/mo`, Bring Your Own AI, no credit card):** connect `https://app.nosta.dev/mcp` in Claude or ChatGPT and run on your own AI subscription.
- **Pro (`$99/mo per team`):** adds shared team workspaces, public read-only stakeholder links, and scheduled cloud runs.

## 60-Second Prompt (Claude or ChatGPT — Zero Terminal)

After connecting `https://app.nosta.dev/mcp` in Claude or ChatGPT, paste your team's raw weekly notes or bullet points **along with [`dashboard.yaml`](./dashboard.yaml) as the layout template**, and run:

```text
Using my connected Nosta workspace:
1. Synthesize these raw weekly notes into wins, active blockers, owners, and next-week priorities.
2. Create an interactive dashboard Living Artifact ("nosta.dashboard/v1") modeled on the attached dashboard.yaml template so leadership can scan KPIs, workstream status, and decisions in one page.
3. Pause in Nosta Inbox for my approval before drafting the stakeholder summary email.
```

## Files in This Starter

- [`dashboard.yaml`](./dashboard.yaml) — Validated `nosta.dashboard/v1` sample operations brief using fictional sample metrics ready to attach in Claude/ChatGPT or lint locally.
- [`compile_weekly_brief.yaml`](./compile_weekly_brief.yaml) — Validated 3-step local agent workflow (`compile_brief` → `approve_brief` Inbox wait gate → `draft_recap`). Uses `kind: agent` steps for a configured local coding harness (`npx -y @nostadev/mcp init`).
