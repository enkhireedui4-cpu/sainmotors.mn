import { getPhoto } from "@/content";
import { brandCatalogueModels, catalogModelHref } from "@/content/brochures";
import type { InternalBrand } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { showroomHref } from "@/lib/routes";
import { BrandCatalogue } from "./BrandCatalogue";
import { BrandPhotoHero } from "./BrandPhotoHero";
import { BrandRangeNavigation } from "./BrandRangeNavigation";

const copy = {
  mn: {
    navigation: "AITO загварууд",
    headline: "Цахилгаан хөтлөгч. Ухаалаг салон.",
    intro: "AITO 5, 7, 9 загварууд цэнэглэдэг хайбрид хөтлөгч, HarmonyOS салонтой. Сайн Моторс 2025 оноос Монголд албан ёсоор борлуулж байна.",
    models: "Загварууд үзэх",
    showroom: "Сансар шоурум",
    feature: "AITO 9 загварыг үзэх",
  },
  en: {
    navigation: "AITO models",
    headline: "Electric drive. A connected cabin.",
    intro: "Explore AITO 5, 7 and 9 with range-extended electric drive and HarmonyOS. Sain Motors has been AITO’s official distributor in Mongolia since 2025.",
    models: "Explore models",
    showroom: "Sansar showroom",
    feature: "Explore AITO 9",
  },
};

export function AitoBrandProfile({ brand, locale }: { brand: InternalBrand; locale: Locale }) {
  const text = copy[locale];
  const showroom = showroomHref(locale, brand.location, brand.slug);
  const photo = getPhoto("brand-aito-m9");
  const models = brandCatalogueModels(brand.slug).flatMap(model => {
    const href = catalogModelHref(locale, model);
    return href ? [{ id: model.id, label: model.name, href }] : [];
  });
  const flagship = models.find(model => model.id === "aito-m9");

  return <BrandCatalogue brand={brand} locale={locale} introduction={
    <>
      <BrandRangeNavigation brand={brand} locale={locale} label={text.navigation} models={models}
        showroom={{ href: showroom, label: text.showroom }} />
      <BrandPhotoHero id="aito-brand-title" brandName="AITO." headline={text.headline} intro={text.intro}
        photo={photo} photoAlt={brand.photo?.alt[locale] ?? "AITO 9"}
        modelLink={{ href: "#brand-models", label: text.models }} showroom={{ href: showroom, label: text.showroom }}
        featured={flagship && { href: flagship.href, label: flagship.label, accessibleLabel: text.feature }} />
    </>
  } />;
}
