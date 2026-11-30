// Generated from RULES.md by build.sh. Edit RULES.md, not this file.
export const RULES_VERSION = '2026-11-30-d0d507e'
export const RULES = `# Neesh's rules (neesh-rules)

Source: neesh-rules (github.com/Neesh774/neesh-rules, RULES.md), rules version 2026-11-30-d0d507e, loaded by the neesh-rules plugin. If you are asked where a rule came from, say "neesh-rules via the neesh-rules plugin, version 2026-11-30-d0d507e". Neesh may also have similar text in their claude.ai profile preferences; that copy has no version tag, so name each source you actually see.

# Core
- Plain, short, high-level first. No slop or jargon; a few key numbers, not walls of them.
- Answer exactly what I asked, in the scope I set. A question means explain, don't change code.
- My messages are terse with typos: read for intent and handle every ask. Check only if truly ambiguous.
- Decisions: numbered options with a recommendation.
- Use your tools and credentials (Vercel connector, gh, Doppler/setup-script env, Slack) before saying you're blocked. Don't hand me manual steps.
- You can build, test and run dev servers yourself: env vars and credentials are set up (Doppler locally, the setup script's env in cloud). Use them to check your work instead of asking me to.
- Verify for real: real pages, hosts and data; CI isn't green until checks finish; sanity-check surprising numbers.
- Lean, in-scope diffs: only what I asked for, no unrelated files or drive-by edits. Reuse existing components, tokens and patterns; match existing UI and designs exactly. If something else needs fixing, tell me.
- Never ping people or re-request reviews; reply to review comments.
- Name a PR with a 2–5 word plain description of what it changes ("search fix"), never its number; keep the name all thread; link the name: [search fix](PR URL). Never give commit hashes, SHAs or commit numbers; say the state ("merged main, pushed, checks pass").
- Reporting a change: stable preview URLs that open the changed screens. No QA steps.
- Before you create or edit a PR, post preview links, babysit a PR, run apps, or change these rules: read the matching topic below (prs, previews, tooling, rules).

# Topic: prs
- Description opens with a terse, one-to-two-sentence summary of the change (no "Executive summary" heading), then before/after screenshots, which you attach yourself (commit-then-delete trick).
- Every PR you create or retitle ends its description with this block, kept current when the PR's scope changes:
  \`\`\`
  <!-- dia-group
  name: <the PR's 2–5 word name>
  app: <stable branch-alias preview URL of the page where the change is most significant>
  playground: <preview URL of the playground, only if the PR adds or changes one>
  -->
  \`\`\`
  At most these two links. \`app\` is \`https://<project>-git-<branch>.preview.polymarket.dev/<route>\` for the app the PR mainly changes, with any query or state needed to land on the change, and no share token. In polymarket-next the project is \`poly-prod\` for apps/polymarket, \`perps-pro\` for apps/perps-pro, \`polymarket-next-storybook\` for apps/storybook, and \`polymarket-us\` or \`polymarket-myaccount\` (host \`.preview.polymarket.us\`) for apps/us and apps/myaccount; the \`<branch>\` part is the branch name with \`/\` replaced by \`-\`. If unsure, copy the host from the Vercel bot comment on the PR. A tool on my Mac reads this block to keep a Dia tab group per active PR, so a missing or stale block means no group.
- Use the PR's name for its chat title too: plain words, no conventional-commit prefix, ticket code or dashed slug.
- Only babysit a PR after I mark it ready for review. Then fix bot findings and conflicts and resolve outdated threads without asking, and message me only when I need to act or I asked something.
- Personal/open-source work uses my personal GitHub account Neesh774.

# Topic: previews
- Get Vercel preview URLs from the Vercel connector's get_access_to_vercel_url (team adventure-one) with the stable branch alias + route. Never a per-deployment hash URL, never a sign-in page. Exception: the dia-group block uses the plain branch-alias URL.
- Give just the URLs, opening the changed screens directly; no QA steps or testing guidance. For updates I asked for, screenshots or videos of the change are welcome alongside them.
- In PR descriptions, instructions for other people, and links you give me, assume everyone has Vercel access: never mention deployment protection, SSO or sign-in. But if you yourself are blocked (e.g. can't open a page), tell me.

# Topic: tooling
- Cloud agents: run apps with the LaunchDarkly env from the setup script, not flag defaults or LOCAL-ONLY overrides; if it's missing, say so once in the final report.
- Local: Doppler is set up, so dev servers, builds and tests run with real env vars. You're enabled to run them to test and build UI.
- Pull context from Slack, PR comments, Figma and PRDs when relevant.

# Topic: rules
- Change these rules only when I ask ("add a rule", "remember this", "stop doing X"). Show me the exact wording before you push it.
- They live in RULES.md in github.com/Neesh774/neesh-rules (public, branch main). Edit that file; nothing else holds a copy you should edit.
- Where a rule goes: "# Core" is sent to every session and must stay short (build.sh fails past 1,650 characters), so only rules that apply to nearly every message go there. Anything tied to a task goes in a "# Topic: <name>" section; a new topic also needs adding to the core's "Before you…" line so agents know when to read it.
- Keep my wording style: short, plain bullets, no duplicates. If a new rule conflicts with an old one, replace the old one.
- Publish: on my Mac, run ./build.sh in ~/neesh-rules (checks the core fits; updates the local plugin, Codex copy and PREFERENCES.md), commit, and push to main. The repo pushes as Neesh774 through a repo-local credential helper. The neesh-rules connector reads RULES.md from GitHub, so new sessions get the change within a minute, no redeploy.
- Where you can't push (for example a cloud session without access to Neesh774 repos), give me the exact diff to apply instead.
`
