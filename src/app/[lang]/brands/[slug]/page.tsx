import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BrandDetail } from "@/components/BrandDetail";
import { BrandCatalogue } from "@/components/BrandCatalogue";
import { getInternalBrand, getInternalBrands } from "@/content";
import { brandCatalogueModels } from "@/content/brochures";
import { brandMetadata } from "@/lib/brand-metadata";
import type { Locale } from "@/lib/i18n";
import { isBrandSiteAvailable } from "@/lib/routes";
import "../../brochures/brochures.css";

type Props = { params: Promise<{ lang: string; slug: string }> };

const ownPages = ["aito", "bestune", "byd", "hongqi", "rely"];

export const dynamicParams = false;

export function generateStaticParams() {
  return getInternalBrands()
    .filter(({ slug }) => !ownPages.includes(slug) && (isBrandSiteAvailable(slug) || brandCatalogueModels(slug).length))
    .map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  return brandMetadata(slug, lang as Locale);
}

export default async function BrandPage({ params }: Props) {
  const { lang, slug } = await params;
  const brand = getInternalBrand(slug);
  if (!brand) notFound();
  const Page = isBrandSiteAvailable(slug) ? BrandDetail : BrandCatalogue;
  return <Page brand={brand} locale={lang as Locale} />;
}
