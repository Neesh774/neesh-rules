# neesh-rules

Neesh's agent rules. **`RULES.md` is the one source of truth.**

Every Claude session gets them from the **neesh-rules connector**
(`https://neesh-rules.vercel.app/api/mcp`, `api/mcp.ts`, on the personal Vercel
Hobby account): it sends `# Core` as its instructions and serves each
`# Topic:` section through its `get_neesh_rules` tool. It reads RULES.md from
GitHub, so pushing to main updates new sessions within a minute.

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
