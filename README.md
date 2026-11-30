# neesh-rules

Neesh's agent rules. **`RULES.md` is the one source of truth.**

```bash
./build.sh      # after editing RULES.md, then commit and push
```

`build.sh` writes every copy and stamps a version (date + hash of RULES.md):

- `hooks/rules.ts`: what this plugin adds to every Claude Code session, local
  and cloud, as a context block on the first message (`prompt.context`). The
  system-prompt route (`prompt.section`) doesn't work: Claude Code's built-in
  `cc-plugin-sec-default` runs first and skips other plugins' hooks there.
- the marked `neesh-rules` section of `~/.codex/AGENTS.md`, for Codex.
- the installed plugin in `~/.claude/plugins/cache`, so local sessions update
  without reinstalling.

The rules tell agents they come from this plugin and which version, so you can
check the source by asking an agent where a rule came from.

Install: `/plugin install neesh-rules --marketplace Neesh774/neesh-rules`
