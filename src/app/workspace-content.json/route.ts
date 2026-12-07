import { catalogModels } from "@/content/brochures";
import { locations, services } from "@/content/company";
import { getNewsArticles } from "@/lib/news";
import { workspaceSnapshot } from "@/lib/workspace-content";
import { workspaceFields, type WorkspaceKind } from "@/lib/workspace-content-schema";

export const dynamic = "force-static";

export function GET() {
  const catalog: Record<string, { kind: WorkspaceKind; title: { mn?: string; en: string }; path: string }> = {};
  for (const model of catalogModels) {
    catalog[model.id] = { kind: "model", title: { en: [model.name, model.trim].filter(Boolean).join(" ") }, path: `/brochures/?brand=${model.brand}#model-${model.id}` };
  }
  for (const article of getNewsArticles()) {
    catalog[article.id] = { kind: "news", title: article.title, path: `/news/${article.id}/` };
  }
  for (const location of locations) {
    if (location.kind !== "showroom") continue;
    catalog[location.id] = { kind: "showroom", title: location.name, path: `/locations/#${location.id}` };
  }
  const financing = services.find(service => service.id === "financing")!;
  catalog[financing.id] = { kind: "offer", title: financing.title, path: "/services/#service-financing" };

  for (const [id, entry] of Object.entries(workspaceSnapshot.entries)) {
    if (!Object.hasOwn(catalog, id) || catalog[id].kind !== entry.kind) {
      throw new Error(`Invalid workspace content (unknown ${entry.kind} ID: ${id})`);
    }
  }
  return Response.json({ version: workspaceSnapshot.version, fields: workspaceFields, catalog });
}
