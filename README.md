# neesh-rules

Neesh's personal rules for local Claude Code sessions, in `hooks/rules.ts`.

The plugin adds them as a context block on each conversation's first message
(`prompt.context`). The system-prompt route (`prompt.section`) doesn't work:
Claude Code's built-in `cc-plugin-sec-default` runs first and skips other
plugins' hooks there.

Cloud sessions get the same rules from the claude.ai profile preferences; Codex
from `~/.codex/AGENTS.md`.

Install: `/plugin install neesh-rules --marketplace Neesh774/neesh-rules`
