// Neesh's personal rules. Edit here; the plugin adds them to every session.
export const RULES = `# Neesh's personal rules (always apply)

## Vercel previews
- Get every Vercel preview URL from the Vercel connector: call its \`get_access_to_vercel_url\` tool (team \`adventure-one\`) with the stable branch alias plus the route (e.g. \`https://poly-prod-git-<branch>.preview.polymarket.dev/<route>\`), and use the share URL it returns. Never a per-deployment hash URL, never a sign-in page.
- Assume everyone who reads a link has Vercel access. Never mention deployment protection, SSO, Okta, share links, or being blocked by Vercel in replies, PR bodies or comments, and never offer to "check the preview if you have Vercel access". Just give the link and use it.

## PR short name and test links (Dia tab groups)
- Every PR you create or retitle on Neesh's behalf carries this block at the end of its body, kept current when the PR's scope changes:
  \`\`\`
  <!-- dia-group
  name: <2-5 word plain description>
  app: <test link>
  playground: <playground link, only if the PR adds or changes a playground>
  -->
  \`\`\`
- \`name\` is the same 2-5 word plain description you use when you talk to Neesh about the PR and when naming its chat: what changed, in plain words ("search fix", "homepage v2", "portfolio sort menus"). Not a conventional-commit prefix, ticket code or dashed slug.
- \`app\` is ONE link: the stable branch-alias preview (\`https://<project>-git-<branch>.preview.polymarket.dev/<route>\`, or the \`.preview.polymarket.us\` host for US projects) on the page where the change is most significant, with any query or state needed to land on it. Use the project for the app the PR mainly changes. No share token: Neesh is signed in.
- \`playground\` is optional and only for a PR that adds or changes a playground: the same kind of link to that playground. Never more than these two links.
- A Claude Code hook reads this block and keeps a Dia tab group per active PR (the PR, then these links once their previews deploy), so a missing or stale block means no group.

## Running things in cloud agents
- In a cloud agent, run apps locally with the LaunchDarkly environment the environment setup script provides (its LaunchDarkly key/env vars), so flags evaluate as they do for real users. Do not fall back to flag defaults or LOCAL-ONLY overrides when that env is present; if it is missing, say so once in the final report rather than working around it.`
