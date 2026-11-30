# neesh-rules

Neesh's agent rules. **`RULES.md` is the one source of truth.**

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
