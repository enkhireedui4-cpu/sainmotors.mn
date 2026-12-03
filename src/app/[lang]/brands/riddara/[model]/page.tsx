import { notFound } from "next/navigation";
import { CatalogModelProfile, catalogModelMetadata } from "@/components/CatalogModelProfile";
import { riddaraModelIds } from "@/content/riddara-models";
import type { Locale } from "@/lib/i18n";

type Props = { params: Promise<{ lang: Locale; model: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return riddaraModelIds.map(id => ({ model: id.slice("riddara-".length) }));
}

function modelId(slug: string) {
  const id = riddaraModelIds.find(id => id === `riddara-${slug}`);
  if (!id) notFound();
  return id;
}

export async function generateMetadata({ params }: Props) {
  const { lang, model } = await params;
  return catalogModelMetadata(lang, modelId(model));
}

export default async function RiddaraPage({ params }: Props) {
  const { lang, model } = await params;
  return <CatalogModelProfile lang={lang} id={modelId(model)} />;
}
