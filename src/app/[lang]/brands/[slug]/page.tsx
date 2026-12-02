import { isBrandSiteAvailable } from "@/lib/routes";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AitoBrandProfile } from "@/components/AitoBrandProfile";
import { BrandDetail } from "@/components/BrandDetail";
import { BrandCatalogue } from "@/components/BrandCatalogue";
import { BestuneBrandProfile } from "@/components/BestuneBrandProfile";
import { HongqiProfile, hongqiHero } from "@/components/HongqiProfile";
import { getInternalBrand, getInternalBrands, getPhoto } from "@/content";
import { brandCatalogueModels } from "@/content/brochures";
import type { InternalBrand } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { excerpt, pageMetadata } from "@/lib/seo";
import "../../brochures/brochures.css";

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getInternalBrands().filter(brand => isBrandSiteAvailable(brand.slug) || brandCatalogueModels(brand.slug).length)
    .map(brand => ({ slug: brand.slug }));
}

/** The brand photo as social preview when one exists; otherwise the site default. */
function socialImage(brand: InternalBrand, locale: Locale) {
  if (brand.slug === "rely") return { src: "/rely-r8/hero-1.webp", width: 2560, height: 1440, alt: "RELY R8" };
  if (brand.slug === "hongqi") return { ...hongqiHero, alt: hongqiHero.alt[locale] };
  const photo = brand.slug === "byd" ? brand.gallery?.find(item => item.key === "brand-byd-sealion6") ?? brand.photo : brand.photo;
  if (!photo) return undefined;
  const asset = getPhoto(photo.key);
  const [width, src] = asset.srcset.filter(([w]) => w <= 1440).at(-1) ?? asset.srcset[0];
  return { src, width, height: Math.round((width * asset.height) / asset.width), alt: photo.alt[locale] };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale = lang as Locale;
  const brand = getInternalBrand(slug);
  if (!brand || (!isBrandSiteAvailable(slug) && !brandCatalogueModels(slug).length)) return {};
  return pageMetadata({
    locale,
    path: `brands/${brand.slug}`,
    title: brand.slug === "rely" ? "RELY R8" : brand.name,
    description: brand.slug === "rely"
      ? (locale === "mn" ? "RELY R8 пикапын хийц, хүчин чадал, ухаалаг технологитой танилцаж, Сайн Моторс-т туршилтын жолоодлогын хүсэлт илгээгээрэй." : "Explore the RELY R8 pickup, its design, capability and intelligent technology, and request a test drive with Sain Motors.")
      : excerpt(brand.summary.value[locale]),
    image: socialImage(brand, locale),
  });
}

export default async function BrandPage({ params }: Props) {
  const { lang, slug } = await params;
  const brand = getInternalBrand(slug);
  if (!brand) notFound();
  const locale = lang as Locale;
  if (slug === "hongqi") return <HongqiProfile brand={brand} locale={locale} />;
  if (slug === "bestune") return <BestuneBrandProfile brand={brand} locale={locale} />;
  if (slug === "aito") return <AitoBrandProfile brand={brand} locale={locale} />;
  if (isBrandSiteAvailable(slug)) return <BrandDetail brand={brand} locale={locale} />;
  const lineup = brandCatalogueModels(slug);
  if (!lineup.length) notFound();
  return <BrandCatalogue brand={brand} locale={locale} />;
}
