import { describe, expect, it, vi } from "vitest";
import { createWorkspaceLeadsHandler, createWorkspaceLeadsReader } from "../../supabase/functions/_shared/workspace-leads-handler";

const token = "local-test-token-fixture-abcde-0123456789-ABCDE";
const digest = Buffer.from(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token))).toString("hex");
const source = "https://project.example/functions/v1/workspace-leads";
const id = "11111111-1111-4111-8111-111111111111";
const fixture = {
  id, name: "Fixture User", phone: "+97600000000", model: "R8", branch: "darkhan", source: "r8-test-drive",
  message: "", status: "new", createdAt: "2026-12-01T04:30:00.000Z",
};
const authorized = { authorization: `Bearer ${token}` };

describe("workspace lead adapter", () => {
  it("rejects absent and incorrect tokens before calling storage", async () => {
    const read = vi.fn();
    const handle = createWorkspaceLeadsHandler({ tokenSha256: digest, read });
    const absent = await handle(new Request(source));
    const incorrect = await handle(new Request(source, { headers: { authorization: `Bearer ${"x".repeat(48)}` } }));
    expect([absent.status, incorrect.status]).toEqual([401, 401]);
    expect(incorrect.headers.get("cache-control")).toBe("private, no-store");
    expect(read).not.toHaveBeenCalled();
  });

  it("fails closed when no digest is configured", async () => {
    const read = vi.fn();
    const handle = createWorkspaceLeadsHandler({ read });
    expect((await handle(new Request(source, { headers: authorized }))).status).toBe(503);
    expect(read).not.toHaveBeenCalled();
  });

  it("returns the normalized page and forwards validated filters", async () => {
    const read = vi.fn().mockResolvedValue({ rows: [fixture], total: 11 });
    const handle = createWorkspaceLeadsHandler({ tokenSha256: digest, read });
    const query = new URLSearchParams({ ids: id, from: "2026-12-01T00:00:00+08:00", to: "2026-12-07T00:00:00Z", offset: "10", limit: "1", model: "R8", branch: "darkhan", source: "r8-test-drive" });
    const response = await handle(new Request(`${source}?${query}`, { headers: authorized }));
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ rows: [fixture], total: 11 });
    expect(read).toHaveBeenCalledWith({ ids: [id], from: "2026-11-30T16:00:00.000Z", to: "2026-12-07T00:00:00.000Z", offset: 10, limit: 1, model: "R8", branch: "darkhan", source: "r8-test-drive" });
  });

  it.each(["limit=101", "offset=-1", "limit=1e2", "ids=not-a-uuid", "from=2025-02-29T00%3A00%3A00Z", "from=2026-12-07T00%3A00%3A00Z&to=2026-12-01T00%3A00%3A00Z", "limit=1&limit=5", "source=unsupported"])("rejects invalid query %s without storage access", async query => {
    const read = vi.fn();
    const handle = createWorkspaceLeadsHandler({ tokenSha256: digest, read });
    expect((await handle(new Request(`${source}?${query}`, { headers: authorized }))).status).toBe(400);
    expect(read).not.toHaveBeenCalled();
  });

  it("returns a generic error when lead storage fails", async () => {
    const handle = createWorkspaceLeadsHandler({ tokenSha256: digest, read: vi.fn().mockRejectedValue(new Error("storage detail")) });
    const response = await handle(new Request(source, { headers: authorized }));
    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({ error: "Lead source unavailable" });
  });

  it("queries the service-only RPC without forwarding the workspace bearer", async () => {
    let upstream: Request | undefined;
    const read = createWorkspaceLeadsReader({
      supabaseUrl: "https://project.example", serviceRoleKey: "test-service-key",
      fetcher: async (input, init) => {
        upstream = new Request(input, init);
        return Response.json({ rows: [fixture], total: 1 });
      },
    });
    const handle = createWorkspaceLeadsHandler({ tokenSha256: digest, read });
    const response = await handle(new Request(`${source}?ids=${id}`, { headers: authorized }));
    expect(await response.json()).toEqual({ rows: [fixture], total: 1 });
    expect(upstream?.url).toBe("https://project.example/rest/v1/rpc/read_workspace_leads");
    expect(upstream?.headers.get("authorization")).toBe("Bearer test-service-key");
    expect(await upstream?.json()).toMatchObject({ target_ids: [id], page_size: 50, page_offset: 0 });
  });
});
