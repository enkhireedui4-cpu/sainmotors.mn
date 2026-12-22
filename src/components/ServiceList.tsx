import Link from "next/link";
import { getBrands, getLocation, services, ui } from "@/content";
import { enquiryHref } from "@/lib/enquiries";
import { pageHref, showroomHref } from "@/lib/routes";
import { Icon } from "./Icon";
import type { Locale } from "@/lib/i18n";
import { draftAttr } from "@/lib/content-status";
import { workspaceEntry } from "@/lib/workspace-content";
import { formatPriceMnt } from "@/content/vehicle-prices";
import { WorkspaceGallery } from "./WorkspaceGallery";
import { WorkspaceVideo } from "./WorkspaceVideo";

const actions = {
  sales: { intent: "sales", label: ui.services.salesAction },
  financing: { intent: "finance", label: ui.services.financeAction },
  "after-sales": { intent: "service", label: ui.services.warrantyAction },
  repair: { intent: "service", label: ui.services.serviceAction },
} as const;

export function ServiceList({ locale, headingLevel = "h3" }: { locale: Locale; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  const brands = getBrands();
  return (
    <ul className="service-list">
      {services.map((service) => {
        const published = service.id === "financing" ? workspaceEntry("offer", service.id) : undefined;
        const title = published?.title?.[locale] ?? service.title[locale];
        const { intent, label } = actions[service.id];
        const actionHref = service.id === "sales" ? pageHref(locale, "brochures") : enquiryHref(locale, intent);
        return (
          <li key={service.id} id={`service-${service.id}`} className="service" tabIndex={-1} data-status={draftAttr(service)}>
            <Heading className="service__title">{title}</Heading>
            <div className="service__detail">
              <p>{published?.description?.[locale] ?? service.body[locale]}</p>
              {published?.priceMnt !== undefined && <p><data value={published.priceMnt}>{formatPriceMnt(published.priceMnt, locale)}</data></p>}
              {published?.image && <img src={published.image} alt={title} className="my-3 aspect-video w-full object-cover" loading="lazy" decoding="async" />}
              <WorkspaceGallery images={published?.gallery} title={title} />
              <WorkspaceVideo src={published?.video} title={title} poster={published?.image} />
              {published?.brochure && <a className="text-link service__action" href={published.brochure} target="_blank" rel="noopener">{locale === "mn" ? "PDF товхимол" : "PDF brochure"}</a>}
              <Link className="text-link service__action" href={actionHref} prefetch={false}>
                {label[locale]}<Icon name="chevronRight" size={18} />
              </Link>
              <dl className="service__facts">
                <div>
                  <dt>{ui.services.brands[locale]}</dt>
                  <dd className="service__brands">
                    {brands.filter(brand => service.brands.includes(brand.slug)).map(brand => (
                      <Link key={brand.slug} href={enquiryHref(locale, intent, brand.slug)} prefetch={false} translate="no">
                        {brand.name}<Icon name="chevronRight" size={13} />
                      </Link>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt>{ui.services.where[locale]}</dt>
                  <dd className="service__places">{service.locations ? service.locations.map(id => (
                    <Link key={id} className="service__place" href={showroomHref(locale, id)} prefetch={false}>
                      {getLocation(id).name[locale]}
                    </Link>
                  )) : ui.services.atShowroom[locale]}</dd>
                </div>
              </dl>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

