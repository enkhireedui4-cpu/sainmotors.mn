import { brandPhone } from "@/content";
import { catalogBrochureHref, type CatalogModel } from "@/content/brochures";
import { brandCatalogueCopy, catalogCopy } from "@/content/brochure-copy";
import type { Brand } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { BestuneT77FeatureSections, BestuneT77Support } from "./BestuneT77Details";
import { BestuneModelEnquiry } from "./BestuneModelEnquiry";
import { BestuneModelNavigation } from "./BestuneModelNavigation";
import { BestuneModelHero } from "./BestuneModelHero";
import { BestuneT77Colors, BestuneT77Gallery } from "./BestuneT77Media";
import { Icon } from "./Icon";
import { VehiclePricing } from "./VehiclePricing";
import profile from "./bestune-suv.module.css";
import styles from "./bestune-t77.module.css";

// Film, poster and detail photographs from the Kngloo Bestune T77 reference.
export const t77Poster = { src: "/bestune-t77/poster.webp", width: 900, height: 550 };

const content = {
  mn: {
    intro: "Хотын хэрэглээнд зориулсан компакт SUV.",
    trim: "Хувилбар",
    film: "BESTUNE T77 танилцуулга видео",
    overview: "BESTUNE T77-ийн тухай",
    description: "T77 нь өнцөглөг кузов, уужим салон, жолоочид ойрхон байрласан удирдлагатай, хотын өдөр тутмын хэрэглээнд зориулсан SUV юм.",
    sections: [["colors", "Өнгө"], ["exterior", "Гадна хийц"], ["interior", "Салон"], ["technology", "Технологи"], ["specifications", "Үзүүлэлт"], ["gallery", "Зургийн цомог"], ["support", "Үйлчилгээ"], ["enquiry", "Лавлагаа"]],
  },
  en: {
    intro: "A compact SUV for everyday city driving.",
    trim: "Trim",
    film: "BESTUNE T77 introduction video",
    overview: "About the BESTUNE T77",
    description: "The T77 is an everyday SUV with angular bodywork, a spacious cabin and controls that are easy to reach from the driver’s seat.",
    sections: [["colors", "Colours"], ["exterior", "Exterior"], ["interior", "Cabin"], ["technology", "Technology"], ["specifications", "Specifications"], ["gallery", "Gallery"], ["support", "Support"], ["enquiry", "Enquiry"]],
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
  const brochure = catalogBrochureHref(locale, model.id);
  const facts = [
    { label: labels.engine, value: model.specifications?.engine },
    { label: labels.drive, value: model.specifications?.drive },
    { label: copy.trim, value: model.trim },
  ];

  return <article data-bestune-t77 className={profile.page}>
    <BestuneModelNavigation brand={brand} modelId={model.id} locale={locale} showroom={showroom} />
    <BestuneModelHero brand={brand} modelName={model.name} slug="t77" locale={locale} description={copy.intro}
      specsId="t77-specifications" testDriveHref="#t77-enquiry-test-drive" cover={{ ...t77Poster, alt: brand.name + " " + model.name }}
      film={{ src: "/bestune-t77/film.mp4", width: 1280, height: 720, label: copy.film }}
      highlights={facts.flatMap(({ label, value }) => value ? [{ label, number: value }] : [])} />
    <VehiclePricing locale={locale} phone={phone} enquiryHref="#t77-enquiry-quote" />
    <nav className={styles.sectionNav} aria-label={locale === "mn" ? "T77 хуудасны хэсгүүд" : "T77 page sections"}>
      <div className="container">{copy.sections.map(([id, label]) => <a key={id} href={"#t77-" + id}>{label}</a>)}</div>
    </nav>
    <section className={`container ${styles.section} ${styles.overview}`} aria-labelledby="t77-overview">
      <h2 id="t77-overview">{copy.overview}</h2><p className="lead">{copy.description}</p>
    </section>
    <BestuneT77Colors locale={locale} />
    <BestuneT77FeatureSections locale={locale} />
    <section id="t77-specifications" className={`container ${styles.specifications}`} aria-labelledby="t77-specifications-title">
      <div className={profile.specHeader}>
        <h2 id="t77-specifications-title">{locale === "mn" ? "Luxury хувилбар" : "Luxury version"}</h2>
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
