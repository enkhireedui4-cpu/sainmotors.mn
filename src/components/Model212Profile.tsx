import Image from "next/image";
import Link from "next/link";
import { brandPhone, ui } from "@/content";
import { brochureDocuments, catalogBrochureHref, catalogModelPath } from "@/content/brochures";
import type { Model212 } from "@/content/terrain-212";
import type { Brand } from "@/content/types";
import { localePath, type Locale } from "@/lib/i18n";
import { pageHref, showroomHref } from "@/lib/routes";
import { breadcrumbGraph } from "@/lib/structured-data";
import { BrandSectionNav } from "./BrandSectionNav";
import { AitoVideo } from "./AitoVideo";
import { BestuneModelGallery } from "./BestuneModelGallery";
import { Icon } from "./Icon";
import { JsonLd } from "./JsonLd";
import { LongwindEnquiry, LongwindShowcase } from "./LongwindEquipment";
import { Model212Exterior } from "./Model212Exterior";
import { Model212Interior } from "./Model212Interior";
import { ModelEnquiry } from "./ModelEnquiry";
import "@/app/brands.css";
import styles from "./terrain-212.module.css";

const copy = {
  mn: {
    overview: "Тойм", exterior: "Гадна төрх", colours: "Гадна өнгө", interior: "Салон", gallery: "Зургийн цомог", interiorTitle: "Салон ба тав тух", specs: "Техникийн үзүүлэлт", sales: "Борлуулалт",
    drive: "Туршилтын жолоодлого", brochure: "PDF брошур үзэх", showroom: "Шоурум",
  },
  en: {
    overview: "Overview", exterior: "Exterior", colours: "Exterior colours", interior: "Interior", gallery: "Gallery", interiorTitle: "Cabin and comfort", specs: "Specifications", sales: "Sales",
    drive: "Book a test drive", brochure: "View PDF brochure", showroom: "Showroom",
  },
};

function Figures({ facts, locale, className }: { facts: Model212["facts"]; locale: Locale; className?: string }) {
  return <dl className={className}>
    {facts.map(({ label, value }) => <div key={label.en}>
      <dt>{label[locale]}</dt>
      <dd>{locale === "mn" ? value.replace(" mm", " мм").replace(" N·m", " Н·м").replace(" kW", " кВт") : value}</dd>
    </div>)}
  </dl>;
}

export function Model212Profile({ id, model, brand, locale }: { id: string; model: Model212; brand: Brand; locale: Locale }) {
  const text = copy[locale];
  const slug = model.slug;
  const isLongwind = slug === "longwind";
  const brochure = brochureDocuments[id] && catalogBrochureHref(locale, id);
  const brandPath = localePath(locale, "brands/212");
  const showroom = showroomHref(locale, brand.location, "212");
  const phone = brandPhone(brand);
  const specId = slug + "-specifications";
  const enquiryId = slug + "-enquiry";
  const initialTrim = id === "212-full" ? "full" : "standard";
  const enquiry = { id: enquiryId, brandName: brand.name, modelName: model.name, locale, phone, showroom: brand.location };
  const items = [
    { id: slug + "-overview", label: text.overview },
    ...(model.exterior ? [{ id: slug + "-exterior", label: text.exterior }] : []),
    ...(model.interior ? [{ id: slug + "-interior", label: text.interior }] : []),
    ...(model.gallery ? [{ id: slug + "-gallery", label: text.gallery }] : []),
    { id: specId, label: text.specs },
  ];

  return <article className={styles.profile} data-model={id} data-212-model={slug}>
    <JsonLd data={breadcrumbGraph([
      { name: "Sain Motors", path: pageHref(locale, "home") },
      { name: ui.nav.brands[locale], path: pageHref(locale, "brands") },
      { name: brand.name, path: brandPath },
      { name: model.name, path: localePath(locale, catalogModelPath(id)) },
    ])} />
    <header id={slug + "-overview"} className={styles.hero}>
      <div className={styles.heroVisual}>
        <Image src={model.hero.image.src} alt={model.hero.image.alt[locale]} fill sizes="100vw"
          loading="eager" fetchPriority="high" className={styles.heroImage}
          style={model.heroFocus ? { objectPosition: model.heroFocus } : undefined} />
        <div className={`container ${styles.heroContent}`}>
          <Link href={brandPath} className={styles.heroBack} prefetch={false}><Icon name="arrowLeft" size={16} />212</Link>
          <h1 translate="no">{model.name}</h1>
          <div className={styles.heroBar}>
            <p>{model.summary[locale]}</p>
            <div className="actions">
              <a href={`#${enquiryId}-test-drive`} className="button button--primary">{text.drive}<Icon name="arrowRight" size={17} /></a>
              {brochure && <a href={brochure} target="_blank" rel="noopener" className={`button button--outline ${styles.heroBrochure}`}>
                {text.brochure}<Icon name="arrowUpRight" size={16} />
              </a>}
            </div>
          </div>
        </div>
      </div>
      <div className={styles.strip}>
        <Figures facts={model.facts} locale={locale} className={`container ${styles.heroFacts}`} />
      </div>
    </header>
    <BrandSectionNav label={model.name} items={items} phone={phone} phoneLabel={text.sales} />

    {model.exterior && (isLongwind
      ? <LongwindShowcase locale={locale} initial={initialTrim} title={text.colours} finishes={model.exterior} />
      : <Model212Exterior id={slug + "-exterior"} title={text.colours} model={model.name} locale={locale} finishes={model.exterior} />)}
    {model.film && <section id={slug + "-film"} className={styles.filmSection} aria-labelledby={slug + "-film-title"}>
      <div className={`container ${styles.filmFrame}`}>
        <h2 id={slug + "-film-title"}>{model.film.title[locale]}</h2>
        <AitoVideo film={{ src: model.film.src, poster: model.film.poster, width: 1600, height: 900 }} labelledBy={slug + "-film-title"} />
      </div>
    </section>}
    {model.interior && <Model212Interior id={slug + "-interior"} title={text.interiorTitle} model={model.name}
      photos={model.interior} locale={locale} />}

    {model.gallery && <div className={styles.gallery}>
      <BestuneModelGallery id={slug + "-gallery"} locale={locale}
        photos={model.gallery.map(photo => ({ ...photo, alt: model.name + " · " + photo.alt[locale] }))} />
    </div>}
    <section id={specId} className={styles.specSection} aria-labelledby={specId + "-title"}>
      <div className={`container ${styles.specLayout}`}>
        <div className={styles.specIntro}>
          <h2 id={specId + "-title"}>{text.specs}</h2>
          <Link href={showroom} className={styles.specLink} prefetch={false}>{text.showroom}<Icon name="arrowUpRight" size={15} /></Link>
        </div>
        <div>
          <Figures facts={[...model.facts, ...model.specs.filter(item => !model.facts.some(fact => fact.label.en === item.label.en))]}
            locale={locale} className={styles.specFacts} />
        </div>
      </div>
    </section>
    {isLongwind ? <LongwindEnquiry {...enquiry} compact initial={initialTrim} /> : <ModelEnquiry {...enquiry} compact />}
  </article>;
}
