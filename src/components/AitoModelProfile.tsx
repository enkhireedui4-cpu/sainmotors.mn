import Link from "next/link";
import { brandPhone, ui } from "@/content";
import type { AitoFeature, AitoFeatureOptions, AitoFilm, AitoPhoto, AitoSpecification } from "@/content/aito";
import { brochureDocuments, catalogBrochureHref } from "@/content/brochures";
import type { InternalBrand } from "@/content/types";
import { localePath, type Locale } from "@/lib/i18n";
import { pageHref, showroomHref } from "@/lib/routes";
import { breadcrumbGraph } from "@/lib/structured-data";
import { workspaceEntry, workspaceVideo } from "@/lib/workspace-content";
import { AitoImage } from "./AitoImage";
import { AitoSwitcher } from "./AitoSwitcher";
import { AitoVideo } from "./AitoVideo";
import { Icon } from "./Icon";
import { JsonLd } from "./JsonLd";
import { ModelEnquiry } from "./ModelEnquiry";
import { WorkspaceGallery } from "./WorkspaceGallery";
import styles from "./aito-model.module.css";

export type AitoModelCopy = {
  title: string; category: string; intro: string; drive: string; information: string; showroom: string;
  appearance: string; interior: string; technology: string; specs: string;
  colourIntro: string; interiorIntro: string; safety: string; exteriorDetail?: string; comfort?: string;
  cockpit: string; cockpitBody: string; techIntro: string; specificationIntro: string; specificationNote: string;
  brochure: string; range: string; acceleration: string; rangeValue: string; accelerationValue: string;
  thirdMetric: { label: string; value: string }; film: string; visit: string;
};

export type AitoModel = {
  number: "5" | "7" | "9";
  brochureId: "aito-m5" | "aito-m7" | "aito-m9";
  copy: Record<Locale, AitoModelCopy>;
  hero: AitoPhoto;
  exterior: readonly AitoFeature[];
  design?: readonly AitoFeature[];
  interior: AitoFeatureOptions;
  cockpit: AitoPhoto;
  comfort?: readonly AitoFeature[];
  technology: readonly AitoFeature[];
  safety: readonly AitoFeature[];
  specifications: readonly AitoSpecification[];
  specificationColumns?: readonly [string, ...string[]];
  specPhotos: readonly AitoPhoto[];
  film: AitoFilm;
  heroFilm?: boolean;
  showroom: AitoPhoto;
};

function FeatureGrid({ id, title, features, locale }: {
  id: string; title: string; features: readonly AitoFeature[]; locale: Locale;
}) {
  return <section className={`container ${styles.features}`} aria-labelledby={id}>
    <h2 id={id}>{title}</h2>
    <ul className={styles.featureGrid} role="list">
      {features.map(feature => <li key={feature.title.en}>
        <AitoImage photo={feature.photo} locale={locale} />
        <h3>{feature.title[locale]}</h3>
        {feature.description && <p>{feature.description[locale]}</p>}
      </li>)}
    </ul>
  </section>;
}

export function AitoModelProfile({ brand, locale, model }: { brand: InternalBrand; locale: Locale; model: AitoModel }) {
  const text = model.copy[locale];
  const published = workspaceEntry("model", model.brochureId);
  const title = published?.title?.[locale] ?? text.title;
  const hero = published?.image ? { ...model.hero, src: published.image, mobile: undefined } : model.hero;
  const video = workspaceVideo(published?.video, model.film.src);
  const film = video ? { ...model.film, src: video } : undefined;
  const id = "aito-" + model.number;
  const brandPath = localePath(locale, "brands/aito");
  const showroom = showroomHref(locale, brand.location, brand.slug);
  const phone = brandPhone(brand);
  const brochure = published?.brochure ?? (brochureDocuments[model.brochureId] && catalogBrochureHref(locale, model.brochureId));
  const specificationColumns = model.specificationColumns ?? ["RWD", "AWD"];
  const drive = "#" + id + "-enquiry-test-drive";
  const information = "#" + id + "-enquiry-information";

  return <article className={styles.model} data-model={id}>
    <JsonLd data={breadcrumbGraph([
      { name: "Sain Motors", path: pageHref(locale, "home") },
      { name: ui.nav.brands[locale], path: pageHref(locale, "brands") },
      { name: brand.name, path: brandPath },
      { name: text.title, path: localePath(locale, "brands/aito/" + model.number) },
    ])} />
    <nav className={styles.modelNav} aria-label={text.title}>
      <div className={`container ${styles.navInner}`}>
        <Link className={styles.brandLink} href={brandPath} prefetch={false}><Icon name="arrowLeft" size={16} />AITO</Link>
        <ul role="list">
          <li><a href={"#" + id + "-exterior"}>{text.appearance}</a></li>
          <li><a href={"#" + id + "-interior"}>{text.interior}</a></li>
          <li><a href={"#" + id + "-technology"}>{text.technology}</a></li>
          <li><a href={"#" + id + "-specifications"}>{text.specs}</a></li>
        </ul>
        <Link className={styles.showroom} href={showroom} prefetch={false}>{text.showroom}<Icon name="arrowUpRight" size={16} /></Link>
      </div>
    </nav>

    <header className={styles.hero}>
      <div className={styles.heroCopy}>
        <p className={styles.category}>{text.category}</p>
        <h1 translate={published?.title?.[locale] ? undefined : "no"}>{title}</h1>
        <p className={styles.intro}>{published?.description?.[locale] ?? text.intro}</p>
        <div className={styles.actions}>
          <a className="button button--primary" href={drive}>{text.drive}<Icon name="arrowRight" size={17} /></a>
          <a className="button button--outline" href={information}>{text.information}</a>
        </div>
      </div>
      <div className={styles.heroPhoto}>
        {model.heroFilm && film
          ? <AitoVideo film={{ ...film, poster: hero.src }} label={text.film} />
          : <AitoImage photo={hero} locale={locale} priority />}
      </div>
    </header>
    <dl className={`container ${styles.metrics}`}>
      <div><dt>{text.range}</dt><dd>{text.rangeValue}</dd></div>
      <div><dt>{text.acceleration}</dt><dd>{text.accelerationValue}</dd></div>
      <div><dt>{text.thirdMetric.label}</dt><dd>{text.thirdMetric.value}</dd></div>
    </dl>

    <AitoSwitcher id={id + "-exterior"} locale={locale} treatment="exterior" title={text.appearance} intro={text.colourIntro} features={model.exterior} />
    {model.design && text.exteriorDetail && <FeatureGrid id={id + "-design-heading"} title={text.exteriorDetail} features={model.design} locale={locale} />}
    <AitoSwitcher id={id + "-interior"} locale={locale} treatment="interior" title={text.interior} intro={text.interiorIntro} {...model.interior} />
    <section className={styles.cockpit} aria-labelledby={id + "-cockpit-heading"}>
      <div className="container">
        <div className={styles.cockpitCopy}>
          <h2 id={id + "-cockpit-heading"}>{text.cockpit}</h2>
          <p>{text.cockpitBody}</p>
        </div>
        <AitoImage photo={model.cockpit} locale={locale} />
      </div>
    </section>
    {model.comfort && text.comfort && <FeatureGrid id={id + "-comfort-heading"} title={text.comfort} features={model.comfort} locale={locale} />}
    <AitoSwitcher id={id + "-technology"} locale={locale} treatment="technology" title={text.technology} intro={text.techIntro} features={model.technology} />
    <FeatureGrid id={id + "-safety-heading"} title={text.safety} features={model.safety} locale={locale} />

    <section id={id + "-specifications"} className={styles.specs} aria-labelledby={id + "-specifications-heading"}>
      <div className={`container ${styles.specLayout}`}>
        <div className={styles.specIntro}>
          <h2 id={id + "-specifications-heading"}>{text.specs}</h2>
          <p>{text.specificationIntro}</p>
          {model.specPhotos.map(photo => <AitoImage key={photo.src} photo={photo} locale={locale} />)}
        </div>
        <div>
          <table className={styles.specTable} aria-labelledby={id + "-specifications-heading"}>
            <thead><tr><td />{specificationColumns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
            <tbody>{model.specifications.map(row => <tr key={row.label.en}>
              <th scope="row">{row.label[locale]}</th>{specificationColumns.map((column, index) => <td key={column}>{row.values[index]}</td>)}
            </tr>)}</tbody>
          </table>
          <p className={styles.specNote}>{text.specificationNote}</p>
          {brochure && <a className="button button--outline" href={brochure} target="_blank" rel="noopener">{text.brochure}<Icon name="arrowUpRight" size={17} /></a>}
        </div>
      </div>
    </section>
    {!model.heroFilm && film && <section id={id + "-film"} className={`container ${styles.film}`} aria-labelledby={id + "-film-heading"}>
      <h2 id={id + "-film-heading"}>{text.film}</h2>
      <AitoVideo film={film} labelledBy={id + "-film-heading"} />
    </section>}
    {Boolean(published?.gallery?.length) && <div className="container"><WorkspaceGallery images={published?.gallery} title={title} /></div>}

    <section className={styles.visit} aria-labelledby={id + "-visit-heading"}>
      <AitoImage photo={model.showroom} locale={locale} />
      <div className={styles.visitCopy}>
        <h2 id={id + "-visit-heading"}>{text.visit}</h2>
        <Link className="button button--outline" href={showroom} prefetch={false}>{text.showroom}<Icon name="arrowUpRight" size={17} /></Link>
      </div>
    </section>
    <ModelEnquiry id={id + "-enquiry"} brandName={brand.name} modelName={text.title} requestName={text.title}
      locale={locale} phone={phone} showroom={brand.location} topicIds={["test-drive", "information"]} />
  </article>;
}
