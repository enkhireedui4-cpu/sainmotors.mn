import Link from "next/link";
import { getBrands } from "@/content";
import { brandCatalogueModels } from "@/content/brochures";
import { brandCatalogueCopy } from "@/content/brochure-copy";
import { localePath, type Locale } from "@/lib/i18n";
import { brandHref, isExternal } from "@/lib/routes";
import { BrandWordmark } from "./BrandWordmark";
import { Icon } from "./Icon";

const actions = {
  mn: { official: "Албан ёсны сайт", details: "Брэндтэй танилцах" },
  en: { official: "Official website", details: "Explore the brand" },
};

export function BrandPortfolio({ locale }: { locale: Locale }) {
  const labels = brandCatalogueCopy[locale];
  return (
    <ul className="discovery-grid" id="brand-results" data-brand-directory>
      {getBrands().map(brand => {
        const description = brand.directoryIntro ?? brand.teaser;
        const href = brandHref(locale, brand.slug) ?? (
          brandCatalogueModels(brand.slug).length ? localePath(locale, `brands/${brand.slug}`) : undefined
        );
        const external = href !== undefined && isExternal(href);
        const nameId = `discover-${brand.slug}-name`;
        const actionId = `discover-${brand.slug}-action`;
        const introduction = <>
          <div className="discovery-card__identity">
            <BrandWordmark brand={brand} locale={locale} />
          </div>
          <h2 id={nameId} translate="no">{brand.name}</h2>
          {description && <p data-status={description.status}>{description.value[locale]}</p>}
        </>;
        return (
          <li className="discovery-card" key={brand.slug}>
            {href ? (
              <Link className="discovery-card__body" href={href} prefetch={false} aria-labelledby={`${nameId} ${actionId}`}>
                {introduction}
                <span id={actionId} className="discovery-card__action">
                  {external ? actions[locale].official : brand.slug === "hongqi" ? actions[locale].details : labels.view}
                  <Icon name={external ? "arrowUpRight" : "arrowRight"} size={17} />
                </span>
              </Link>
            ) : <div className="discovery-card__body">{introduction}<small className="discovery-card__status">{labels.coming}</small></div>}
          </li>
        );
      })}
    </ul>
  );
}
