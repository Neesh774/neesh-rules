import type { Register } from 'claude-code'
import { RULES } from './rules.ts'

// Adds the rules as a context block on the conversation's first message.
// (prompt.section, the system-prompt route, is skipped: Claude Code's built-in
// cc-plugin-sec-default runs first and does not pass it to other plugins.)
export const register: Register = on => {
  on('prompt.context', async ($, e, next) => {
    const built = await next(e)
    return { ...built, blocks: [...built.blocks, { name: 'neeshRules', text: RULES }] }
  })
}
