import "@/app/byd.css";
import { getPhoto } from "@/content";
import { catalogCopy } from "@/content/brochure-copy";
import { catalogCard, catalogModels } from "@/content/brochures";
import type { InternalBrand } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { showroomHref } from "@/lib/routes";
import { BrandCatalogue } from "./BrandCatalogue";
import { BrandPhotoHero } from "./BrandPhotoHero";
import { BrandRangeNavigation } from "./BrandRangeNavigation";
import { BydFaq } from "./BydFaq";

const heroKey = "brand-byd-ti7";
const modelsId = "byd-models";
const copy = {
  mn: {
    headline: ["Цахилгаан ба", "хосолмол загварууд."],
    intro: "Сайн Моторс 2025 оноос BYD-ийн цахилгаан болон цэнэглэдэг хосолмол автомашиныг Монголд албан ёсоор борлуулж байна.",
    models: "BYD загварууд",
    browse: "Загварууд үзэх",
    photoAlt: "Уулын замын хажууд зогсож буй BYD TI 7",
  },
  en: {
    headline: ["Electric and", "plug-in hybrid."],
    intro: "Sain Motors has been the official distributor of BYD electric and plug-in hybrid vehicles in Mongolia since 2025.",
    models: "BYD models",
    browse: "Explore models",
    photoAlt: "BYD TI 7 parked on a mountain trail",
  },
};

export function BydPage({ brand, locale }: { brand: InternalBrand; locale: Locale }) {
  const labels = copy[locale];
  const models = catalogModels.filter(model => model.brand === brand.slug);
  const links = models.map(model => ({ label: model.name, href: catalogCard(locale, model).href }));
  const featured = links.find(model => model.label === "TI 7");
  const showroom = { href: showroomHref(locale, brand.location, brand.slug), label: catalogCopy[locale].showroom };
  const photoPosition = brand.gallery?.find(photo => photo.key === heroKey)?.focus;
  // Keep links to the previous model sections working on the new model cards.
  const modelAnchors = Object.fromEntries(models.map(({ id }) => [id, id.slice("byd-".length)]));

  return <div className="byd-page">
    <BrandCatalogue brand={brand} locale={locale} models={models} modelAnchors={modelAnchors}
      modelsId={modelsId} modelsHeading={labels.models} introduction={
        <>
          <BrandRangeNavigation brand={brand} locale={locale} label={labels.models} models={links} showroom={showroom} />
          <BrandPhotoHero id="byd-brand-title" brandName={brand.name} headline={labels.headline} intro={labels.intro}
            photo={getPhoto(heroKey)} photoAlt={labels.photoAlt} photoPosition={photoPosition} strongShade
            modelLink={{ href: "#" + modelsId, label: labels.browse }} showroom={showroom}
            featured={featured && { href: featured.href, label: "BYD TI 7" }} />
        </>
      } />
    <BydFaq brand={brand} locale={locale} />
  </div>;
}
