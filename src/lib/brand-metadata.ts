import type { Metadata } from "next";
import { getInternalBrand, getPhoto } from "@/content";
import { brandCatalogueModels } from "@/content/brochures";
import { hongqiHero } from "@/content/hongqi";
import type { InternalBrand } from "@/content/types";
import type { Locale } from "./i18n";
import { isBrandSiteAvailable } from "./routes";
import { excerpt, pageMetadata } from "./seo";

function socialImage(brand: InternalBrand, locale: Locale) {
  if (brand.slug === "rely") return { src: "/rely-r8/hero-1.webp", width: 2560, height: 1440, alt: "RELY R8" };
  if (brand.slug === "hongqi") return { ...hongqiHero, alt: hongqiHero.alt[locale] };
  const photo = brand.slug === "byd" ? brand.gallery?.find(item => item.key === "brand-byd-sealion6") ?? brand.photo : brand.photo;
  if (!photo) return undefined;
  const asset = getPhoto(photo.key);
  const [width, src] = asset.srcset.filter(([w]) => w <= 1440).at(-1) ?? asset.srcset[0];
  return { src, width, height: Math.round((width * asset.height) / asset.width), alt: photo.alt[locale] };
}

export function brandMetadata(slug: string, locale: Locale): Metadata {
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
