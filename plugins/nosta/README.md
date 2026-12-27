# Nosta Plugin

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-hanhylee-nosta-plugin-a06f8e3c/badge.svg)](https://www.tensorblock.co/mcp/servers/github-hanhylee-nosta-plugin-a06f8e3c)

Nosta Remote MCP for Claude (Desktop/web), ChatGPT (web), Codex, Gemini CLI, Claude Code, Cursor, Antigravity, OpenCode, and Muse. Claude Code and Muse also include workflow skills.

Repeatable AI workflows (Flows), Direct-Mint Agent Proxy Keys, human Inbox approval gates, and interactive Living Artifacts — zero terminal required for Claude or ChatGPT teams, and full CLI/plugin parity for engineering teams.

Start on **Free (`$0/mo`, Bring Your Own AI, no credit card)** — 1 personal workspace, Remote MCP connector, up to 5 private Living Artifacts (50 MiB), and 10 local Flow runs/day with Inbox approvals — or upgrade to **Pro (`$99/mo per team`)** for isolated cloud sandboxes, Managed D1, and live read-only client portals.

## Quick Start
- **Teams & domain experts (zero terminal):** Connect `https://app.nosta.dev/mcp` via OAuth in Claude (Desktop or web) or ChatGPT web — see [For Teams & Domain Experts](https://docs.nosta.dev/getting-started/for-teams/).
- **Coding agents (local or cloud):** Paste this prompt into your agent. It installs Nosta, signs in, and checks the connection. The same prompt lives at https://docs.nosta.dev/getting-started/quickstart/.

```text
Set up Nosta (https://nosta.dev) for this coding agent using OAuth. Use this same sign-in path for local and hosted sessions; do not ask me to create an API key.

1. Identify this client: Claude Code, Codex, Cursor, Windsurf, OpenCode, Antigravity, or Muse. Check whether a Nosta plugin or MCP connection already exists; reuse an existing https://app.nosta.dev/mcp developer connection instead of adding a duplicate. If only a hosted directory plugin (`https://app.nosta.dev/mcp/directory` or `/mcp/directory/read-only`) is installed, keep it only when scoped read/draft access is intended; otherwise configure the full https://app.nosta.dev/mcp developer connection below.

2. Install or update Nosta.
   - In a local session with shell access, run `npx -y @nostadev/mcp init`. This detects installed clients and configures Nosta skills, rules, and the OAuth MCP connection. If detection misses this client, specify its name, for example `npx -y @nostadev/mcp init claude` or `npx -y @nostadev/mcp init antigravity`.
   - For the Claude Code or Muse full developer native plugin, install from `hanhylee/nosta-plugin` (in Claude Code: `/plugin marketplace add hanhylee/nosta-plugin`, then `/plugin install nosta@nosta-plugin`), then authenticate its Nosta MCP server.
   - In a hosted session, configure a remote MCP connection in the host's account or environment settings using https://app.nosta.dev/mcp and OAuth. Claude Code on the web: add Nosta under connectors; from a supported Claude Code terminal, `claude mcp add --web nosta https://app.nosta.dev/mcp` adds that account connector. Install skills separately using the same initializer in a persistent setup script when needed. If this hosted client has no OAuth connector UI, explain the specific limitation; do not silently switch to API keys.
   - If network access is restricted, allow `nosta.dev`, `docs.nosta.dev`, `app.nosta.dev`, and `registry.npmjs.org`.

3. Sign in to Nosta and approve access in the browser.
   - Codex: run `codex mcp login nosta`.
   - OpenCode: run `opencode mcp auth nosta`.
   - Claude Code: open `/mcp`, select `nosta`, and choose Authenticate. For a web connector, finish sign-in in the account's connector settings.
   - Cursor, Windsurf, Antigravity, and Muse: select Nosta in the client's MCP settings and finish its OAuth authentication prompt. Antigravity CLI also exposes Authenticate under `/mcp`.
   Never request an API key, OAuth token, password, or authorization code in chat.

4. Verify the authenticated connection: call Nosta's `toolkits_list` for the full `https://app.nosta.dev/mcp` connection, or a scoped read tool such as `flows_list` or `artifacts_list` when intentionally using a `/mcp/directory` connection. If the connection is not loaded, reload MCP servers or start a new client session and retry. A `401` from an unauthenticated HTTP probe proves reachability only, not successful sign-in. Do not report setup complete until the authenticated tool call succeeds.

5. Reply with at most five bullets: client, files changed, OAuth sign-in result, authenticated tool result, and any exact remaining action. If blocked, say where rather than declaring success.
```

## Manual install
1. Run `npx -y @nostadev/mcp init` (optional `--project`, `--extension <name|path>`; install paid extensions with `nosta extensions install <name>`). Or install the native plugin from hanhylee/nosta-plugin.
2. Authenticate Nosta in your client's MCP settings. Codex: `codex mcp login nosta`. OpenCode: `opencode mcp auth nosta`. Claude Code: `/mcp` → Nosta → Authenticate.
3. Call `toolkits_list` to verify authenticated access. No API key is needed. Hosted sessions use the same OAuth connection through the host's connector settings.

For unattended automation only, explicitly choose `init --token-auth` and provision `NOSTA_PLUGIN_TOKEN` through your secret manager.

## Native installation
Choose one installation per client to avoid duplicate MCP connections.

- Codex: run `codex plugin marketplace add hanhylee/nosta-plugin`, then `codex plugin add nosta@nosta-plugin`.
- Gemini CLI: run `gemini extensions install https://github.com/hanhylee/nosta-plugin`.
- Claude Code: run `/plugin marketplace add hanhylee/nosta-plugin`, then `/plugin install nosta@nosta-plugin`.
- Muse: use the native plugin installer with `hanhylee/nosta-plugin`.

Restart the client, complete OAuth for Nosta in its MCP settings and call `toolkits_list` to check access.

## Directory connections

The developer installs above use https://app.nosta.dev/mcp with your workspace permissions. If your host lists Nosta in its directory, sign in with OAuth and check the workspace and access before approving.

- Standard (https://app.nosta.dev/mcp/directory) supports workspace and schedule summaries, artifact access checks, draft creation and edits to never-published drafts. Administrators can also create paused schedules, pause existing schedules and inspect secret names and audit records.
- Read-only (https://app.nosta.dev/mcp/directory/read-only) shows artifact details, workflow progress and inbox items. Use Nosta to publish, change permissions, manage secret values, run schedules and approve decisions.

Verify either connection by asking for an artifact link, a workflow’s current step or open inbox items. If access expires, reconnect in the host’s settings. For help, email [hello@nosta.dev](mailto:hello@nosta.dev) with your client name and a redacted error. Leave out tokens, keys and private content.

See [Install & Connect](https://docs.nosta.dev/getting-started/install/), [Troubleshooting](https://docs.nosta.dev/reference/faq/) and [Privacy](https://nosta.dev/privacy). Marketplace installation is independent of vendor directory approval.

## Free BYO-AI Starter Templates (MIT)
Copy-pasteable prompts, interactive Living Artifacts (`dashboard.yaml`), and local agent workflows (`*.yaml`) built for **Nosta Free (`$0/mo`, no credit card)** — see [`examples/README.md`](https://github.com/hanhylee/nosta-plugin/blob/main/examples/README.md) ([MIT License](https://github.com/hanhylee/nosta-plugin/blob/main/examples/LICENSE)):

- [BC Strata & Form B Document Review](https://github.com/hanhylee/nosta-plugin/blob/main/examples/strata-form-b-review/README.md) — Form B / AGM minutes / Depreciation Report checklist with Inbox sign-off
- [Interactive Buyer & Listing Dossier](https://github.com/hanhylee/nosta-plugin/blob/main/examples/listing-dossier-portal/README.md) — shortlist comparison & showing checklist Living Artifact
- [Weekly Team Operations Brief](https://github.com/hanhylee/nosta-plugin/blob/main/examples/weekly-ops-brief/README.md) — industry-neutral weekly ops brief with human Inbox approval

## Guides & Answers
- [Nosta for Real Estate](https://nosta.dev/real-estate), [Answers](https://nosta.dev/answers), [Compare](https://nosta.dev/compare), and [Nosta Blog](https://nosta.dev/blog)
- [AI workflow for BC strata documents, Form B packages, and depreciation reports](https://nosta.dev/answers/ai-workflow-for-bc-strata-form-b-depreciation-reports)
- [Turn Claude or ChatGPT into repeatable realtor workflows with human approval](https://nosta.dev/answers/repeatable-claude-chatgpt-workflows-for-realtors)
- [Which AI workflow tools actually fit a real estate team or brokerage in 2026?](https://nosta.dev/compare/real-estate-ai-tools)
- [I Think Software Engineers Are Going to Build Workshops for Domain Experts](https://nosta.dev/blog/software-engineers-will-build-workshops-for-domain-experts)

## Surfaces & Links
- **Remote MCP (`https://app.nosta.dev/mcp`)**: Streamable HTTP + OAuth · Official MCP Registry `io.github.hanhylee/nosta` · catalog toolkits, `wait_for_flow`, `validate_flow_yaml`.
- **Direct-Mint Agent Proxy Keys**: Scoped, short-lived API credentials without exposing raw upstream provider keys — see [Security & Data Handling](https://nosta.dev/security).
- **UI Registry**: Interactive Hand-Inked Studio primitives, design tokens, and Living Artifact widgets — see [ui.nosta.dev](https://ui.nosta.dev/).
- **Local CLI (`nosta`)**: `init`, `extensions`, `flow`, `artifact`, `proof`, `run`, `time`, `secret`, `lease`, `exec`, `doctor`, `sync`, `signal`.
- **Hooks**: zero native hooks; author explicitly via `create-hooks`.
- Console: https://app.nosta.dev · Docs: https://docs.nosta.dev · UI Registry: https://ui.nosta.dev/ · Real Estate: https://nosta.dev/real-estate · Answers: https://nosta.dev/answers · Compare: https://nosta.dev/compare · Blog: https://nosta.dev/blog · Site: https://nosta.dev
