import Image from "next/image";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { brandPhone, ui } from "@/content";
import { brochureDocuments, catalogBrochureHref, catalogModelPath } from "@/content/brochures";
import { soueastChapters } from "@/content/soueast-chapters";
import type { SoueastModel, SoueastView } from "@/content/soueast-models";
import type { Brand } from "@/content/types";
import { localePath, type Locale } from "@/lib/i18n";
import { pageHref, showroomHref } from "@/lib/routes";
import { breadcrumbGraph } from "@/lib/structured-data";
import { BrandSectionNav } from "./BrandSectionNav";
import { Icon } from "./Icon";
import { JsonLd } from "./JsonLd";
import { ModelEnquiry } from "./ModelEnquiry";
import { ModelHeroFilm } from "./ModelHeroFilm";
import { WorkspaceGallery } from "./WorkspaceGallery";
import { workspaceEntry, workspaceVideo } from "@/lib/workspace-content";
import { SoueastConfigurator, SoueastRotation } from "./SoueastConfigurator";
import { SoueastGalleryRail } from "./SoueastGalleryRail";
import { SoueastPhotoPicker } from "./SoueastPhotoPicker";
import { SoueastPhotoPreview } from "./SoueastPhotoPreview";
import "@/app/brands.css";
import styles from "./soueast-model.module.css";

const copy = {
  mn: {
    overview: "Тойм", dimensionsLabel: "Хэмжээс", exterior: "Гадна төрх", interior: "Салон",
    configurator: "360° үзүүлэн", performance: "Гүйцэтгэл", safety: "Аюулгүй байдал",
    specsLink: "Үзүүлэлт", specifications: "Техникийн үзүүлэлт", gallery: "Зургийн цомог",
    highlights: "Салоны тоноглол",
    showroom: "Шоурум", drive: "Туршилтын жолоодлого", brochure: "PDF брошур үзэх", quote: "Үнийн санал авах",
    dimensions: ["Урт", "Өргөн", "Өндөр", "Тэнхлэг хоорондын зай"],
    millimetres: "мм", sales: "Борлуулалт",
    stock: "Бэлэн өнгө, тоноглолыг шоурумаас лавлана уу.",
  },
  en: {
    overview: "Overview", dimensionsLabel: "Dimensions", exterior: "Exterior", interior: "Cabin",
    configurator: "360° view", performance: "Performance", safety: "Safety",
    specsLink: "Specifications", specifications: "Specifications", gallery: "Gallery",
    highlights: "Cabin details",
    showroom: "Showroom", drive: "Book a test drive", brochure: "View PDF brochure", quote: "Request a quote",
    dimensions: ["Length", "Width", "Height", "Wheelbase"],
    millimetres: "mm", sales: "Sales",
    stock: "Ask the showroom about current colour and equipment availability.",
  },
};

function ChapterImage({ view, locale }: { view: SoueastView; locale: Locale }) {
  const { image, name } = view;

  return <figure className={styles.chapterImage}>
    <Image src={image.src} width={image.width} height={image.height} alt={image.alt[locale]} />
    <figcaption>{name[locale]}</figcaption>
  </figure>;
}

export function SoueastModelProfile({ id, model, locale, brand }: {
  id: string;
  model: SoueastModel;
  locale: Locale;
  brand: Brand;
}) {
  const text = copy[locale];
  const published = workspaceEntry("model", id);
  const title = published?.title?.[locale] ?? `${brand.name} ${model.name}`;
  const brandPath = localePath(locale, "brands/soueast");
  const showroom = showroomHref(locale, brand.location, brand.slug);
  const phone = brandPhone(brand);
  const brochure = published?.brochure ?? (brochureDocuments[id] && catalogBrochureHref(locale, id));
  const chapters = soueastChapters(model);
  const isS07 = model.name === "S07";
  const heroFilm = model.name === "S08" ? model.films[0] : undefined;
  const video = workspaceVideo(published?.video, heroFilm?.src);
  const poster = published?.image ?? model.hero.src;

  const labels = {
    dimensions: isS07 ? text.dimensionsLabel : text.overview,
    configurator: text.configurator,
    exterior: text.exterior,
    interior: text.interior,
    performance: text.performance,
    safety: text.safety,
    specifications: text.specsLink,
    gallery: text.gallery,
  };
  type SectionId = keyof typeof labels;
  const order: SectionId[] = isS07
    ? ["exterior", "interior", "performance", "safety", "configurator", "dimensions", "specifications", "gallery"]
    : ["dimensions", "configurator", "exterior", "interior", "performance", "safety", "gallery", "specifications"];
  const visibleSections = order.filter(section => section !== "gallery" || published?.gallery?.length !== 0);
  const sectionId = (key: SectionId) => id + "-" + key;

  const visualSection = (
    key: "performance" | "safety",
    details: SoueastModel["performance"],
    photos: readonly SoueastView[],
  ) => <section id={sectionId(key)} className={`container ${styles.driving}`} aria-labelledby={sectionId(key) + "-heading"}>
    <div>
      <h2 id={sectionId(key) + "-heading"}>{labels[key]}</h2>
      <dl>
        {details.map(detail => <div key={detail.label.en}>
          <dt>{detail.label[locale]}</dt><dd>{detail.value[locale]}</dd>
        </div>)}
      </dl>
    </div>
    {photos.length > 0 && <SoueastPhotoPreview photos={photos} locale={locale} />}
  </section>;

  const content = {
    dimensions: <section id={sectionId("dimensions")} className={`container ${styles.dimensions}`}
        aria-labelledby={id + "-dimensions-heading"}>
      <div>
        <h2 id={id + "-dimensions-heading"}>{labels.dimensions}</h2>
        {!isS07 && <p>{model.intro[locale]}</p>}
        <dl>
          {model.dimensions.map((dimension, index) => <div key={text.dimensions[index]}>
            <dt>{text.dimensions[index]}</dt>
            <dd>{new Intl.NumberFormat(locale === "mn" ? "mn-MN" : "en-US").format(dimension)} <span>{text.millimetres}</span></dd>
          </div>)}
        </dl>
      </div>
      <SoueastPhotoPreview photos={model.dimensionViews} locale={locale} />
    </section>,
    configurator: model.configurator
      ? <SoueastConfigurator id={sectionId("configurator")} modelName={model.name} locale={locale} src={model.configurator} />
      : <SoueastRotation id={sectionId("configurator")} locale={locale} films={model.films} />,
    exterior: <section id={sectionId("exterior")} aria-labelledby={id + "-exterior-options-heading"}>
      {chapters.designCover && <div className={`container ${styles.designCover}`}>
        <ChapterImage view={chapters.designCover} locale={locale} />
      </div>}
      <SoueastPhotoPicker id={id + "-exterior-options"} title={text.exterior} description={model.design[locale]}
        options={chapters.exterior} locale={locale} kind="exterior" />
    </section>,
    interior: <section id={sectionId("interior")} className={styles.cabin}
        aria-labelledby={id + (chapters.cabin ? "-cabin-options-heading" : "-cabin-heading")}>
      {chapters.cabin ? (
        <SoueastPhotoPicker id={id + "-cabin-options"} title={text.interior} description={model.cabin[locale]}
          options={chapters.cabin} locale={locale} kind="interior" arrows />
      ) : (
        <>
          <div className={`container ${styles.cabinLead}`}>
            <h2 id={id + "-cabin-heading"}>{text.interior}</h2>
            <p>{model.cabin[locale]}</p>
            {chapters.cabinCover && <ChapterImage view={chapters.cabinCover} locale={locale} />}
          </div>
          {chapters.cabinGroups?.map(group =>
            <SoueastPhotoPicker key={group.key} id={`${id}-cabin-${group.key}`} title={group.title[locale]}
              options={group.photos} locale={locale} kind="interior" chapter />
          )}
        </>
      )}
      {chapters.rearCabin && <div className={`container ${styles.cabinExtra}`}>
        <ChapterImage view={chapters.rearCabin} locale={locale} />
      </div>}
      {chapters.cabinHighlights && <div className={`container ${styles.cabinExtra}`}>
        <h3>{text.highlights}</h3>
        <SoueastPhotoPreview photos={chapters.cabinHighlights} locale={locale} />
      </div>}
    </section>,
    performance: visualSection("performance", model.performance, model.performancePhotos),
    safety: visualSection("safety", model.safety, model.safetyPhotos),
    specifications: <section id={sectionId("specifications")} className={styles.specifications}
        aria-labelledby={id + "-specifications-heading"}>
      <div className={`container ${styles.specLayout}`}>
        <div>
          <h2 id={id + "-specifications-heading"}>{text.specifications}</h2>
          <p translate="no">{model.trim}</p>
          <p>{text.stock}</p>
          {brochure && <a className="button button--outline" href={brochure} target="_blank" rel="noopener">
            {text.brochure}<Icon name="arrowUpRight" size={17} />
          </a>}
        </div>
        <table aria-labelledby={id + "-specifications-heading"}>
          <tbody>
            {model.specifications.map(detail => <tr key={detail.label.en}>
              <th scope="row">{detail.label[locale]}</th><td>{detail.value[locale]}</td>
            </tr>)}
          </tbody>
        </table>
      </div>
    </section>,
    gallery: <section id={sectionId("gallery")} className={`container ${styles.gallery}`} aria-labelledby={id + "-gallery-heading"}>
      <h2 id={id + "-gallery-heading"}>{text.gallery}</h2>
      {published?.gallery !== undefined ? <WorkspaceGallery images={published.gallery} title={title} />
        : isS07 ? <SoueastPhotoPreview photos={model.gallery} locale={locale} /> :
        <SoueastGalleryRail label={text.gallery} locale={locale}>
          <SoueastPhotoPreview photos={model.gallery} locale={locale} />
        </SoueastGalleryRail>}
    </section>,
  } satisfies Record<SectionId, ReactNode>;

  return (
    <article className={styles.model} data-model={id}>
      <JsonLd data={breadcrumbGraph([
        { name: "Sain Motors", path: pageHref(locale, "home") },
        { name: ui.nav.brands[locale], path: pageHref(locale, "brands") },
        { name: brand.name, path: brandPath },
        { name: title, path: localePath(locale, catalogModelPath(id)) },
      ])} />
      <header className={styles.hero}>
        <div className={styles.heroCopy}>
          <Link className={styles.brandLink} href={brandPath} prefetch={false}>
            <Icon name="arrowLeft" size={16} />{brand.name}
          </Link>
          <h1 translate={published?.title?.[locale] ? undefined : "no"} aria-label={title}>{published?.title?.[locale] ?? model.name}</h1>
          <p className={styles.trim} translate="no">{model.trim}</p>
          <p className={styles.intro}>{published?.description?.[locale] ?? model.intro[locale]}</p>
          <div className="actions">
            <a className="button button--primary" href={`#${id}-enquiry-test-drive`}>
              {text.drive}<Icon name="arrowRight" size={17} />
            </a>
            {isS07
              ? <a className="button button--outline" href={`#${id}-enquiry-quote`}>{text.quote}</a>
              : brochure && <a className="button button--outline" href={brochure} target="_blank" rel="noopener">{text.brochure}</a>}
          </div>
          <Link className={styles.showroom} href={showroom} prefetch={false}>
            {text.showroom}<Icon name="arrowUpRight" size={15} />
          </Link>
        </div>
        <div className={styles.heroImage}>
          {video
            ? <ModelHeroFilm className={styles.heroFilm} src={video} poster={poster} label={heroFilm?.name[locale] ?? title}
                locale={locale} width={1920} height={1080} autoplayOnMobile />
            : <Image className={styles.heroPhoto} src={poster} width={model.hero.width} height={model.hero.height}
                alt={model.hero.alt[locale]} loading="eager" fetchPriority="high" />}
          {model.logo && <Image className={styles.heroMark} src={model.logo.src} width={model.logo.width}
            height={model.logo.height} alt="" />}
        </div>
      </header>
      <BrandSectionNav label={title} phone={phone} phoneLabel={text.sales}
        items={visibleSections.map(key => ({ id: sectionId(key), label: labels[key] }))} />
      {visibleSections.map(key => <Fragment key={key}>{content[key]}</Fragment>)}
      <ModelEnquiry id={id + "-enquiry"} locale={locale} brandName={brand.name} modelName={title} requestName={title}
        phone={phone} showroom={brand.location} topicIds={isS07 ? ["quote", "test-drive", "information"] : ["test-drive", "information"]} />
    </article>
  );
}
