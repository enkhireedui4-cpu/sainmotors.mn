import { CatalogModelProfile, catalogModelMetadata } from "@/components/CatalogModelProfile";
import { brandCatalogueModels } from "@/content/brochures";
import type { Locale } from "@/lib/i18n";
import "../../../brochures/brochures.css";

type Props = { params: Promise<{ lang: Locale; model: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return brandCatalogueModels("bestune").map(({ id }) => ({ model: id.slice("bestune-".length) }));
}

export async function generateMetadata({ params }: Props) {
  const { lang, model } = await params;
  return catalogModelMetadata(lang, "bestune-" + model);
}

export default async function BestuneModelPage({ params }: Props) {
  const { lang, model } = await params;
  return <CatalogModelProfile lang={lang} id={"bestune-" + model} />;
}
