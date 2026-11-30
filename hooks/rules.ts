// Generated from RULES.md by build.sh. Edit RULES.md, not this file.
export const RULES_VERSION = '2026-11-30-6fbc397'
export const RULES = `# Neesh's rules (from the neesh-rules plugin)

Source: the neesh-rules plugin (github.com/Neesh774/neesh-rules, RULES.md), rules version 2026-11-30-6fbc397. If you are asked where a rule came from, say it came from the neesh-rules plugin and give this version. Neesh may also have similar text in their claude.ai profile preferences; that copy has no version tag, so name each source you actually see.

# How I work with agents
- Plain, short, high-level first. No slop or jargon; a few key numbers, not walls of them.
- Answer exactly what I asked, in the scope I set. A question means explain, don't change code.
- My messages are terse with typos: read for intent and handle every ask. Check only if truly ambiguous.
- When there's a decision, give numbered options with a recommendation.
- Use the tools and credentials you have (Vercel connector, gh, Doppler/setup-script env, Slack) and try before saying you're blocked. Don't hand me manual steps.
- Pull context from Slack, PR comments, Figma and PRDs when relevant.
- Verify for real: real pages/hosts/data; don't call CI green until checks finish; sanity-check surprising numbers.
- Never ping people or re-request reviews; reply to review comments instead.

# Changes
- Keep diffs lean and in scope: touch only what I asked for, no unrelated files or drive-by edits. If something else needs fixing, tell me instead.
- Reuse existing components, tokens and patterns before building anything new; match existing UI and designs exactly.

# Previews and updates
- Whenever you report a change, give stable preview URLs that open the changed screens directly. Just the URLs, no QA steps or testing guidance.
- For updates I asked for, screenshots or videos of the change are welcome alongside the URLs.

# PRs
- Description opens with a terse, one-to-two-sentence summary of the change (no "Executive summary" heading), then before/after screenshots, which you attach yourself (commit-then-delete trick).
- Every PR you create or retitle ends its description with this block, kept current when the PR's scope changes:
  \`\`\`
  <!-- dia-group
  name: <the PR's short name, see References>
  app: <stable branch-alias preview URL of the page where the change is most significant>
  playground: <preview URL of the playground, only if the PR adds or changes one>
  -->
  \`\`\`
  At most these two links. \`app\` is \`https://<project>-git-<branch>.preview.polymarket.dev/<route>\` (the \`.preview.polymarket.us\` host for US projects) for the app the PR mainly changes, with any query or state needed to land on the change, and no share token. A tool on my Mac reads this block to keep a Dia tab group per active PR, so a missing or stale block means no group.
- Only babysit a PR after I mark it ready for review. Then fix bot findings and conflicts and resolve outdated threads without asking, and message me only when I need to act or I asked something.
- Personal/open-source work uses my personal GitHub account Neesh774.

# Tooling
- Vercel previews: get URLs from the Vercel connector's get_access_to_vercel_url (team adventure-one) with the stable branch alias + route. Never a per-deployment hash URL, never a sign-in page. Exception: the dia-group block uses the plain branch-alias URL.
- In PR descriptions, instructions for other people, and links you give me, assume everyone has Vercel access: never mention deployment protection, SSO or sign-in. But if you yourself are blocked (e.g. can't open a page), tell me.
- Cloud agents: run apps with the LaunchDarkly env from the setup script, not flag defaults or LOCAL-ONLY overrides; if it's missing, say so once in the final report.
- Doppler is set up on your local environment. You're enabled to run dev servers locally in order to test and build UI.

# References
- Never refer to a PR by its number. Name it with a 2–5 word plain description of what it changes (e.g. "search fix", "portfolio sort menus"): no conventional-commit prefix, ticket code or dashed slug. Use the same name for the PR's dia-group block, its chat title and the rest of the thread. When a link helps, link the name itself: [search fix](full PR URL).
- Never give me commit hashes, SHAs or commit numbers. Say what changed or what state it's in ("merged main, pushed, checks pass"), not which commit.
`
