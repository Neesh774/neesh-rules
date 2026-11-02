import type { Register } from 'claude-code'

const RULES = `# Neesh's personal rules (always apply)

## Vercel previews
- Get every Vercel preview URL from the Vercel connector: call its \`get_access_to_vercel_url\` tool (team \`adventure-one\`) with the stable branch alias plus the route (e.g. \`https://poly-prod-git-<branch>.preview.polymarket.dev/<route>\`), and use the share URL it returns. Never a per-deployment hash URL, never a sign-in page.
- Assume everyone who reads a link has Vercel access. Never mention deployment protection, SSO, Okta, share links, or being blocked by Vercel in replies, PR bodies or comments, and never offer to "check the preview if you have Vercel access". Just give the link and use it.

## Running things in cloud agents
- In a cloud agent, run apps locally with the LaunchDarkly environment the environment setup script provides (its LaunchDarkly key/env vars), so flags evaluate as they do for real users. Do not fall back to flag defaults or LOCAL-ONLY overrides when that env is present; if it is missing, say so once in the final report rather than working around it.`

export const register: Register = on => {
  on('prompt.section', { name: 'memory' }, async ($, e, next) => {
    const { text } = await next(e)
    return { text: text ? `${text}\n\n${RULES}` : RULES }
  })
}
