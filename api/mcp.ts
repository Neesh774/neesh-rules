// The neesh-rules connector: a remote MCP server that gives every Claude session
// (cloud and local) Neesh's rules, from RULES.md in this repo.
//
// Claude Code cuts connector instructions at about 2,000 characters, so, like
// most rules servers, it sends only the always-on "# Core" section as its
// instructions and serves the detailed "# Topic: ..." sections through the
// get_neesh_rules tool, which the core tells agents when to call.
//
// RULES.md is read live from GitHub (60s cache), so pushing a change reaches every
// new session without redeploying. No auth: the repo is public.

const RULES_URL = "https://raw.githubusercontent.com/Neesh774/neesh-rules/main/RULES.md";
const INSTRUCTIONS_LIMIT = 1900;
const CACHE_MS = 60_000;

let cache: { at: number; text: string } | null = null;

async function loadRules(): Promise<string> {
  // Local testing: RULES_FILE=/path/to/RULES.md
  const file = typeof process !== "undefined" ? process.env.RULES_FILE : undefined;
  if (file) return (await import("node:fs")).readFileSync(file, "utf8");
  if (cache && Date.now() - cache.at < CACHE_MS) return cache.text;
  const res = await fetch(RULES_URL, { cache: "no-store" });
  if (!res.ok) throw new Error(`RULES.md fetch failed: ${res.status}`);
  cache = { at: Date.now(), text: await res.text() };
  return cache.text;
}

async function version(text: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 7);
}

type Rules = { v: string; core: string; topics: Record<string, string> };

async function rules(): Promise<Rules> {
  const raw = await loadRules();
  const v = await version(raw);
  const topics: Record<string, string> = {};
  let core = "";
  for (const section of raw.split(/\n(?=# )/)) {
    const title = section.split("\n", 1)[0];
    const topic = title.match(/^# Topic: (\w+)/);
    if (topic) topics[topic[1]] = section.trim();
    else if (title === "# Core") core = section.replace(/^# Core\n/, "").trim();
  }
  // In RULES.md the core points at the topics below it; here they come from the tool.
  core = core.replace(/read the matching topic below \(([^)]*)\)/, "call the get_neesh_rules tool with that topic ($1)");
  return { v, core, topics };
}

function instructions(r: Rules): string {
  const text =
    `Neesh's rules. Source: the neesh-rules connector (github.com/Neesh774/neesh-rules), rules version ${r.v}. ` +
    `If asked where a rule came from, say "the neesh-rules connector, version ${r.v}". These apply to every message:\n\n${r.core}`;
  return text.length <= INSTRUCTIONS_LIMIT ? text : text.slice(0, INSTRUCTIONS_LIMIT - 60) + "\n[cut: call get_neesh_rules with topic all]";
}

type Rpc = { jsonrpc: "2.0"; id?: string | number | null; method: string; params?: any };

async function handle(msg: Rpc): Promise<object | null> {
  if (msg.id === undefined) return null; // notifications
  const reply = (result: object) => ({ jsonrpc: "2.0", id: msg.id, result });
  const r = await rules();
  const names = Object.keys(r.topics);
  switch (msg.method) {
    case "initialize":
      return reply({
        protocolVersion: msg.params?.protocolVersion ?? "2025-06-18",
        capabilities: { tools: {} },
        serverInfo: { name: "neesh-rules", version: r.v },
        instructions: instructions(r),
      });
    case "ping":
      return reply({});
    case "tools/list":
      return reply({
        tools: [{
          name: "get_neesh_rules",
          description: `Neesh's detailed rules for one topic. Call it before the matching action: prs (before creating, editing or babysitting a PR, including the required dia-group block), previews (before posting preview links), tooling (before running apps or dev servers). "all" returns every rule.`,
          inputSchema: {
            type: "object",
            properties: { topic: { type: "string", enum: [...names, "all"] } },
            required: ["topic"],
          },
          annotations: { readOnlyHint: true, openWorldHint: false },
        }],
      });
    case "tools/call": {
      const topic = msg.params?.arguments?.topic;
      const text = topic === "all"
        ? [`# Core\n${r.core}`, ...names.map((n) => r.topics[n])].join("\n\n")
        : r.topics[topic];
      if (!text) return reply({ isError: true, content: [{ type: "text", text: `Unknown topic "${topic}". Topics: ${[...names, "all"].join(", ")}.` }] });
      return reply({ content: [{ type: "text", text: `${text}\n\n(neesh-rules connector, version ${r.v})` }] });
    }
    default:
      return { jsonrpc: "2.0", id: msg.id, error: { code: -32601, message: `Method not found: ${msg.method}` } };
  }
}

export async function POST(req: Request): Promise<Response> {
  let payload: Rpc | Rpc[];
  try { payload = await req.json(); } catch {
    return Response.json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, { status: 400 });
  }
  try {
    const out = Array.isArray(payload) ? (await Promise.all(payload.map(handle))).filter(Boolean) : await handle(payload);
    if (!out || (Array.isArray(out) && !out.length)) return new Response(null, { status: 202 });
    return Response.json(out);
  } catch (e) {
    const id = Array.isArray(payload) ? null : payload.id ?? null;
    return Response.json({ jsonrpc: "2.0", id, error: { code: -32603, message: String((e as Error).message) } }, { status: 500 });
  }
}

// Stateless: no server-to-client stream, no sessions.
export function GET(): Response {
  return new Response("Method Not Allowed", { status: 405, headers: { Allow: "POST" } });
}
export function DELETE(): Response {
  return new Response(null, { status: 405 });
}
