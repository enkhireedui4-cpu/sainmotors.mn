import Image from "next/image";
import { brandPhone } from "@/content";
import { bestuneMeasure, type BestuneEquipmentValue, type BestuneMeasure, type BestuneSuvData } from "@/content/bestune-suv";
import { brandCatalogueModels, catalogBrochureHref, type CatalogModel } from "@/content/brochures";
import type { Brand } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { workspaceEntry, workspaceVideo } from "@/lib/workspace-content";
import { BestuneModelColourPreview } from "./BestuneModelColourPreview";
import { ModelEnquiry } from "./ModelEnquiry";
import { BestuneModelGallery } from "./BestuneModelGallery";
import { BestuneModelHero } from "./BestuneModelHero";
import { BestuneModelNavigation } from "./BestuneModelNavigation";
import { BestuneRelatedModels } from "./BestuneRelatedModels";
import { Icon } from "./Icon";
import { VehiclePricing } from "./VehiclePricing";
import { WorkspaceGallery } from "./WorkspaceGallery";
import shared from "./bestune-t77.module.css";
import styles from "./bestune-suv.module.css";

const copy = {
  mn: {
    brochure: "Брошур үзэх",
    enquiry: "Лавлагаа",
    nav: (name: string) => `${name} хуудасны хэсгүүд`,
    overview: "Тойм",
    exterior: "Гадна хийц",
    colours: "Өнгөнүүд",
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
  },
  en: {
    brochure: "View brochure",
    enquiry: "Enquiry",
    nav: (name: string) => `${name} page sections`,
    overview: "Overview",
    exterior: "Exterior",
    colours: "Colours",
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
  },
};
const sections = ["overview", "colours", "exterior", "interior", "performance", "safety", "specs", "gallery", "enquiry"] as const;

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
  const { slug, description, photos, equipment, wordmark, film } = data;
  const story = data.story[locale];
  const labels = copy[locale];
  const phone = brandPhone(brand);
  const published = workspaceEntry("model", model.id);
  const name = published?.title?.[locale] ?? model.name;
  const video = workspaceVideo(published?.video, film?.src);
  const brochure = published?.brochure ?? catalogBrochureHref(locale, model.id);
  const related = brandCatalogueModels(brand.slug).filter(item => data.related.includes(item.name));
  const hasColourPreview = data.colours.some(colour => colour.photo);
  const navigation = sections.filter(section => (section !== "colours" || hasColourPreview) && (section !== "gallery" || published?.gallery?.length !== 0));
  const sectionId = (name: string) => slug + "-" + name;
  const equipmentValue = (value: BestuneEquipmentValue) => {
    if (typeof value !== "boolean") return value[locale];
    return value ? labels.equipped : labels.unavailable;
  };

  return <article {...{ ["data-bestune-" + slug]: "" }} className={styles.page}>
    <BestuneModelNavigation brand={brand} modelId={model.id} locale={locale} showroom={showroom} />
    <BestuneModelHero brand={brand} modelName={name} slug={slug} locale={locale} description={published?.description?.[locale] ?? description[locale]}
      specsId={sectionId("specs")} cover={{ ...photos.hero, src: published?.image ?? photos.hero.src, alt: photos.hero.alt[locale] }}
      film={video ? { src: video, width: film?.width ?? 1280, height: film?.height ?? 720, label: film?.label[locale] ?? name } : undefined} wordmark={wordmark}
      highlights={data.highlights.map(measure => bestuneMeasure(measure, locale))} />
    <VehiclePricing locale={locale} phone={phone} enquiryHref={"#" + sectionId("enquiry")} />
    <nav className={shared.sectionNav} aria-label={labels.nav(model.name)}>
      <div className="container">{navigation.map(section => <a key={section} href={"#" + sectionId(section)}>{labels[section]}</a>)}</div>
    </nav>
    <section id={sectionId("overview")} className={styles.surface} aria-labelledby={sectionId("overview-title")}>
      <div className={`container ${styles.split}`}>
        <div className={styles.story}>
          <h2 id={sectionId("overview-title")}>{story.overviewTitle}</h2>
          <p>{story.overviewText}</p>
          {data.colours.length > 0 && !hasColourPreview && <>
            <h3>{labels.colours}</h3>
            <ul className={styles.swatches} role="list">
              {data.colours.map(({ name, hex }) => <li key={name.en}>
                <span style={{ backgroundColor: hex }} aria-hidden="true" />{name[locale]}
              </li>)}
            </ul>
            <p className={styles.note}>{labels.colourNote}</p>
          </>}
        </div>
        <Image {...photos.profile} className={styles.profile} alt={photos.profile.alt[locale]} loading="lazy" />
      </div>
    </section>
    {hasColourPreview && <BestuneModelColourPreview id={sectionId("colours")} colours={data.colours} fallback={photos.profile} locale={locale} />}
    <section id={sectionId("exterior")} className={`container ${styles.section} ${styles.exteriorSection}`} aria-labelledby={sectionId("exterior-title")}>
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
        <h2 id={sectionId("specs-title")}>{labels.specs}</h2>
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
    </section>
    {published?.gallery === undefined ? <BestuneModelGallery id={sectionId("gallery")} locale={locale} photos={photos.gallery.map(photo => ({ ...photo, alt: photo.alt[locale] }))} />
      : published.gallery.length > 0 && <section id={sectionId("gallery")} className="container"><h2>{labels.gallery}</h2><WorkspaceGallery images={published.gallery} title={name} /></section>}
    <BestuneRelatedModels id={sectionId("related")} locale={locale} models={related} />
    <ModelEnquiry id={sectionId("enquiry")} brandName="BESTUNE" modelName={model.name} locale={locale} phone={phone} showroom={brand.location} />
  </article>;
}
