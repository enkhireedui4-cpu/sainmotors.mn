type LeadSource = "feedback" | "r8-test-drive";

type LeadQuery = {
  limit: number;
  offset: number;
  ids: string[] | null;
  from: string | null;
  to: string | null;
  model: string | null;
  branch: string | null;
  source: LeadSource | null;
};

type Lead = {
  id: string;
  name: string;
  phone: string;
  model: string;
  branch: string;
  source: LeadSource;
  message: string;
  status: "new";
  createdAt: string;
};

type LeadPage = { rows: Lead[]; total: number };
type ReadLeads = (query: LeadQuery) => Promise<LeadPage>;

const fields = new Set(["limit", "offset", "ids", "from", "to", "model", "branch", "source"]);
const uuid = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/iu;
const dateTime = /^(\d{4}-\d\d-\d\d)T\d\d:\d\d:\d\d(?:\.\d{1,3})?(?:Z|[+-]\d\d:\d\d)$/u;

function json(body: object, status: number, headers?: HeadersInit) {
  return Response.json(body, { status, headers: { "cache-control": "private, no-store", ...headers } });
}

function integer(value: string, min: number, max: number): number {
  const result = Number(value);
  if (!/^\d+$/u.test(value) || result < min || result > max) throw new Error("Invalid paging");
  return result;
}

function timestamp(value: string | null): string | null {
  if (value === null) return null;
  const match = dateTime.exec(value);
  const time = Date.parse(value);
  if (!match || !Number.isFinite(time)) throw new Error("Invalid date");
  const day = new Date(`${match[1]}T00:00:00Z`).toISOString().slice(0, 10);
  if (day !== match[1]) throw new Error("Invalid calendar day");
  return new Date(time).toISOString();
}

function parseQuery(url: string): LeadQuery {
  const query = new URL(url).searchParams;
  for (const field of query.keys()) {
    if (!fields.has(field) || query.getAll(field).length !== 1) throw new Error("Invalid filter");
  }

  const limit = integer(query.get("limit") ?? "50", 1, 100);
  const offset = integer(query.get("offset") ?? "0", 0, 1_000_000);
  const requestedIds = query.get("ids");
  const ids = requestedIds?.split(",").map(id => id.toLowerCase()) ?? null;
  if (ids && (ids.length > 100 || ids.some(id => !uuid.test(id)))) throw new Error("Invalid IDs");
  const from = timestamp(query.get("from"));
  const to = timestamp(query.get("to"));
  if (from && to && from >= to) throw new Error("Invalid date bounds");

  const model = query.get("model")?.trim() || null;
  const branch = query.get("branch")?.trim() || null;
  if ([model, branch].some(value => value && (value.length > 100 || /\p{Cc}/u.test(value)))) throw new Error("Invalid filter value");
  const source = query.get("source");
  if (source !== null && source !== "feedback" && source !== "r8-test-drive") throw new Error("Invalid source");

  return { limit, offset, ids: ids && [...new Set(ids)], from, to, model, branch, source };
}

function digestBytes(value: string | undefined): Uint8Array | undefined {
  if (!value || !/^[\da-f]{64}$/iu.test(value)) return undefined;
  return Uint8Array.from(value.match(/.{2}/gu)!, hex => Number.parseInt(hex, 16));
}

async function tokenMatches(token: string, expected: Uint8Array): Promise<boolean> {
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token)));
  let difference = 0;
  for (let index = 0; index < expected.length; index++) difference |= digest[index] ^ expected[index];
  return difference === 0;
}

export function createWorkspaceLeadsHandler(options: { tokenSha256?: string; read: ReadLeads }) {
  const expected = digestBytes(options.tokenSha256);
  return async (request: Request): Promise<Response> => {
    if (request.method !== "GET") return json({ error: "Method not allowed" }, 405, { allow: "GET" });
    if (!expected) return json({ error: "Lead source unavailable" }, 503);
    const token = /^Bearer ([\w-]{43,128})$/iu.exec(request.headers.get("authorization") ?? "")?.[1];
    if (!token || !await tokenMatches(token, expected)) return json({ error: "Unauthorized" }, 401);

    let query: LeadQuery;
    try {
      query = parseQuery(request.url);
    } catch {
      return json({ error: "Invalid lead filters" }, 400);
    }
    try {
      return json(await options.read(query), 200);
    } catch {
      return json({ error: "Lead source unavailable" }, 502);
    }
  };
}

export function createWorkspaceLeadsReader(options: { supabaseUrl?: string; serviceRoleKey?: string; fetcher?: typeof fetch }): ReadLeads {
  return async query => {
    if (!options.supabaseUrl || !options.serviceRoleKey) throw new Error("Lead storage unavailable");
    const base = new URL(options.supabaseUrl);
    const loopback = ["localhost", "127.0.0.1", "[::1]"].includes(base.hostname);
    if (base.username || base.password || base.search || base.hash || base.pathname !== "/"
      || (base.protocol !== "https:" && !(loopback && base.protocol === "http:"))) throw new Error("Lead storage unavailable");
    const response = await (options.fetcher ?? fetch)(new URL("/rest/v1/rpc/read_workspace_leads", base), {
      method: "POST",
      headers: { apikey: options.serviceRoleKey, authorization: `Bearer ${options.serviceRoleKey}`, "content-type": "application/json" },
      body: JSON.stringify({
        page_size: query.limit,
        page_offset: query.offset,
        target_ids: query.ids,
        from_time: query.from,
        to_time: query.to,
        target_model: query.model,
        target_branch: query.branch,
        target_source: query.source,
      }),
      redirect: "error",
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error("Lead storage unavailable");
    const page = await response.json() as LeadPage | null;
    if (!page || !Array.isArray(page.rows) || page.rows.length > query.limit || !Number.isSafeInteger(page.total)
      || page.total < page.rows.length) throw new Error("Invalid lead storage response");
    return page;
  };
}
