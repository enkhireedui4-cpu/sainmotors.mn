import Image from "next/image";
import Link from "next/link";
import { brandPhone, ui } from "@/content";
import { brochureDocuments, catalogBrochureHref, catalogModelPath } from "@/content/brochures";
import { longwindSections } from "@/content/longwind-2026";
import type { Model212 } from "@/content/terrain-212";
import { terrain212Photos } from "@/content/terrain-212-photos";
import type { Brand } from "@/content/types";
import { localePath, type Locale } from "@/lib/i18n";
import { pageHref, showroomHref } from "@/lib/routes";
import { breadcrumbGraph } from "@/lib/structured-data";
import { AitoVideo } from "./AitoVideo";
import { BestuneModelGallery } from "./BestuneModelGallery";
import { Icon } from "./Icon";
import { JsonLd } from "./JsonLd";
import { LongwindEnquiry, LongwindShowcase } from "./LongwindEquipment";
import { LongwindHighlights } from "./LongwindHighlights";
import { equipmentLabel, Model212DetailedSpecs, Model212Equipment, Pickup212InteriorColours, Pickup212PaintColours } from "./Model212Equipment";
import { Model212Exterior } from "./Model212Exterior";
import { Model212Interior } from "./Model212Interior";
import { ModelEnquiry } from "./ModelEnquiry";
import "@/app/brands.css";
import aito from "./aito-model.module.css";
import longwind from "./longwind-2026.module.css";
import story from "./model-212-story.module.css";
import styles from "./terrain-212.module.css";

const copy = {
  mn: {
    exterior: "Гадна өнгө", interior: "Салон", gallery: "Зургийн цомог", interiorTitle: "Салон ба тав тух", specs: "Үзүүлэлт",
    drive: "Туршилтын жолоодлого", information: "Мэдээлэл авах", brochure: "PDF брошур", showroom: "Шоурум",
    pickup: "Бартаат замын пикап", suv: "Бартаат замын SUV",
    specIntro: "Хөдөлгүүр, хөтлөгч болон бартаат замын гол үзүүлэлтүүд.", visit: "Шоурумд ирж жолоодож үзээрэй",
  },
  en: {
    exterior: "Exterior colours", interior: "Interior", gallery: "Gallery", interiorTitle: "Cabin and comfort", specs: "Specifications",
    drive: "Book a test drive", information: "Request information", brochure: "PDF brochure", showroom: "Showroom",
    pickup: "Off-road pickup", suv: "Off-road SUV",
    specIntro: "Engine, drivetrain and the key off-road figures.", visit: "Come and drive it at the showroom",
  },
};

const localValue = (value: string, locale: Locale) => locale === "mn"
  ? value.replace(" mm", " мм").replace(" N·m", " Н·м").replace(" kW", " кВт").replace(" hp", " м.х.").replace(" kg", " кг").replace(/ L$/, " л")
  : value;

const longwindNavigation = ["powertrain", "interior", "safety", "chassis", "off-road", "design"] as const;

export function Model212Profile({ id, model, brand, locale }: { id: string; model: Model212; brand: Brand; locale: Locale }) {
  const text = copy[locale];
  const slug = model.slug;
  const isLongwind = slug === "longwind";
  const hasEquipment = slug === "highland" || slug === "pickup-diesel";
  const brochure = brochureDocuments[id] && catalogBrochureHref(locale, id);
  const brandPath = localePath(locale, "brands/212");
  const showroom = showroomHref(locale, brand.location, "212");
  const phone = brandPhone(brand);
  const specId = slug + "-specifications";
  const enquiryId = slug + "-enquiry";
  const initialTrim = id === "212-full" ? "full" : "standard";
  const enquiry = { id: enquiryId, brandName: brand.name, modelName: model.name, locale, phone, showroom: brand.location };
  // A full sheet that already lists every key figure keeps its own order; shorter lists lead with the key figures.
  const fullSheet = model.facts.every(fact => model.specs.some(item => item.label.en === fact.label.en));
  const specs = fullSheet ? model.specs
    : [...model.facts, ...model.specs.filter(item => !model.facts.some(fact => fact.label.en === item.label.en))];
  const specPhoto = model.specPhoto ?? model.gallery?.[2] ?? model.hero.image;
  const visitPhoto = slug === "highland" ? terrain212Photos["highland-roof"] : model.hero.image;
  const links = [
    ...(isLongwind ? longwindNavigation.map(section => ({ id: `longwind-${section}`, label: longwindSections[section][locale] })) : []),
    ...(hasEquipment ? [
      { id: slug + "-equipment", label: equipmentLabel[locale] },
      { id: slug + "-off-road", label: locale === "mn" ? "Бартаат зам" : "Off-road" },
    ] : []),
    ...(slug === "highland" ? [{ id: slug + "-cabin", label: text.interior }] : []),
    ...(slug === "pickup-diesel" ? [
      { id: slug + "-paint", label: text.exterior },
      { id: slug + "-interior-colours", label: locale === "mn" ? "Салоны өнгө" : "Interior colours" },
    ] : []),
    ...(model.exterior ? [{ id: slug + "-exterior", label: text.exterior }] : []),
    ...(model.interior ? [{ id: slug + "-interior", label: text.interior }] : []),
    ...(model.gallery ? [{ id: slug + "-gallery", label: text.gallery }] : []),
    { id: specId, label: text.specs },
  ];

  return <article className={`${aito.model} ${styles.profile}`} data-model={id} data-212-model={slug}>
    <JsonLd data={breadcrumbGraph([
      { name: "Sain Motors", path: pageHref(locale, "home") },
      { name: ui.nav.brands[locale], path: pageHref(locale, "brands") },
      { name: brand.name, path: brandPath },
      { name: model.name, path: localePath(locale, catalogModelPath(id)) },
    ])} />
    <nav className={aito.modelNav} aria-label={model.name}>
      <div className={`container ${aito.navInner}${isLongwind || hasEquipment ? ` ${longwind.navigation}` : ""}`}>
        <Link className={aito.brandLink} href={brandPath} prefetch={false}><Icon name="arrowLeft" size={16} />212</Link>
        <ul role="list">{links.map(link => <li key={link.id}><a href={"#" + link.id}>{link.label}</a></li>)}</ul>
        <Link className={aito.showroom} href={showroom} prefetch={false}>{text.showroom}<Icon name="arrowUpRight" size={16} /></Link>
      </div>
    </nav>

    <header id={slug + "-overview"} className={`${aito.hero}${isLongwind ? ` ${longwind.hero}` : ""}${hasEquipment ? ` ${story.hero}` : ""}`}>
      <div className={aito.heroCopy}>
        {!isLongwind && <p className={aito.category}>{slug === "pickup-diesel" ? text.pickup : text.suv}</p>}
        <h1 translate="no">{model.name}</h1>
        <p className={aito.intro}>{model.summary[locale]}</p>
        <div className={aito.actions}>
          <a className="button button--primary" href={`#${enquiryId}-test-drive`}>{text.drive}<Icon name="arrowRight" size={17} /></a>
          <a className="button button--outline" href={`#${enquiryId}-information`}>{text.information}</a>
        </div>
      </div>
      <div className={aito.heroPhoto}>
        <Image src={model.hero.image.src} alt={model.hero.image.alt[locale]} fill sizes="(max-width: 920px) 100vw, 63vw"
          loading="eager" fetchPriority="high" style={model.heroFocus ? { objectPosition: model.heroFocus } : undefined} />
      </div>
    </header>
    <dl className={`container ${aito.metrics}${isLongwind || hasEquipment ? ` ${longwind.metrics}` : ""}`}
      style={isLongwind || hasEquipment ? undefined : { gridTemplateColumns: `repeat(${model.facts.length}, minmax(0, 1fr))` }}>
      {model.facts.map(({ label, value }) => <div key={label.en}><dt>{label[locale]}</dt><dd>{localValue(value, locale)}</dd></div>)}
    </dl>

    {isLongwind && <LongwindHighlights locale={locale} />}
    {hasEquipment && <Model212Equipment slug={slug} locale={locale} />}
    {slug === "pickup-diesel" && <>
      <Pickup212PaintColours locale={locale} />
      <Pickup212InteriorColours locale={locale} />
    </>}
    {model.exterior && (isLongwind
      ? <LongwindShowcase locale={locale} initial={initialTrim} title={text.exterior} finishes={model.exterior} />
      : <Model212Exterior id={slug + "-exterior"} title={text.exterior} model={model.name} locale={locale} finishes={model.exterior} />)}
    {model.film && <section id={slug + "-film"} className={`container ${aito.film}`} aria-labelledby={slug + "-film-title"}>
      <h2 id={slug + "-film-title"}>{model.film.title[locale]}</h2>
      <AitoVideo film={{ src: model.film.src, poster: model.film.poster, width: 1600, height: 900 }} labelledBy={slug + "-film-title"} />
    </section>}
    {model.interior && <Model212Interior id={slug + "-interior"} title={text.interiorTitle} model={model.name}
      photos={model.interior} locale={locale} />}
    {model.gallery && <div className={styles.gallery} style={{ "--gallery-columns": model.galleryColumns ?? 5 } as React.CSSProperties}>
      <BestuneModelGallery id={slug + "-gallery"} locale={locale}
        photos={model.gallery.map(photo => ({ ...photo, alt: model.name + " · " + photo.alt[locale] }))} />
    </div>}

    <section id={specId}
      className={`${aito.specs}${isLongwind ? ` ${longwind.specifications}` : ""}${hasEquipment ? ` ${styles.compactSpecs}` : ""}`}
      aria-labelledby={specId + "-title"}>
      <div className={`container ${aito.specLayout}`}>
        <div className={`${aito.specIntro}${isLongwind || hasEquipment ? ` ${longwind.specificationIntro}` : ""}`}>
          <h2 id={specId + "-title"}>{text.specs}</h2>
          <p>{text.specIntro}</p>
          <img src={specPhoto.src} width={specPhoto.width} height={specPhoto.height} alt="" loading="lazy" decoding="async"
            className={model.specPhoto ? styles.specCutout : undefined} />
        </div>
        <div>
          <table className={aito.specTable} aria-labelledby={specId + "-title"}>
            <thead><tr><td /><th scope="col" translate="no">{model.name}</th></tr></thead>
            <tbody>{specs.map(row => <tr key={row.label.en}><th scope="row">{row.label[locale]}</th><td>{localValue(row.value, locale)}</td></tr>)}</tbody>
          </table>
          {brochure && <a className={`button button--outline ${styles.specBrochure}`} href={brochure} target="_blank" rel="noopener">
            {text.brochure}<Icon name="arrowUpRight" size={17} />
          </a>}
          {hasEquipment && <Model212DetailedSpecs slug={slug} locale={locale} />}
        </div>
      </div>
    </section>

    <section className={aito.visit} aria-labelledby={slug + "-visit-title"}>
      <picture><img src={visitPhoto.src} width={visitPhoto.width} height={visitPhoto.height} alt="" loading="lazy" decoding="async" /></picture>
      <div className={aito.visitCopy}>
        <h2 id={slug + "-visit-title"}>{text.visit}</h2>
        <Link className="button button--outline" href={showroom} prefetch={false}>{text.showroom}<Icon name="arrowUpRight" size={17} /></Link>
      </div>
    </section>
    {isLongwind ? <LongwindEnquiry {...enquiry} compact initial={initialTrim} /> : <ModelEnquiry {...enquiry} compact />}
  </article>;
}
