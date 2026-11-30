import { brandPhone, ui } from "@/content";
import { brandCatalogueModels, catalogCard, catalogueModelPhoto } from "@/content/brochures";
import { catalogCopy } from "@/content/brochure-copy";
import type { InternalBrand } from "@/content/types";
import { localePath, type Locale } from "@/lib/i18n";
import { pageHref } from "@/lib/routes";
import { breadcrumbGraph } from "@/lib/structured-data";
import { BrochureModelGrid } from "./BrochureModelGrid";
import { Icon } from "./Icon";
import { JsonLd } from "./JsonLd";
import { PageBand } from "./PageBand";

export function BrandCatalogue({ brand, locale }: { brand: InternalBrand; locale: Locale }) {
  const copy = catalogCopy[locale];
  const index = pageHref(locale, "brands");
  const phone = brandPhone(brand);
  const group = {
    id: brand.slug,
    name: brand.name,
    models: brandCatalogueModels(brand.slug).map(model => ({
      ...catalogCard(locale, model),
      photo: catalogueModelPhoto(model),
      specification: [model.specifications?.engine, model.specifications?.drive].filter(Boolean).join(" · "),
    })),
  };

  return (
    <>
      <JsonLd data={breadcrumbGraph([
        { name: "Sain Motors", path: pageHref(locale, "home") },
        { name: ui.nav.brands[locale], path: index },
        { name: brand.name, path: localePath(locale, `brands/${brand.slug}`) },
      ])} />
      <PageBand locale={locale} title={brand.name} translate="no" crumbs={[{ href: index, label: ui.nav.brands[locale] }]} />
      <section className="container brochure-catalog" aria-labelledby="brand-models-heading" data-brand-catalogue={brand.slug}>
        <div className="brochure-catalog__heading">
          <h2 id="brand-models-heading">{copy.models}</h2>
          <p className="brochure-count">{copy.count(group.models.length)}</p>
        </div>
        <BrochureModelGrid group={group} locale={locale} headingLevel={3} />
        <a className="text-link" href={phone.href}>{copy.sales}<Icon name="phone" size={17} />{phone.display}</a>
      </section>
    </>
  );
}
