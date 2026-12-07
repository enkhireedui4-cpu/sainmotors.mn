import Image from "next/image";
import Link from "next/link";
import { brandPhone } from "@/content";
import { brochureDocuments, catalogBrochureHref } from "@/content/brochures";
import type { RiddaraModel } from "@/content/riddara-models";
import type { Brand } from "@/content/types";
import { localePath, type Locale } from "@/lib/i18n";
import { showroomHref } from "@/lib/routes";
import { workspaceEntry, workspaceVideo } from "@/lib/workspace-content";
import { BrandSectionNav } from "./BrandSectionNav";
import { Icon } from "./Icon";
import { Model212Exterior } from "./Model212Exterior";
import { ModelEnquiry } from "./ModelEnquiry";
import { ModelHeroFilm } from "./ModelHeroFilm";
import { SoueastPhotoPreview } from "./SoueastPhotoPreview";
import { WorkspaceGallery } from "./WorkspaceGallery";
import "@/app/brands.css";
import styles from "./riddara-model.module.css";

const copy = {
  mn: {
    overview: "Тойм", exterior: "Гадна төрх", features: "Онцлог", gallery: "Зургийн цомог",
    specs: "Техникийн үзүүлэлт", item: "Үзүүлэлт", drive: "Туршилтын жолоодлого", pdf: "PDF брошур үзэх", sales: "Борлуулалт", showroom: "Шоурум",
  },
  en: {
    overview: "Overview", exterior: "Exterior", features: "Features", gallery: "Gallery",
    specs: "Specifications", item: "Specification", drive: "Book a test drive", pdf: "View PDF brochure", sales: "Sales", showroom: "Showroom",
  },
};

function ModelPhoto({ photo, locale, priority = false }: { photo: RiddaraModel["hero"]; locale: Locale; priority?: boolean }) {
  const { src, width, height, alt } = photo.image;
  return <Image src={src} width={width} height={height} alt={alt[locale]}
    sizes="(max-width: 767px) 100vw, 65vw" preload={priority} />;
}

export function RiddaraModelProfile({ id, model, brand, locale }: { id: string; model: RiddaraModel; brand: Brand; locale: Locale }) {
  const labels = copy[locale];
  const published = workspaceEntry("model", id);
  const name = published?.title?.[locale] ?? model.name;
  const hero = published?.image ? { ...model.hero, image: { ...model.hero.image, src: published.image } } : model.hero;
  const editsFeatureFilm = Boolean(model.feature.film && !model.film);
  const heroVideo = workspaceVideo(editsFeatureFilm ? undefined : published?.video, model.film?.src);
  const featureVideo = workspaceVideo(editsFeatureFilm ? published?.video : undefined, model.feature.film?.src);
  const pdf = published?.brochure ?? (brochureDocuments[id] && catalogBrochureHref(locale, id));
  const phone = brandPhone(brand);
  const brandPath = localePath(locale, "brands/riddara");
  const enquiryId = `${id}-enquiry`;
  const sections = [
    { id: `${id}-overview`, label: labels.overview }, { id: `${id}-exterior`, label: labels.exterior },
    { id: `${id}-features`, label: labels.features }, { id: `${id}-gallery`, label: labels.gallery },
    { id: `${id}-specifications`, label: labels.specs },
  ].filter(section => section.id !== `${id}-gallery` || published?.gallery?.length !== 0);

  return <article className={styles.profile} data-model={id} data-riddara-model>
    <header id={`${id}-overview`}>
      <div className={styles.hero}>
        <div className={styles.heroCopy}>
          <Link href={brandPath} className={styles.back} prefetch={false}><Icon name="arrowLeft" size={16} /> RIDDARA</Link>
          <h1 translate={published?.title?.[locale] ? undefined : "no"}>{name}</h1>
          <p>{published?.description?.[locale] ?? model.intro[locale]}</p>
          <div className="actions">
            <a className="button button--primary" href={`#${enquiryId}-test-drive`}>
              {labels.drive}<Icon name="arrowRight" size={17} />
            </a>
            {pdf && <a className={`button button--outline ${styles.brochure}`} href={pdf} target="_blank" rel="noopener">
              {labels.pdf}<Icon name="arrowUpRight" size={16} />
            </a>}
          </div>
        </div>
        <div className={styles.heroMedia}>
          {heroVideo ? <ModelHeroFilm className={styles.film} locale={locale} label={name}
            src={heroVideo} poster={published?.image ?? model.film?.poster.image.src ?? hero.image.src} width={960} height={540} />
            : <ModelPhoto photo={hero} locale={locale} priority />}
        </div>
      </div>
      <dl className={`container ${styles.metrics}`}>
        {model.metrics.map(({ label, value, unit }) => <div key={label.en}>
          <dt>{label[locale]}</dt><dd>{value}{unit && <small>{` ${unit[locale]}`}</small>}</dd>
        </div>)}
      </dl>
    </header>

    <BrandSectionNav label={model.name} items={sections} phone={phone} phoneLabel={labels.sales} />

    <Model212Exterior id={`${id}-exterior`} title={labels.exterior} model={model.name} locale={locale} finishes={model.finishes} />

    <section className={styles.feature} id={`${id}-features`} aria-labelledby={`${id}-features-title`}>
      <div className={`container ${styles.featureLayout}`}>
        <div>
          <h2 id={`${id}-features-title`}>{model.feature.title[locale]}</h2>
          <p>{model.feature.description[locale]}</p>
        </div>
        <div className={styles.featureMedia}>
          {featureVideo ? <ModelHeroFilm className={styles.film} locale={locale} label={model.feature.title[locale]}
            src={featureVideo} poster={model.feature.film?.poster.image.src ?? model.feature.photo.image.src} width={960} height={540} />
            : <ModelPhoto photo={model.feature.photo} locale={locale} />}
        </div>
      </div>
    </section>

    {published?.gallery?.length !== 0 && <section className={`container ${styles.section}`} id={`${id}-gallery`} aria-labelledby={`${id}-gallery-title`}>
      <h2 id={`${id}-gallery-title`}>{labels.gallery}</h2>
      {published?.gallery ? <WorkspaceGallery images={published.gallery} title={name} /> : <SoueastPhotoPreview locale={locale} photos={model.photos} />}
    </section>}

    <section className={styles.specs} id={`${id}-specifications`} aria-labelledby={`${id}-specifications-title`}>
      <div className={`container ${styles.specsLayout}`}>
        <div>
          <h2 id={`${id}-specifications-title`}>{labels.specs}</h2>
          <Link className={styles.showroom} href={showroomHref(locale, brand.location, brand.slug)} prefetch={false}>
            {labels.showroom}<Icon name="arrowUpRight" size={16} />
          </Link>
        </div>
        <table aria-labelledby={`${id}-specifications-title`}>
          <thead><tr><th scope="col">{labels.item}</th>
            {model.trims.map(trim => <th key={trim.en} scope="col">{trim[locale]}</th>)}
          </tr></thead>
          <tbody>{model.specs.map(spec => <tr key={spec.label.en}>
            <th scope="row">{spec.label[locale]}</th>
            {spec.values.map((value, index) => <td key={model.trims[index].en}>
              {value}{spec.unit ? ` ${spec.unit[locale]}` : ""}
            </td>)}
          </tr>)}</tbody>
        </table>
      </div>
    </section>

    <ModelEnquiry id={enquiryId} locale={locale} modelName={model.name.replace("RIDDARA ", "")} brandName={brand.name}
      phone={phone} showroom={brand.location} compact />
  </article>;
}
