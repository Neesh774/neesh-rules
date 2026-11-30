# neesh-rules

Neesh's agent rules. **`RULES.md` is the one source of truth.**

Every Claude Code session, local or cloud, in any repo, loads RULES.md from this
repo with a SessionStart hook, so pushing to `main` is all a change needs:

- local: the hook is in `~/.claude/settings.json`
- cloud: `cloud-setup.sh` adds the same hook (it's in the cloud environment's
  setup script; use an environment that's only yours)

`RULES.md` has a short `# Core` that applies to every message and `# Topic:`
sections for specific tasks. Agents can add or change rules for you; the
`# Topic: rules` section tells them how.

```bash
./build.sh      # before pushing: checks the core still fits, refreshes the Codex copy
```
