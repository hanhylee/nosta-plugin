# Nosta Plugin

Nosta Remote MCP for Codex, Gemini CLI, Claude Code and Muse. Claude Code and Muse also include workflow skills.

## Quick Start
Paste this prompt into your coding agent, local or cloud. It installs Nosta, signs in, and checks the connection. The same prompt lives at https://docs.nosta.dev/getting-started/quickstart/.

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
1. Run `npx -y @nostadev/mcp init` (optional `--project`, `--pack coding`). Or install the native plugin from hanhylee/nosta-plugin.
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

## Guides & Answers
- [Engineering Answers](https://nosta.dev/answers) and [Nosta Blog](https://nosta.dev/blog)
- [How to run scheduled AI agents without exposing production credentials](https://nosta.dev/answers/run-scheduled-ai-agents-without-exposing-credentials)
- [How to prevent automated agent retries from causing duplicate side effects](https://nosta.dev/answers/prevent-automated-agent-retries-from-causing-duplicate-side-effects)
- [Durable YAML workflows for AI coding agents](https://nosta.dev/blog/durable-yaml-workflows-for-ai-coding-agents)
- [MCP security boundaries for AI coding agents](https://nosta.dev/blog/mcp-security-boundaries-for-ai-coding-agents)

## Surfaces & Links
- **Remote MCP (`https://app.nosta.dev/mcp`)**: catalog toolkits, `wait_for_flow`, `validate_flow_yaml`.
- **Local CLI (`nosta`)**: `init`, `flow`, `artifact`, `proof`, `run`, `time`, `secret`, `doctor`, `sync`, `signal`.
- **Hooks**: zero native hooks; author explicitly via `create-hooks`.
- Console: https://app.nosta.dev · Docs: https://docs.nosta.dev · Answers: https://nosta.dev/answers · Blog: https://nosta.dev/blog · Site: https://nosta.dev
