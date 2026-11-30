import Image from "next/image";
import Link from "next/link";
import { brandPhone } from "@/content";
import { bestuneMeasure, type BestuneEquipmentValue, type BestuneMeasure, type BestuneSuvData } from "@/content/bestune-suv";
import { brandCatalogueModels, catalogBrochureHref, catalogModelHref, type CatalogModel } from "@/content/brochures";
import type { Brand } from "@/content/types";
import { localePath, type Locale } from "@/lib/i18n";
import { BestuneModelEnquiry } from "./BestuneModelEnquiry";
import { BestuneModelGallery } from "./BestuneModelGallery";
import { BestuneModelNavigation } from "./BestuneModelNavigation";
import { BrochureModelAction } from "./BrochureModelAction";
import { Icon } from "./Icon";
import { VehiclePricing } from "./VehiclePricing";
import shared from "./bestune-t77.module.css";
import styles from "./bestune-suv.module.css";

const copy = {
  mn: {
    range: "BESTUNE загварууд",
    testDrive: "Туршилтын жолоодлого",
    brochure: "Брошур үзэх",
    enquiry: "Лавлагаа",
    nav: (name: string) => `${name} хуудасны хэсгүүд`,
    overview: "Тойм",
    exterior: "Гадна хийц",
    colours: "Брошурт танилцуулсан өнгөнүүд",
    colourNote: "Бэлэн өнгө, тоноглолыг шоурумаас лавлаарай.",
    interior: "Салон",
    performance: "Хөдөлгүүр, явалт",
    safety: "Аюулгүй байдал",
    specs: "Техникийн үзүүлэлт",
    dimensions: "Хэмжээс ба багтаамж",
    equipment: "Тоноглол",
    equipped: "Бий",
    unavailable: "—",
    gallery: "Зургийн цомог",
    related: "Бусад BESTUNE загвар",
  },
  en: {
    range: "BESTUNE models",
    testDrive: "Request a test drive",
    brochure: "View brochure",
    enquiry: "Enquiry",
    nav: (name: string) => `${name} page sections`,
    overview: "Overview",
    exterior: "Exterior",
    colours: "Colours shown in the brochure",
    colourNote: "Check current colours and equipment with the showroom.",
    interior: "Cabin",
    performance: "Performance",
    safety: "Safety",
    specs: "Specifications",
    dimensions: "Dimensions and capacity",
    equipment: "Equipment",
    equipped: "Included",
    unavailable: "—",
    gallery: "Photo gallery",
    related: "Other BESTUNE models",
  },
};
const sections = ["overview", "exterior", "interior", "performance", "safety", "specs", "gallery", "enquiry"] as const;

function Measures({ measures, locale, className }: {
  measures: readonly BestuneMeasure[]; locale: Locale; className: string;
}) {
  return <dl className={className}>
    {measures.map(measure => {
      const { label, number, unit } = bestuneMeasure(measure, locale);
      return <div key={label}><dt>{label}</dt><dd>{number}{unit && <> <span>{unit}</span></>}</dd></div>;
    })}
  </dl>;
}

export function BestuneSuvProfile({ brand, model, locale, showroom, data }: {
  brand: Brand; model: CatalogModel; locale: Locale; showroom: string; data: BestuneSuvData;
}) {
  const { slug, description, photos, equipment, reference } = data;
  const story = data.story[locale];
  const labels = copy[locale];
  const phone = brandPhone(brand);
  const range = localePath(locale, "brands/bestune");
  const brochure = catalogBrochureHref(locale, model.id);
  const related = brandCatalogueModels(brand.slug).filter(item => data.related.includes(item.name));
  const sectionId = (name: string) => slug + "-" + name;
  const equipmentValue = (value: BestuneEquipmentValue) => {
    if (typeof value !== "boolean") return value[locale];
    return value ? labels.equipped : labels.unavailable;
  };

  return <article {...{ ["data-bestune-" + slug]: "" }} className={styles.page}>
    <BestuneModelNavigation brand={brand} modelId={model.id} locale={locale} showroom={showroom} />
    <section className={styles.stage} aria-labelledby={sectionId("title")}>
      <div className={`container ${styles.hero}`}>
        <div className={styles.heroCopy}>
          <Link href={range} className={shared.back} prefetch={false}><Icon name="arrowLeft" size={16} />{labels.range}</Link>
          <div className={shared.identity}>
            <h1 id={sectionId("title")} translate="no"><span>{brand.name}</span> {model.name}</h1>
            <p>{description[locale]}</p>
          </div>
          <div className={shared.actions}>
            <a href={"#" + sectionId("enquiry")} className="button button--primary">{labels.testDrive}<Icon name="arrowRight" size={17} /></a>
            <a href={brochure} className={shared.specLink} target="_blank" rel="noopener">{labels.brochure}<Icon name="arrowUpRight" size={16} /></a>
          </div>
        </div>
        <Image {...photos.hero} className={styles.cover} alt={photos.hero.alt[locale]} fetchPriority="high" />
        <Measures measures={data.highlights} locale={locale} className={styles.highlight} />
      </div>
    </section>
    <VehiclePricing locale={locale} phone={phone} enquiryHref={"#" + sectionId("enquiry")} />
    <nav className={shared.sectionNav} aria-label={labels.nav(model.name)}>
      <div className="container">{sections.map(section => <a key={section} href={"#" + sectionId(section)}>{labels[section]}</a>)}</div>
    </nav>
    <section id={sectionId("overview")} className={styles.surface} aria-labelledby={sectionId("overview-title")}>
      <div className={`container ${styles.split}`}>
        <div className={styles.story}>
          <h2 id={sectionId("overview-title")}>{story.overviewTitle}</h2>
          <p>{story.overviewText}</p>
          <h3>{labels.colours}</h3>
          <ul className={styles.swatches} role="list">
            {data.colours.map(({ name, hex }) => <li key={name.en}>
              <span style={{ backgroundColor: hex }} aria-hidden="true" />{name[locale]}
            </li>)}
          </ul>
          <p className={styles.note}>{labels.colourNote}</p>
        </div>
        <Image {...photos.profile} className={styles.profile} alt={photos.profile.alt[locale]} loading="lazy" />
      </div>
    </section>
    <section id={sectionId("exterior")} className={`container ${styles.section}`} aria-labelledby={sectionId("exterior-title")}>
      <div className={styles.sectionIntro}>
        <h2 id={sectionId("exterior-title")}>{story.exteriorTitle}</h2>
        <p>{story.exteriorText}</p>
      </div>
      <Image {...photos.exterior} className={styles.exterior} alt={photos.exterior.alt[locale]} loading="lazy" />
    </section>
    <section id={sectionId("interior")} className={styles.dark} aria-labelledby={sectionId("interior-title")}>
      <div className={`container ${styles.section}`}>
        <div className={styles.sectionIntro}>
          <h2 id={sectionId("interior-title")}>{story.interiorTitle}</h2>
          <p>{story.interiorText}</p>
        </div>
        <div className={styles.cabin}>
          {photos.cabin.map(photo => <Image key={photo.src} {...photo} alt={photo.alt[locale]} loading="lazy" />)}
        </div>
      </div>
    </section>
    <section id={sectionId("performance")} className={`container ${styles.split} ${styles.section}`} aria-labelledby={sectionId("performance-title")}>
      <div className={styles.story}>
        <h2 id={sectionId("performance-title")}>{story.performanceTitle}</h2>
        <p>{story.performanceText}</p>
        <Measures measures={data.drivingFacts} locale={locale} className={styles.rows} />
      </div>
      <Image {...photos.road} className={styles.road} alt={photos.road.alt[locale]} loading="lazy" />
    </section>
    <section id={sectionId("safety")} className={styles.surface} aria-labelledby={sectionId("safety-title")}>
      <div className={`container ${styles.split} ${styles.safety}`}>
        <h2 id={sectionId("safety-title")}>{story.safetyTitle}</h2>
        <div><p>{story.safetyText}</p><p>{story.safetyExtra}</p></div>
      </div>
    </section>
    <section id={sectionId("specs")} className={`container ${styles.section}`} aria-labelledby={sectionId("specs-title")}>
      <div className={styles.specHeader}>
        <h2 id={sectionId("specs-title")} className="sr-only">{labels.specs}</h2>
        <a href={brochure} className="text-link" target="_blank" rel="noopener">{labels.brochure}<Icon name="arrowUpRight" size={16} /></a>
      </div>
      <div className={styles.specGrid}>
        <div><h3>{labels.dimensions}</h3><Measures measures={data.dimensions} locale={locale} className={styles.rows} /></div>
        <div><h3>{labels.performance}</h3><Measures measures={data.performance} locale={locale} className={styles.rows} /></div>
      </div>
      <h3 id={sectionId("equipment")} className={styles.comparison}>{equipment.title[locale]}</h3>
      <table className={styles.table} aria-labelledby={sectionId("equipment")}>
        <thead><tr><th scope="col">{labels.equipment}</th>{equipment.columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
        <tbody>{equipment.rows.map(([name, ...values]) => <tr key={name.en}>
          <th scope="row">{name[locale]}</th>
          {values.map((value, index) => <td key={equipment.columns[index]}>{equipmentValue(value)}</td>)}
        </tr>)}</tbody>
      </table>
      <details className={styles.reference}>
        <summary>{reference.title[locale]}</summary>
        <p>{reference.summary[locale]}</p>
        <a href={reference.url} className="text-link" target="_blank" rel="noopener">{reference.name}<Icon name="arrowUpRight" size={16} /></a>
      </details>
    </section>
    <BestuneModelGallery id={sectionId("gallery")} locale={locale} photos={photos.gallery.map(photo => ({ ...photo, alt: photo.alt[locale] }))} />
    <p className={`container ${styles.credit}`}><a href={reference.url} target="_blank" rel="noopener">{reference.credit[locale]}</a></p>
    <section className={styles.surface} aria-labelledby={sectionId("related")}>
      <div className={`container ${styles.related}`}>
        <h2 id={sectionId("related")}>{labels.related}</h2>
        <ul role="list">{related.map(item => <li key={item.id}>
          <BrochureModelAction href={catalogModelHref(locale, item)} locale={locale} className={styles.relatedAction} label={item.name}>
            <Icon name="arrowRight" size={17} />
          </BrochureModelAction>
        </li>)}</ul>
      </div>
    </section>
    <BestuneModelEnquiry id={sectionId("enquiry")} modelName={model.name} locale={locale} phone={phone} showroom={brand.location} />
  </article>;
}
