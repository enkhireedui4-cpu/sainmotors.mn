import { createWorkspaceLeadsHandler, createWorkspaceLeadsReader } from "../_shared/workspace-leads-handler.ts";

declare const Deno: {
  env: { get(name: string): string | undefined };
  serve(handler: (request: Request) => Promise<Response>): unknown;
};

// An operator can pin the digest in deployment packaging when secret settings are unavailable.
const deploymentTokenSha256: string | undefined = undefined;

Deno.serve(createWorkspaceLeadsHandler({
  tokenSha256: Deno.env.get("WORKSPACE_LEADS_TOKEN_SHA256") ?? deploymentTokenSha256,
  read: createWorkspaceLeadsReader({
    supabaseUrl: Deno.env.get("SUPABASE_URL"),
    serviceRoleKey: Deno.env.get("SUPABASE_SERVICE_ROLE_KEY"),
  }),
}));
