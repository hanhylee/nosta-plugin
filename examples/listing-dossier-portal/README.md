# Interactive Buyer & Listing Dossier Starter (MIT)

Replace static PDF listing packets with an interactive **Buyer & Listing Dossier** Living Artifact (`dashboard.yaml`) comparing shortlisted properties, monthly carrying costs, and showing notes — with an **Inbox approval gate** before sharing updates.

- **Works on Nosta Free (`$0/mo`, Bring Your Own AI, no credit card):** build and review private dossiers inside Claude or ChatGPT via `https://app.nosta.dev/mcp`.
- **Pro (`$99/mo per team`):** unlocks public read-only buyer share links so clients open one live URL on their phone instead of chasing PDF attachments.

## 60-Second Prompt (Claude or ChatGPT — Zero Terminal)

After connecting `https://app.nosta.dev/mcp` in Claude or ChatGPT, paste your shortlisted addresses or MLS notes **along with [`dashboard.yaml`](./dashboard.yaml) as the layout template**, and run:

```text
Using my connected Nosta workspace:
1. Compare these shortlisted properties side by side: ask price, strata/HOA fee, estimated monthly carrying cost, trade-offs, and open questions for the showing.
2. Create an interactive dashboard Living Artifact ("nosta.dashboard/v1") modeled on the attached dashboard.yaml template so I can review the shortlist and showing checklist in one view.
3. Pause for my sign-off in Nosta Inbox before drafting the buyer follow-up note.
```

## Files in This Starter

- [`dashboard.yaml`](./dashboard.yaml) — Validated `nosta.dashboard/v1` sample dossier using fictional sample properties (CAD figures) ready to attach in Claude/ChatGPT or lint locally.
- [`prepare_buyer_dossier.yaml`](./prepare_buyer_dossier.yaml) — Validated 3-step local agent workflow (`assemble_dossier` → `approve_dossier` Inbox wait gate → `draft_client_note`). Uses `kind: agent` steps for a configured local coding harness (`npx -y @nostadev/mcp init`).

## Related Guides

- [How to build interactive buyer dossiers instead of static PDFs](https://nosta.dev/answers/interactive-buyer-dossiers-instead-of-pdfs)
- [Which AI workflow tools actually fit a real estate team or brokerage in 2026?](https://nosta.dev/compare/real-estate-ai-tools)
