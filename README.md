# Nosta Plugin

Official Nosta Remote MCP manifest, personal workspace setup, and workflow skills for Claude Code and Muse.

## Quick Start
Paste this prompt into your coding agent, local or cloud. It installs Nosta, signs in, and checks the connection. The same prompt lives at https://nosta.dev/quickstart.

```text
Set up Nosta (https://nosta.dev) for me in this session. Do step 1, then only step 2 (Local) or only step 3 (Cloud), never both, then steps 4 and 5.

1. Work out where you run.
   - Local: you can write to my home directory and I can open a browser on this machine.
   - Cloud: an ephemeral container (Claude Code on the web, Codex cloud, CI) where the home directory resets or no browser opens.

2. Local only: install.
   a. Run `npx -y @nostadev/mcp init --oauth`. It detects Claude Code, Codex, Cursor, Windsurf, OpenCode, and Antigravity, installs the Nosta skills and rules, and adds the Remote MCP server `nosta` (https://app.nosta.dev/mcp) for every harness except Antigravity. If it reports no harness, run it again with your harness name, for example `npx -y @nostadev/mcp init claude --oauth`.
   b. Antigravity only: ask me to open Manage MCP Servers, add a remote server named `nosta` with URL https://app.nosta.dev/mcp, and save.
   c. Sign in to `nosta`. Codex: run `codex mcp login nosta`. OpenCode: run `opencode mcp auth nosta`. Claude Code: ask me to run `/mcp`, pick `nosta`, and choose Authenticate. Cursor, Windsurf, Antigravity: ask me to finish the `nosta` sign-in prompt in the MCP settings.

3. Cloud only: install.
   a. Ask me to create a plugin token at https://app.nosta.dev (Settings → API keys) and save it as the environment variable `NOSTA_PLUGIN_TOKEN` in this cloud environment's settings. Never ask me to paste the token in chat, and never write it to a file in the repository.
   b. If the environment restricts network access, ask me to allow `nosta.dev`, `app.nosta.dev`, and `registry.npmjs.org`.
   c. Pick your harness name: `claude` for Claude Code on the web, `codex` for Codex cloud. Ask me to add `npx -y @nostadev/mcp init <harness> --token-auth` to the environment's setup script so new sessions start configured.
   d. Saved environment variables and setup scripts reach new sessions only, so do not run the installer or step 4 in this session. Go to step 5 and tell me to start a new session in this environment and send it: "Run step 4 of https://nosta.dev/quickstart.md".

4. Check the connection (Local, or a new Cloud session). Call the `nosta` MCP tool `toolkits_list`. If the tool is not loaded yet, run `curl -s -o /dev/null -w "%{http_code}" https://app.nosta.dev/mcp` (401 means the server is reachable), then tell me the one step that loads it: start a new session in Claude Code, or restart the other clients.

5. Reply with at most 5 bullets: where you ran, files you changed, auth mode, check result, and anything I still have to do.
```

## Manual install
1. Create a plugin token at [app.nosta.dev](https://app.nosta.dev) (**Settings → API keys**).
2. Save `NOSTA_BACKEND_URL="https://app.nosta.dev"` and `NOSTA_PLUGIN_TOKEN` in your cloud environment's settings, or in your shell profile (`~/.zshrc`, `~/.bashrc`) on a local machine. Never commit the token.
3. Run `npx -y @nostadev/mcp init` (`--project`, `--pack coding`). Or in Claude Code: `/plugin install nosta --marketplace hanhylee/nosta-plugin`.

## Surfaces & Links
- **Remote MCP (`https://app.nosta.dev/mcp`)**: catalog toolkits, `wait_for_flow`, `validate_flow_yaml`.
- **Local CLI (`nosta`)**: `init`, `flow`, `artifact`, `proof`, `run`, `time`, `secret`, `doctor`, `sync`, `classify-risk`, `signal`.
- **Hooks**: zero native hooks; author explicitly via `create-hooks`.
- Console: https://app.nosta.dev · Docs: https://docs.nosta.dev · Site: https://nosta.dev
