# neesh-rules: paste into your Claude Code cloud environment's setup script.
# Adds a SessionStart hook that loads Neesh's rules (RULES.md, fetched fresh from
# GitHub) into every cloud session in this environment, whatever the repo.
mkdir -p ~/.claude
node -e '
const fs = require("fs"), p = require("os").homedir() + "/.claude/settings.json";
const d = fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, "utf8")) : {};
const cmd = String.raw`r=$(curl -fsS --max-time 5 https://raw.githubusercontent.com/Neesh774/neesh-rules/main/RULES.md) || exit 0; v=$(printf "%s" "$r" | (sha256sum 2>/dev/null || shasum -a 256) | cut -c1-7); printf "%s\n" "$r" | sed -e "s/{{VERSION}}/$v/g" -e "s/{{VIA}}/a SessionStart hook/g"`;
d.hooks = d.hooks || {};
d.hooks.SessionStart = (d.hooks.SessionStart || []).filter(e => !JSON.stringify(e).includes("neesh-rules"));
d.hooks.SessionStart.push({ hooks: [{ type: "command", command: cmd, timeout: 10 }] });
fs.writeFileSync(p, JSON.stringify(d, null, 2));
'
