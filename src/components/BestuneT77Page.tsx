import Link from "next/link";
import { brandPhone } from "@/content";
import { catalogBrochureHref, type CatalogModel } from "@/content/brochures";
import { brandCatalogueCopy, catalogCopy } from "@/content/brochure-copy";
import type { Brand } from "@/content/types";
import { localePath, type Locale } from "@/lib/i18n";
import { BestuneT77FeatureSections, BestuneT77MarketSpecifications, BestuneT77PriceReference, BestuneT77Support } from "./BestuneT77Details";
import { BestuneModelEnquiry } from "./BestuneModelEnquiry";
import { BestuneModelNavigation } from "./BestuneModelNavigation";
import { BestuneT77Film } from "./BestuneT77Film";
import { BestuneT77Colors, BestuneT77Gallery } from "./BestuneT77Media";
import { Icon } from "./Icon";
import { VehiclePricing } from "./VehiclePricing";
import styles from "./bestune-t77.module.css";

// Film, poster and detail photographs from the Kngloo Bestune T77 reference.
export const t77Poster = { src: "/bestune-t77/poster.webp", width: 900, height: 550 };

const content = {
  mn: {
    range: "BESTUNE загварууд",
    intro: "Хотын хэрэглээнд зориулсан компакт SUV.",
    drive: "Туршилтын жолоодлого",
    trim: "Хувилбар",
    film: "BESTUNE T77 танилцуулга видео",
    overview: "BESTUNE T77-ийн тухай",
    description: "T77 нь өнцөглөг кузов, уужим салон, жолоочид ойрхон байрласан удирдлагатай, хотын өдөр тутмын хэрэглээнд зориулсан SUV юм.",
    sections: [["colors", "Өнгө"], ["exterior", "Гадна хийц"], ["interior", "Салон"], ["technology", "Технологи"], ["versions", "Хувилбарууд"], ["specifications", "Үзүүлэлт"], ["gallery", "Зургийн цомог"], ["support", "Үйлчилгээ"], ["enquiry", "Лавлагаа"]],
  },
  en: {
    range: "BESTUNE models",
    intro: "A compact SUV for everyday city driving.",
    drive: "Request a test drive",
    trim: "Trim",
    film: "BESTUNE T77 introduction video",
    overview: "About the BESTUNE T77",
    description: "The T77 is an everyday SUV with angular bodywork, a spacious cabin and controls that are easy to reach from the driver’s seat.",
    sections: [["colors", "Colours"], ["exterior", "Exterior"], ["interior", "Cabin"], ["technology", "Technology"], ["versions", "Versions"], ["specifications", "Specifications"], ["gallery", "Gallery"], ["support", "Support"], ["enquiry", "Enquiry"]],
  },
};

export function BestuneT77Page({ brand, model, locale, showroom, gallery }: {
  brand: Brand;
  model: CatalogModel;
  locale: Locale;
  showroom: string;
  gallery: readonly { src: string; width: number; height: number }[];
}) {
  const copy = content[locale];
  const labels = brandCatalogueCopy[locale];
  const catalogue = catalogCopy[locale];
  const phone = brandPhone(brand);
  const range = localePath(locale, "brands/bestune");
  const brochure = catalogBrochureHref(locale, model.id);
  const facts = [
    { label: labels.engine, value: model.specifications?.engine },
    { label: labels.drive, value: model.specifications?.drive },
    { label: copy.trim, value: model.trim },
  ];

  return <article data-bestune-t77>
    <BestuneModelNavigation brand={brand} modelId={model.id} locale={locale} showroom={showroom} />
    <section className={styles.stage} aria-labelledby="t77-title">
      <div className={`container ${styles.hero}`}>
        <div className={styles.intro}>
          <Link href={range} className={styles.back} prefetch={false}>
            <Icon name="arrowLeft" size={16} />{copy.range}
          </Link>
          <div className={styles.identity}>
            <h1 id="t77-title" translate="no"><span>{brand.name}</span> {model.name}</h1>
            <p>{copy.intro}</p>
            <div className={styles.actions}>
              <a href="#t77-enquiry" className="button button--primary">{copy.drive}<Icon name="arrowRight" size={17} /></a>
              <a href="#t77-versions" className={styles.specLink}>{locale === "mn" ? "Хувилбарууд" : "Versions"}<Icon name="arrowRight" size={17} /></a>
            </div>
          </div>
        </div>
        <BestuneT77Film label={copy.film} locale={locale} className={styles.film} />
      </div>
    </section>
    <VehiclePricing locale={locale} phone={phone} enquiryHref="#t77-enquiry" />
    <BestuneT77PriceReference locale={locale} />
    <nav className={styles.sectionNav} aria-label={locale === "mn" ? "T77 хуудасны хэсгүүд" : "T77 page sections"}>
      <div className="container">{copy.sections.map(([id, label]) => <a key={id} href={"#t77-" + id}>{label}</a>)}</div>
    </nav>
    <section className={`container ${styles.section} ${styles.overview}`} aria-labelledby="t77-overview">
      <h2 id="t77-overview">{copy.overview}</h2><p className="lead">{copy.description}</p>
    </section>
    <BestuneT77Colors locale={locale} />
    <BestuneT77FeatureSections locale={locale} />
    <BestuneT77MarketSpecifications locale={locale} />
    <section id="t77-specifications" className={`container ${styles.specifications}`} aria-labelledby="t77-specifications-title">
      <div className={styles.sectionHeading}>
        <h2 id="t77-specifications-title">{locale === "mn" ? "Монголын Luxury хувилбар" : "Luxury version in Mongolia"}</h2>
        <a href={brochure} target="_blank" rel="noopener" className="text-link">
          {catalogue.viewBrochure}<Icon name="arrowUpRight" size={17} />
        </a>
      </div>
      <dl className={styles.facts}>
        {facts.map(({ label, value }) => value && <div key={label}>
          <dt>{label}</dt><dd translate="no">{value}</dd>
        </div>)}
      </dl>
    </section>
    <BestuneT77Gallery locale={locale} localPhotos={gallery} />
    <BestuneT77Support locale={locale} showroom={showroom} brochure={brochure} phoneHref={phone.href} />
    <BestuneModelEnquiry id="t77-enquiry" modelName={model.name} locale={locale} phone={phone} showroom={brand.location} />
  </article>;
}
