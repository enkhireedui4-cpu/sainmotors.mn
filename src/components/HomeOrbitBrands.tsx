import Link from "next/link";
import { catalogModels } from "@/content/brochures";
import type { Brand } from "@/content/types";
import { enquiryHref } from "@/lib/enquiries";
import type { Locale } from "@/lib/i18n";
import { brandHref, brochureBrandHref, pageHref } from "@/lib/routes";
import { BrandWordmark } from "./BrandWordmark";
import { Icon } from "./Icon";

const catalogueBrands = new Set(catalogModels.map(model => model.brand));

export function HomeOrbitBrands({ brands, locale }: { brands: Brand[]; locale: Locale }) {
  const heading = locale === "mn"
    ? `Бид дараах ${brands.length} автомашины брэндтэй хамтран ажилладаг.`
    : `We work with the following ${brands.length} automotive brands.`;

  return (
    <section id="home-brands" className="orbit-brands" aria-labelledby="orbit-brands-heading">
      <div className="orbit-brands__inner">
        <h2 id="orbit-brands-heading">{heading}</h2>
        <ul className="orbit-brands__list">
          {brands.map(brand => {
            const href = brandHref(locale, brand.slug) ?? (
              catalogueBrands.has(brand.slug)
                ? brochureBrandHref(locale, brand.slug)
                : enquiryHref(locale, "sales", brand.slug)
            );
            return (
              <li key={brand.slug}>
                <Link href={href} prefetch={false} aria-label={brand.name}>
                  <BrandWordmark brand={brand} locale={locale} className="orbit-brands__mark" />
                </Link>
              </li>
            );
          })}
        </ul>
        <Link className="button button--outline orbit-brands__all" href={pageHref(locale, "brands")} prefetch={false}>
          {locale === "mn" ? "Бүх брэнд харах" : "View all brands"}
          <Icon name="arrowRight" size={18} />
        </Link>
      </div>
    </section>
  );
}
