import { CatalogModelProfile, catalogModelMetadata } from "@/components/CatalogModelProfile";
import { catalogModelPath, catalogModels, hasCatalogModelPage } from "@/content/brochures";
import type { Locale } from "@/lib/i18n";

type Props = { params: Promise<{ lang: Locale; model: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return catalogModels.filter(model => catalogModelPath(model.id).startsWith("brochures/models/") && hasCatalogModelPage(model))
    .map(({ id }) => ({ model: id }));
}

export async function generateMetadata({ params }: Props) {
  const { lang, model } = await params;
  return catalogModelMetadata(lang, model);
}

export default async function CatalogModelPage({ params }: Props) {
  const { lang, model } = await params;
  return <CatalogModelProfile lang={lang} id={model} />;
}
