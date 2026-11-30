# neesh-rules

Neesh's agent rules. **`RULES.md` is the one source of truth.**

Every Claude Code session loads them with a **SessionStart hook** that downloads
RULES.md from GitHub when the session starts, so a push reaches new sessions
right away, whatever repo they're in:

- local: the hook is in `~/.claude/settings.json`
- cloud: paste `cloud-setup.sh` into the cloud environment's setup script (use an
  environment that's only yours: its setup script runs for everyone using it)

The **neesh-rules connector** (`https://neesh-rules.vercel.app/api/mcp`,
`api/mcp.ts`, personal Vercel Hobby) is an alternative if custom connectors are
allowed: it sends `# Core` as instructions and `# Topic:` sections via
`get_neesh_rules`. Don't use both, or sessions get the rules twice.

```bash
./build.sh      # after editing RULES.md, then commit and push
```

`build.sh` writes every copy and stamps a version (date + hash of RULES.md):

- `hooks/rules.ts`: what this plugin adds to every local Claude Code session,
  as a context block on the first message (`prompt.context`). The
  system-prompt route (`prompt.section`) doesn't work: Claude Code's built-in
  `cc-plugin-sec-default` runs first and skips other plugins' hooks there.
- the marked `neesh-rules` section of `~/.codex/AGENTS.md`, for Codex.
- the installed plugin in `~/.claude/plugins/cache`, so local sessions update
  without reinstalling.
- `PREFERENCES.md` (also copied to the clipboard): paste it into claude.ai >
  Settings > Profile > personal preferences. Cloud sessions run in fresh
  containers without this Mac's plugins, so they read the rules from there.

Every copy carries the version, so asking an agent where a rule came from tells
you which copy it read and whether it's current.

Install: `/plugin install neesh-rules --marketplace Neesh774/neesh-rules`
