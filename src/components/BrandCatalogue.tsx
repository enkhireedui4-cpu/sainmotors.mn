import type { ReactNode } from "react";
import { brandPhone, getPhoto, ui } from "@/content";
import { brandCatalogueModels, catalogCard, catalogueModelPhoto, type CatalogModel, type CatalogPhoto } from "@/content/brochures";
import { catalogCopy, catalogModelTitle } from "@/content/brochure-copy";
import type { InternalBrand } from "@/content/types";
import { localePath, type Locale } from "@/lib/i18n";
import { pageHref, showroomHref } from "@/lib/routes";
import { BrandPhotoHero } from "./BrandPhotoHero";
import { BrandRangeNavigation } from "./BrandRangeNavigation";
import { breadcrumbGraph } from "@/lib/structured-data";
import { BrochureModelGrid, type BrochureGroup } from "./BrochureModelGrid";
import { Icon } from "./Icon";
import { JsonLd } from "./JsonLd";
import { PageBand } from "./PageBand";

type BrandCatalogueCard = BrochureGroup["models"][number] & { navigationLabel?: string };

const catalogue212Photos: Partial<Record<string, CatalogPhoto>> = {
  "212-full": { src: "/212-models/catalogue-longwind.webp", width: 1200, height: 604, layout: "cutout" },
  "212-adventurer": { src: "/212-models/catalogue-adventurer.webp", width: 1200, height: 629, layout: "cutout" },
  "212-pickup-diesel": { src: "/212-models/catalogue-pickup.webp", width: 1200, height: 545, layout: "cutout" },
  "212-highland": { src: "/212-models/catalogue-highland.webp", width: 1200, height: 629, layout: "cutout" },
};

export function BrandCatalogue({ brand, locale, introduction, modelsId = "brand-models", modelsHeading,
  models: catalogueModels = brandCatalogueModels(brand.slug), modelAnchors }: {
  brand: InternalBrand; locale: Locale; introduction?: ReactNode; modelsId?: string; modelsHeading?: string;
  models?: readonly CatalogModel[]; modelAnchors?: Readonly<Record<string, string>>;
}) {
  const copy = catalogCopy[locale];
  const index = pageHref(locale, "brands");
  const phone = brandPhone(brand);
  const models = catalogueModels
    .filter(model => model.id !== "212-standard" && model.id !== "212-t01-diesel")
    .map<BrandCatalogueCard>(model => {
      const card = {
        ...catalogCard(locale, model),
        photo: catalogue212Photos[model.id] ?? catalogueModelPhoto(model),
        anchor: modelAnchors?.[model.id],
      };
      if (model.id === "212-full") {
        return { ...card, name: "Longwind", trim: "Standard / Full", navigationLabel: "Longwind" };
      }
      return card;
    });
  const withPhoto = models.filter(model => model.image || model.photo);
  const withoutPhoto = models.filter(model => !model.image && !model.photo);
  const groups = [withPhoto, withoutPhoto].filter(cards => cards.length);
  const photo = brand.photo ?? brand.cardPhoto;
  const headline = brand.headline?.value[locale] ?? brand.cardCopy?.value[locale].split("\n")[0];
  const showroom = { href: showroomHref(locale, brand.location, brand.slug), label: copy.showroom };
  const standardHero = !introduction && photo && headline;
  const matchingPhoto = models.find(model => !model.trim && photo?.caption === catalogModelTitle(brand.name, model.name));

  return (
    <>
      <JsonLd data={breadcrumbGraph([
        { name: "Sain Motors", path: pageHref(locale, "home") },
        { name: ui.nav.brands[locale], path: index },
        { name: brand.name, path: localePath(locale, `brands/${brand.slug}`) },
      ])} />
      {introduction ?? (standardHero ? <>
        <BrandRangeNavigation brand={brand} locale={locale} label={`${brand.name} ${copy.models.toLowerCase()}`}
          models={models.map(model => ({
            label: model.navigationLabel ?? (model.trim && model.name === brand.name
              ? model.trim : [model.name, model.trim].filter(Boolean).join(" ")),
            href: model.href,
          }))}
          showroom={showroom} />
        <BrandPhotoHero id={brand.slug + "-brand-title"} brandName={brand.name} headline={headline}
          intro={brand.statement?.value[locale] ?? brand.teaser.value[locale]}
          photo={getPhoto(photo.key)} photoAlt={photo.alt[locale]} photoPosition={photo.focus} strongShade
          film={brand.slug === "212" ? {
            locale, src: "/video/hero/212-brand.mp4", poster: "/video/hero/212-brand-poster.webp", width: 1920, height: 824,
          } : undefined}
          modelLink={{ href: "#" + modelsId, label: locale === "mn" ? "Загварууд үзэх" : "Explore models" }}
          showroom={showroom} featured={matchingPhoto && photo.caption ? { href: matchingPhoto.href, label: photo.caption } : undefined} />
      </> : <PageBand className="brand-catalogue-hero" locale={locale} title={brand.name} translate="no" crumbs={[{ href: index, label: ui.nav.brands[locale] }]} />)}
      <section id={modelsId} tabIndex={-1} className="container brochure-catalog brand-catalogue"
        aria-labelledby={modelsId + "-heading"} data-brand-catalogue={brand.slug} data-mixed-media={groups.length > 1 || undefined}>
        <div className="brochure-catalog__heading">
          <h2 id={modelsId + "-heading"}>{modelsHeading ?? copy.models}</h2>
          <a className="brand-catalogue__sales" href={phone.href}>
            <Icon name="phone" size={17} />
            <span>{copy.sales}</span>
            <strong>{phone.display}</strong>
          </a>
        </div>
        {groups.map(cards => <BrochureModelGrid key={cards[0].id}
          group={{ id: brand.slug, name: brand.name, models: cards }} locale={locale} headingLevel={3} />)}
      </section>
    </>
  );
}
