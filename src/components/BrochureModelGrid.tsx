import Link from "next/link";
import { catalogCopy, catalogModelTitle } from "@/content/brochure-copy";
import type { catalogCard } from "@/content/brochures";
import type { Locale } from "@/lib/i18n";
import { formatPriceMnt } from "@/content/vehicle-prices";
import { Icon } from "./Icon";
import { Image } from "./Image";
import { WorkspaceGallery } from "./WorkspaceGallery";
import { WorkspaceVideo } from "./WorkspaceVideo";

export type BrochureGroup = {
  id: string;
  name: string;
  models: readonly (ReturnType<typeof catalogCard> & { anchor?: string })[];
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
        const fullName = model.title ?? [title, model.trim].filter(Boolean).join(" ");
        const action = { model: copy.viewModel, manufacturer: copy.manufacturer, sales: copy.contactSales }[model.action];
        const pdfNote = "brochure-pdf-note-" + model.id;
        return (
          <li key={model.id} id={model.anchor ?? `model-${model.id}`} data-model={model.id} className={model.image || model.photo ? "brochure-card" : "brochure-card brochure-card--text"}>
            <Link className="brochure-card__main brochure-model-link" href={model.href} prefetch={false}
              aria-label={`${action} · ${fullName}`}>
              {model.image ? <div className="brochure-card__media" data-layout="photo">
                <img src={model.image} alt="" loading="lazy" decoding="async" />
              </div> : model.photo && <div className="brochure-card__media" data-layout={model.photo.layout}>
                <Image src={model.photo.src} width={model.photo.width} height={model.photo.height} alt="" />
              </div>}
              <div className="brochure-card__body">
                <div className="brochure-card__details">
                  <Heading translate={model.title ? undefined : "no"}>{model.title ?? model.name}</Heading>
                  {model.trim && <p translate="no">{model.trim}</p>}
                  {model.specification && <p translate="no">{model.specification}</p>}
                  {model.description && <p>{model.description}</p>}
                  {model.priceMnt !== undefined && <p><data value={model.priceMnt}>{formatPriceMnt(model.priceMnt, locale)}</data></p>}
                </div>
                <span className="button button--primary brochure-card__cta">
                  <span>{action}</span><Icon name={model.action === "manufacturer" ? "arrowUpRight" : "arrowRight"} size={14} />
                </span>
              </div>
            </Link>
            <WorkspaceGallery images={model.gallery} title={fullName} />
            <WorkspaceVideo src={model.video} title={fullName} poster={model.image ?? model.photo?.src} />
            {model.brochureHref && <a className="brochure-card__pdf" href={model.brochureHref} target="_blank" rel="noopener"
              aria-label={`${copy.pdfBrochure} · ${fullName}`} aria-describedby={pdfNote}>
              <Icon name="document" size={18} /><span>{copy.pdfBrochure}</span><Icon name="arrowUpRight" size={14} />
              <span id={pdfNote} className="sr-only">{copy.opensInNewTab}</span>
            </a>}
          </li>
        );
      })}
    </ul>
  );
}
