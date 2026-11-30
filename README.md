# neesh-rules

Neesh's personal always-on agent rules, in `RULES.md`.

They reach every local Claude Code session through `~/.claude/CLAUDE.md`, which
imports this file (`@/Users/neesh/neesh-rules/RULES.md`). Codex reads its own copy
in `~/.codex/AGENTS.md`.

The plugin's prompt hook is now empty: Claude Code's built-in
`cc-plugin-sec-default` handles `prompt.section` first and skips other plugins'
hooks, so rules injected there never reached the model.
