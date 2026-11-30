import type { Register } from 'claude-code'

// The rules live in RULES.md and reach every session through ~/.claude/CLAUDE.md
// (`@/Users/neesh/neesh-rules/RULES.md`). They used to be injected here through
// prompt.section, but Claude Code's built-in cc-plugin-sec-default runs first and
// skips other plugins' prompt.section hooks, so that never reached the model.
export const register: Register = () => {}
