# BC Strata & Form B Document Review Starter (MIT)

Turn a BC **Form B Information Certificate**, **AGM/council minutes**, and **Depreciation Report** into a structured risk checklist Living Artifact (`dashboard.yaml`) with a mandatory **Inbox approval gate** before any buyer email goes out.

- **Works on Nosta Free (`$0/mo`, Bring Your Own AI, no credit card):** runs in your own Claude or ChatGPT session via `https://app.nosta.dev/mcp` and saves a private interactive checklist artifact in your workspace.
- **Upgrade only when you need client share links:** Pro (`$99/mo per team`) adds public read-only share links for buyers and multi-agent team workspaces.

## 60-Second Prompt (Claude or ChatGPT — Zero Terminal)

After connecting `https://app.nosta.dev/mcp` in Claude or ChatGPT, attach your strata PDFs (or paste notes) **along with [`dashboard.yaml`](./dashboard.yaml) as the layout template**, and paste:

```text
Using my connected Nosta workspace:
1. Extract key strata risks from the attached Form B, minutes, and Depreciation Report: CRF balance, water/envelope deductibles, pending special levies, bylaw restrictions (pets/rentals/age), and any missing months of minutes.
2. Create an interactive dashboard Living Artifact ("nosta.dashboard/v1") modeled on the attached dashboard.yaml template (risk summary KPIs, findings table, and verification checklist).
3. Stop for my approval in Nosta Inbox before drafting or sending any buyer-facing email. Flag every missing document explicitly instead of guessing.
```

## Files in This Starter

- [`dashboard.yaml`](./dashboard.yaml) — Validated `nosta.dashboard/v1` sample artifact using fictional sample data (`Strata Plan BCS0000`, CAD figures) ready to attach in Claude/ChatGPT or lint locally.
- [`review_strata_pack.yaml`](./review_strata_pack.yaml) — Validated 3-step local agent workflow (`extract_risks` → `approve_checklist` Inbox wait gate → `draft_buyer_summary`). Uses `kind: agent` steps for a configured local coding harness (`npx -y @nostadev/mcp init`).

## Related Guides

- [AI workflow for BC strata documents, Form B packages, and depreciation reports](https://nosta.dev/answers/ai-workflow-for-bc-strata-form-b-depreciation-reports)
- [Eli Report vs. Nosta for BC strata packages](https://nosta.dev/compare/elireport-vs-nosta)
