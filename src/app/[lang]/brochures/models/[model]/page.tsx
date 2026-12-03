import { CatalogModelProfile, catalogModelMetadata } from "@/components/CatalogModelProfile";
import { catalogModelPath, catalogModels, hasCatalogModelPage } from "@/content/brochures";
import type { Locale } from "@/lib/i18n";

type Props = { params: Promise<{ lang: Locale; model: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  // Keep previously shared model links available on static hosts.
  return catalogModels.filter(model => hasCatalogModelPage(model) &&
    (model.brand === "soueast" || model.brand === "212" || model.brand === "riddara" || catalogModelPath(model.id).startsWith("brochures/models/")))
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
