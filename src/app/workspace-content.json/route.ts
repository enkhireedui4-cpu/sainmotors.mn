import { catalogModels } from "@/content/brochures";
import { locations, services } from "@/content/company";
import { sitePhotos } from "@/content/photos";
import { fallbackSrc } from "@/components/Picture";
import { getBundledNewsArticles } from "@/lib/news";
import { bundledWorkspaceModel, editableGallery } from "@/lib/workspace-catalog";
import { workspaceSnapshot } from "@/lib/workspace-content";
import { workspaceFields, type WorkspaceEntry, type WorkspaceKind } from "@/lib/workspace-content-schema";

export const dynamic = "force-static";

export function GET() {
  const catalog: Record<string, { kind: WorkspaceKind; title: { mn?: string; en: string }; path: string; defaults: WorkspaceEntry }> = {};
  for (const model of catalogModels) {
    catalog[model.id] = {
      kind: "model", title: { en: [model.name, model.trim].filter(Boolean).join(" ") },
      path: `/brochures/?brand=${model.brand}#model-${model.id}`, defaults: bundledWorkspaceModel(model),
    };
  }
  for (const article of getBundledNewsArticles()) {
    catalog[article.id] = {
      kind: "news", title: article.title, path: `/news/${article.id}/`,
      defaults: {
        kind: "news", title: article.title, description: article.summary ?? article.sections.find(section => section.body)?.body,
        image: fallbackSrc(article.cover.key),
        gallery: editableGallery(article.sections.flatMap(section => section.photos?.map(photo => fallbackSrc(photo.key)) ?? [])),
        video: article.film?.full,
      },
    };
  }
  for (const location of locations) {
    if (location.kind !== "showroom") continue;
    catalog[location.id] = {
      kind: "showroom", title: location.name, path: `/locations/#${location.id}`,
      defaults: { kind: "showroom", title: location.name, description: location.landmark },
    };
  }
  const financing = services.find(service => service.id === "financing")!;
  const financingPhoto = sitePhotos.homeServiceCards.find(photo => photo.key === "home-service-financing");
  catalog[financing.id] = {
    kind: "offer", title: financing.title, path: "/services/#service-financing",
    defaults: { kind: "offer", title: financing.title, description: financing.body, image: financingPhoto && fallbackSrc(financingPhoto.key) },
  };

  for (const [id, entry] of Object.entries(workspaceSnapshot.entries)) {
    if (!Object.hasOwn(catalog, id) || catalog[id].kind !== entry.kind) {
      throw new Error(`Invalid workspace content (unknown ${entry.kind} ID: ${id})`);
    }
  }
  return Response.json({ version: workspaceSnapshot.version, fields: workspaceFields, catalog });
}
