import { getPhoto } from "@/content";
import { catalogCopy } from "@/content/brochure-copy";
import { catalogModelPath } from "@/content/brochures";
import type { InternalBrand } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { localePath } from "@/lib/i18n";
import { showroomHref } from "@/lib/routes";
import { BestuneModelNavigation } from "./BestuneModelNavigation";
import { BrandCatalogue } from "./BrandCatalogue";
import { BrandPhotoHero } from "./BrandPhotoHero";

const copy = {
  mn: {
    headline: ["Хотын хэмнэлд.", "Холын замд."],
    intro: "FAW группийн седан, SUV болон цахилгаан загваруудыг Сайн Моторс 2025 оноос албан ёсны эрхтэйгээр борлуулж байна.",
    lineup: "BESTUNE загварууд",
    browse: "Загварууд үзэх",
  },
  en: {
    headline: ["From city streets", "to open roads."],
    intro: "Sain Motors has sold FAW Group’s Bestune sedans, SUVs and electric vehicles as an authorised distributor since 2025.",
    lineup: "The BESTUNE range",
    browse: "Explore models",
  },
};

export function BestuneBrandProfile({ brand, locale }: { brand: InternalBrand; locale: Locale }) {
  const labels = copy[locale];
  const showroom = showroomHref(locale, brand.location, brand.slug);
  const modelsId = "bestune-models";

  return <BrandCatalogue brand={brand} locale={locale} modelsId={modelsId} modelsHeading={labels.lineup} introduction={
    <>
      <BestuneModelNavigation brand={brand} locale={locale} showroom={showroom} />
      <BrandPhotoHero id="bestune-title" brandName={brand.name} headline={labels.headline} intro={labels.intro}
        photo={getPhoto("brand-bestune")} photoAlt={brand.photo?.alt[locale] ?? brand.name} photoPosition={brand.photo?.focus} strongShade
        modelLink={{ href: "#" + modelsId, label: labels.browse }} showroom={{ href: showroom, label: catalogCopy[locale].showroom }}
        featured={{ href: localePath(locale, catalogModelPath("bestune-t99")), label: "BESTUNE T99" }} />
    </>
  } />;
}
