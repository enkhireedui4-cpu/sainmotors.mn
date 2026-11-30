import Link from "next/link";
import { brandPhone, getPhoto, ui } from "@/content";
import { brandCatalogueModels, catalogBrochureHref, catalogueModelPhoto, catalogModelHref } from "@/content/brochures";
import type { InternalBrand } from "@/content/types";
import { localePath, type Locale } from "@/lib/i18n";
import { pageHref } from "@/lib/routes";
import { breadcrumbGraph } from "@/lib/structured-data";
import { BrochureModelAction } from "./BrochureModelAction";
import { Icon } from "./Icon";
import { JsonLd } from "./JsonLd";
import styles from "./bestune-brand.module.css";

const cutouts: Partial<Record<string, { src: string; width: number; height: number }>> = {
  "bestune-t77": { src: "/bestune-showroom/t77.webp", width: 634, height: 307 },
  "bestune-t90": { src: "/bestune-showroom/t90.webp", width: 633, height: 329 },
  "bestune-t99": { src: "/bestune-showroom/t99.webp", width: 632, height: 299 },
  "bestune-b70": { src: "/bestune-t77/reference/b70.webp", width: 640, height: 427 },
};

const copy = {
  mn: {
    intro: "FAW группийн седан, SUV болон цахилгаан загваруудыг Сайн Моторс 2025 оноос албан ёсны эрхтэйгээр борлуулж байна.",
    lineup: "Загварууд",
    browse: "Загварууд үзэх",
    details: "Дэлгэрэнгүй",
    brochure: "Брошур",
    battery: "54 кВт·ц",
    showroom: "Шоурум үзэх",
  },
  en: {
    intro: "Sain Motors has sold FAW Group’s Bestune sedans, SUVs and electric vehicles as an authorised distributor since 2025.",
    lineup: "Models",
    browse: "Explore models",
    details: "View details",
    brochure: "Brochure",
    battery: "54 kWh",
    showroom: "View showroom",
  },
};

export function BestuneBrandProfile({ brand, locale }: { brand: InternalBrand; locale: Locale }) {
  const labels = copy[locale];
  const directory = pageHref(locale, "brands");
  const showroom = pageHref(locale, "locations") + (brand.location ? "#" + brand.location : "");
  const phone = brandPhone(brand);
  const photo = getPhoto("brand-bestune");
  const models = brandCatalogueModels(brand.slug);

  return (
    <article className={styles.page}>
      <JsonLd data={breadcrumbGraph([
        { name: "Sain Motors", path: pageHref(locale, "home") },
        { name: ui.nav.brands[locale], path: directory },
        { name: brand.name, path: localePath(locale, "brands/bestune") },
      ])} />
      <section className={styles.hero} aria-labelledby="bestune-title">
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.intro}>
            <Link href={directory} className={styles.back} prefetch={false}>
              <Icon name="arrowLeft" size={17} />{ui.nav.brands[locale]}
            </Link>
            <h1 id="bestune-title" translate="no">{brand.name}</h1>
            <p>{labels.intro}</p>
            <a className="button button--primary" href="#bestune-models">{labels.browse}<Icon name="arrowRight" size={17} /></a>
          </div>
          <div className={styles.banner}>
            <img src={photo.srcset[0][1]} srcSet={photo.srcset.map(([width, src]) => `${src} ${width}w`).join(", ")}
              sizes="(max-width: 740px) 90vw, 59vw" width={photo.width} height={photo.height}
              alt={brand.photo?.alt[locale] ?? brand.name} decoding="async" fetchPriority="high" />
          </div>
        </div>
      </section>
      <section id="bestune-models" className={styles.lineup} aria-labelledby="bestune-models-title" data-brand-catalogue="bestune">
        <div className="container">
          <h2 id="bestune-models-title">{labels.lineup}</h2>
          <ul role="list" className={styles.grid}>
            {models.map(model => {
              const image = cutouts[model.id] ?? catalogueModelPhoto(model);
              const { engine, drive } = model.specifications ?? {};
              const facts = [model.id === "bestune-nat" ? labels.battery : engine, drive, model.trim].filter(Boolean).join(" · ");
              return (
                <li key={model.id} className={styles.card} data-model={model.id}>
                  <div className={styles.media} data-layout={cutouts[model.id] ? "cutout" : "photo"}>
                    {image && <img src={image.src} width={image.width} height={image.height} alt="" loading="lazy" decoding="async" />}
                  </div>
                  <div className={styles.info}>
                    <h3 translate="no">{model.name}</h3>
                    <p>{facts}</p>
                  </div>
                  <div className={styles.actions}>
                    <BrochureModelAction href={catalogModelHref(locale, model)} locale={locale} model={model.name} label={labels.details}
                      className={styles.details} statusClassName={styles.status}>
                      <Icon name="arrowRight" size={15} />
                    </BrochureModelAction>
                    <a href={catalogBrochureHref(locale, model.id)} aria-label={`${labels.brochure} · ${model.name}`} target="_blank" rel="noopener">
                      {labels.brochure}<Icon name="arrowUpRight" size={14} />
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className={styles.contact}>
            <a href={phone.href} aria-label={`${ui.brand.sales[locale]} ${phone.display}`}><Icon name="phone" size={17} />{phone.display}</a>
            <Link href={showroom} prefetch={false}>{labels.showroom}<Icon name="arrowUpRight" size={17} /></Link>
          </div>
        </div>
      </section>
    </article>
  );
}
