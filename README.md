# Nosta Plugin

Official Nosta Remote MCP manifest, personal workspace setup, and workflow skills for Claude Code and Muse.

## Quick Start Guide

### 1. Get a plugin token

Sign in at [app.nosta.dev](https://app.nosta.dev), open **Settings → API keys**, and create a plugin token (`NOSTA_PLUGIN_TOKEN`).

### 2. Set environment variables

Add these to `~/.zshrc` or `~/.bashrc` (the plugin stores no secrets or model keys):

```bash
export NOSTA_BACKEND_URL="https://app.nosta.dev"
export NOSTA_PLUGIN_TOKEN="<your-plugin-token>"
```

Leave `NOSTA_BACKEND_URL` unset if you are running a local `celld` backend (`http://127.0.0.1:18086`).

### 3. Install

**One-command personal workspace initializer (Claude Code, Antigravity, OpenCode, Codex, Cursor, Windsurf):**

```bash
npx -y @nostadev/mcp init              # auto-detect harnesses (--project, --pack coding)
```

**Claude Code native plugin (Remote MCP + skills; zero native hooks):**

```bash
/plugin install nosta --marketplace hanhylee/nosta-plugin
```

Or register the marketplace first:

```bash
claude plugin marketplace add hanhylee/nosta-plugin
claude plugin install nosta@nosta-plugin
```

### 4. Run your first flow

- **Validate & start locally**: run `nosta flow validate` and `nosta flow start` (or `nosta run <flow>`).
- **Inspect via Remote MCP**: call `flows_list` / `flows_get` / `flows_list_events`, or open [app.nosta.dev/flows](https://app.nosta.dev/flows).
- **User-authored hooks**: no hooks ship natively in the plugin; use the `create-hooks` skill to author native harness or git hooks with explicit approval.

## What's Included

- **Remote MCP (`https://app.nosta.dev/mcp`)**: toolkit catalog (`toolkits_*`, `flows_*`, `artifacts_*`, `labels_*`, `views_*`, `inbox_*`, `schedules_*`), `wait_for_flow`, and `validate_flow_yaml`.
- **Local CLI (`nosta`)**: `init`, `flow`, `artifact`, `proof`, `run`, `time`, `secret`, `doctor`, `sync`, `classify-risk`, and `signal`.
- **Core bundled skills**: `author-flow`, `use-flow`, `improve-flow`, `build-artifact`, `create-hooks`, `create-risk-zones` (plus opt-in `--pack coding` starter pack).
- **Hooks**: zero native hooks shipped; author repo-local or personal harness/git hooks explicitly via `create-hooks`.

## Environment

| Variable | Required | Description |
|---|---|---|
| `NOSTA_HOME` | Optional | Personal workspace root (defaults to `~/.nosta`). |
| `NOSTA_BACKEND_URL` | Hosted mode | Nosta URL (`https://app.nosta.dev`). Defaults to `http://127.0.0.1:18086`. |
| `NOSTA_PLUGIN_TOKEN` | Yes (hosted) | Bearer token from **Settings → API keys**. |

## Links

- Console: https://app.nosta.dev
- Docs: https://docs.nosta.dev
- Site: https://nosta.dev
