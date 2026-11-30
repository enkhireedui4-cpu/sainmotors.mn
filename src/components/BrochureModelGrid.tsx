import Link from "next/link";
import { catalogCopy, catalogModelTitle } from "@/content/brochure-copy";
import type { catalogCard } from "@/content/brochures";
import type { Locale } from "@/lib/i18n";
import { BrochureModelAction } from "./BrochureModelAction";

export type BrochureGroup = {
  id: string;
  name: string;
  models: readonly (ReturnType<typeof catalogCard> & { specification?: string })[];
};

export function BrochureModelGrid({ group, locale, headingLevel = 4 }: {
  group: BrochureGroup;
  locale: Locale;
  headingLevel?: 3 | 4;
}) {
  const copy = catalogCopy[locale];
  const Heading = headingLevel === 3 ? "h3" : "h4";
  return (
    <ul className="brochure-grid" role="list">
      {group.models.map(model => {
        const title = catalogModelTitle(group.name, model.name);
        const fullName = [title, model.trim].filter(Boolean).join(" ");
        const photo = model.photo ? (
          <img src={model.photo.src} width={model.photo.width} height={model.photo.height} alt="" loading="lazy" decoding="async" />
        ) : null;
        return (
          <li key={model.id} className="brochure-card">
            <div className="brochure-card__media">
              {photo && model.galleryHref ? (
                <Link className="brochure-card__media-link" href={model.galleryHref} prefetch={false}
                  aria-label={copy.gallery + " · " + fullName} title={copy.gallery}>{photo}</Link>
              ) : photo}
            </div>
            <div className="brochure-card__body">
              <Heading translate="no">{model.name}</Heading>
              {model.trim && <p translate="no">{model.trim}</p>}
              {model.specification && <p translate="no">{model.specification}</p>}
              <div className="brochure-card__actions">
                <a className="button button--primary" href={model.brochureHref} target={model.opensPdf ? "_blank" : undefined}
                  rel={model.opensPdf ? "noopener" : undefined} aria-label={copy.viewBrochure + " · " + fullName}>
                  {copy.viewBrochure}
                  {model.opensPdf && <span aria-hidden="true">↗</span>}
                </a>
                <BrochureModelAction className="button button--outline brochure-model-link" locale={locale} href={model.modelHref} model={fullName} />
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
