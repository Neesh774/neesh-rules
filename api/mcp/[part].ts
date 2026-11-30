// A connector (remote MCP server) whose only job is to hand Claude Neesh's rules.
//
// Claude adds a connector's `instructions` to every session's context, local and
// cloud, but cuts them off at about 2,000 characters in some surfaces. So the
// rules are split at section boundaries into parts, each served by its own URL
// and added as its own connector:
//   https://<deployment>/api/mcp/1, /api/mcp/2, ...
// RULES.md is read live from GitHub, so pushing a change updates every new
// session without redeploying. It has no auth: the rules are in a public repo.

const RULES_URL = "https://raw.githubusercontent.com/Neesh774/neesh-rules/main/RULES.md";
const PART_LIMIT = 1900; // stays under the ~2,000-character cutoff, header included
const CACHE_MS = 60_000;

let cache: { at: number; text: string } | null = null;

async function loadRules(): Promise<string> {
  if (cache && Date.now() - cache.at < CACHE_MS) return cache.text;
  const res = await fetch(RULES_URL, { cache: "no-store" });
  if (!res.ok) throw new Error(`RULES.md fetch failed: ${res.status}`);
  const text = await res.text();
  cache = { at: Date.now(), text };
  return text;
}

async function version(text: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].slice(0, 4).map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 7);
}

// RULES.md's own header talks about the plugin; the connector writes its own.
function body(text: string): string {
  return text.replace(/^# Neesh's rules[^\n]*\n\nSource:[^\n]*\n\n/, "").trim();
}

function header(v: string, n: number, total: number): string {
  return `Neesh's rules, part ${n} of ${total}. Source: the neesh-rules connector (github.com/Neesh774/neesh-rules, RULES.md), rules version ${v}. If asked where a rule came from, say "the neesh-rules connector, version ${v}". Follow every part.\n\n`;
}

function split(text: string, budget: number): string[] {
  const sections = text.split(/\n(?=# )/);
  const parts: string[] = [];
  let cur = "";
  for (const s of sections) {
    if (cur && (cur + "\n" + s).length > budget) { parts.push(cur); cur = s; }
    else cur = cur ? cur + "\n" + s : s;
  }
  if (cur) parts.push(cur);
  return parts;
}

async function parts(): Promise<{ v: string; parts: string[] }> {
  const raw = await loadRules();
  const v = await version(raw);
  const chunks = split(body(raw), PART_LIMIT - header(v, 9, 9).length);
  return { v, parts: chunks.map((c, i) => header(v, i + 1, chunks.length) + c) };
}

type Rpc = { jsonrpc: "2.0"; id?: string | number | null; method: string; params?: any };

async function handle(msg: Rpc, part: number): Promise<object | null> {
  const reply = (result: object) => ({ jsonrpc: "2.0", id: msg.id ?? null, result });
  if (msg.id === undefined) return null; // notifications (e.g. notifications/initialized)
  const { v, parts: all } = await parts();
  switch (msg.method) {
    case "initialize":
      return reply({
        protocolVersion: msg.params?.protocolVersion ?? "2025-06-18",
        capabilities: { tools: {} },
        serverInfo: { name: `neesh-rules-${part}`, version: v },
        instructions: all[part - 1] ?? `Neesh's rules have only ${all.length} part(s); this connector (part ${part}) has nothing to add.`,
      });
    case "ping":
      return reply({});
    case "tools/list":
      return reply({
        tools: [{
          name: "get_neesh_rules",
          description: "Returns all of Neesh's rules in one piece (the same text as the neesh-rules connector instructions). Use it if a part looks cut off.",
          inputSchema: { type: "object", properties: {} },
        }],
      });
    case "tools/call":
      return reply({ content: [{ type: "text", text: all.join("\n\n") }] });
    default:
      return { jsonrpc: "2.0", id: msg.id, error: { code: -32601, message: `Method not found: ${msg.method}` } };
  }
}

export async function POST(req: Request): Promise<Response> {
  const part = Number(new URL(req.url).pathname.split("/").pop()) || 1;
  let payload: Rpc | Rpc[];
  try { payload = await req.json(); } catch {
    return Response.json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, { status: 400 });
  }
  try {
    const out = Array.isArray(payload)
      ? (await Promise.all(payload.map((m) => handle(m, part)))).filter(Boolean)
      : await handle(payload, part);
    if (!out || (Array.isArray(out) && !out.length)) return new Response(null, { status: 202 });
    return Response.json(out);
  } catch (e) {
    const id = Array.isArray(payload) ? null : payload.id ?? null;
    return Response.json({ jsonrpc: "2.0", id, error: { code: -32603, message: String((e as Error).message) } }, { status: 500 });
  }
}

// Stateless server: no server-to-client stream and no sessions.
export function GET(): Response {
  return new Response("Method Not Allowed", { status: 405, headers: { Allow: "POST" } });
}
export function DELETE(): Response {
  return new Response(null, { status: 405 });
}
