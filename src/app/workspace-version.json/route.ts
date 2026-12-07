import { workspaceSnapshot } from "@/lib/workspace-content";

export const dynamic = "force-static";

export function GET() {
  return Response.json({ version: workspaceSnapshot.version });
}
