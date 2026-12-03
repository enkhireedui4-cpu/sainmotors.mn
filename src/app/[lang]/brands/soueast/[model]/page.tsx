import { CatalogModelProfile, catalogModelMetadata } from "@/components/CatalogModelProfile";
import { catalogModels, hasCatalogModelPage } from "@/content/brochures";
import type { Locale } from "@/lib/i18n";

type Props = { params: Promise<{ lang: Locale; model: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return catalogModels.filter(model => model.brand === "soueast" && hasCatalogModelPage(model))
    .map(({ id }) => ({ model: id.slice("soueast-".length) }));
}

export async function generateMetadata({ params }: Props) {
  const { lang, model } = await params;
  return catalogModelMetadata(lang, "soueast-" + model);
}

export default async function SoueastModelPage({ params }: Props) {
  const { lang, model } = await params;
  return <CatalogModelProfile lang={lang} id={"soueast-" + model} />;
}
