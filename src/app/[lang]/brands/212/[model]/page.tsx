import { notFound } from "next/navigation";
import { CatalogModelProfile, catalogModelMetadata } from "@/components/CatalogModelProfile";
import { model212Routes } from "@/content/terrain-212";
import type { Locale } from "@/lib/i18n";

type Props = { params: Promise<{ lang: Locale; model: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(model212Routes).map(model => ({ model }));
}

function idFor(slug: string) {
  if (!Object.hasOwn(model212Routes, slug)) notFound();
  return model212Routes[slug as keyof typeof model212Routes];
}

export async function generateMetadata({ params }: Props) {
  const { lang, model } = await params;
  return catalogModelMetadata(lang, idFor(model));
}

export default async function Model212Page({ params }: Props) {
  const { lang, model } = await params;
  return <CatalogModelProfile lang={lang} id={idFor(model)} />;
}
