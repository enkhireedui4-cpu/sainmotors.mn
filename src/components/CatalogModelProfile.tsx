import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BestuneT77Page } from "@/components/BestuneT77Page";
import { BestuneSuvProfile } from "@/components/BestuneSuvProfile";
import { WorkspaceGallery } from "@/components/WorkspaceGallery";
import { WorkspaceVideo } from "@/components/WorkspaceVideo";
import { PageBand } from "@/components/PageBand";
import { SoueastModelProfile } from "@/components/SoueastModelProfile";
import { Model212Profile } from "@/components/Model212Profile";
import { RiddaraModelProfile } from "@/components/RiddaraModelProfile";
import { brandPhone, getBrand, ui } from "@/content";
import type { BestuneSuvData } from "@/content/bestune-suv";
import { bestuneB70Profile } from "@/content/bestune-b70";
import { bestuneNatProfile } from "@/content/bestune-nat";
import { t77Poster } from "@/content/bestune-t77";
import { bestuneT90Profile } from "@/content/bestune-t90";
import { bestuneT99Profile } from "@/content/bestune-t99";
import { brandCatalogueModels, brochureDocuments, catalogBrochureHref, catalogGalleries, catalogModelPath, catalogModels, catalogueModelPhoto, hasCatalogModelPage } from "@/content/brochures";
import { brandCatalogueCopy, catalogCopy, catalogModelTitle } from "@/content/brochure-copy";
import { soueastModels } from "@/content/soueast-models";
import { models212 } from "@/content/terrain-212";
import { riddaraModels } from "@/content/riddara-models";
import { localePath, type Locale } from "@/lib/i18n";
import { brandHref, pageHref, showroomHref } from "@/lib/routes";
import { brandLinkLabel } from "@/lib/brand-sites";
import { pageMetadata } from "@/lib/seo";
import { workspaceEntry } from "@/lib/workspace-content";
import { Image } from "./Image";
import "@/app/[lang]/brochures/brochures.css";

const bestuneProfiles: Readonly<Record<string, BestuneSuvData | undefined>> = {
  "bestune-t90": bestuneT90Profile,
  "bestune-t99": bestuneT99Profile,
  "bestune-b70": bestuneB70Profile,
  "bestune-nat": bestuneNatProfile,
};

function getPageData(id: string) {
  const model = catalogModels.find(entry => entry.id === id);
  const brand = model && getBrand(model.brand);
  if (!model || !brand || !hasCatalogModelPage(model)) notFound();
  const title = catalogModelTitle(brand.name, model.name);
  return { model, brand, title, photo: catalogueModelPhoto(model), gallery: catalogGalleries[id] ?? [] };
}

export function catalogModelMetadata(lang: Locale, id: string): Metadata {
  const { title, model, photo } = getPageData(id);
  const profile = bestuneProfiles[id];
  const soueast = soueastModels[id];
  const terrain = models212[id];
  const riddara = riddaraModels[id];
  const published = workspaceEntry("model", id);
  const image = id === "bestune-t77" ? t77Poster : riddara?.hero.image ?? terrain?.hero.image ?? soueast?.hero ?? profile?.photos.hero ?? photo;
  return pageMetadata({
    locale: lang,
    path: catalogModelPath(id),
    title: published?.title?.[lang] ?? riddara?.name ?? terrain?.name ?? [title, model.trim].filter(Boolean).join(" "),
    description: published?.description?.[lang] ?? riddara?.intro[lang] ?? terrain?.summary[lang] ?? soueast?.intro[lang] ?? profile?.description[lang] ?? model.overview?.[lang] ?? title + " · " + catalogCopy[lang].sales,
    image: published?.image ? { src: published.image, alt: published.title?.[lang] ?? title }
      : image && { ...image, alt: riddara?.hero.image.alt[lang] ?? terrain?.hero.image.alt[lang] ?? soueast?.hero.alt[lang] ?? title },
  });
}

export function CatalogModelProfile({ lang, id }: { lang: Locale; id: string }) {
  const { model, brand, title: bundledTitle, photo, gallery } = getPageData(id);
  const published = workspaceEntry("model", id);
  const title = published?.title?.[lang] ?? bundledTitle;
  const soueast = soueastModels[id];
  if (soueast) return <SoueastModelProfile id={id} model={soueast} brand={brand} locale={lang} />;
  const terrain = models212[id];
  if (terrain) return <Model212Profile id={id} model={terrain} brand={brand} locale={lang} />;
  const riddara = riddaraModels[id];
  if (riddara) return <RiddaraModelProfile id={id} model={riddara} brand={brand} locale={lang} />;
  const copy = catalogCopy[lang];
  const galleryPhotos = published?.gallery !== undefined
    ? published.gallery.length > 0 && <WorkspaceGallery images={published.gallery} title={title} />
    : gallery.length > 0 && <ul role="list">
    {gallery.map((image, index) => (
      <li key={image.src}>
        <a href={image.src} target="_blank" rel="noopener">
          <Image tile src={image.src} width={image.width} height={image.height} alt={title + " · " + copy.photo(index + 1)} />
        </a>
      </li>
    ))}
  </ul>;
  const labels = brandCatalogueCopy[lang];
  const index = pageHref(lang, "brochures");
  const phone = brandPhone(brand);
  const brandCatalogue = brandCatalogueModels(brand.slug).length ? localePath(lang, `brands/${brand.slug}`) : undefined;
  const brandSite = brandCatalogue ?? brandHref(lang, brand.slug);
  const destination = showroomHref(lang, brand.location, brand.slug);
  const pdfHref = published?.brochure ?? (brochureDocuments[id] && catalogBrochureHref(lang, id));
  const description = published?.description?.[lang] ?? model.overview?.[lang];
  const specs = model.specifications;
  const crumbs = brandCatalogue
    ? [{ href: pageHref(lang, "brands"), label: ui.nav.brands[lang] }, { href: brandCatalogue, label: brand.name }]
    : [{ href: index, label: ui.nav.brochures[lang] }];
  const gallerySection = galleryPhotos && <section className="container brochure-gallery" aria-labelledby="model-gallery">
    <h2 id="model-gallery">{copy.gallery}</h2>
    {galleryPhotos}
  </section>;

  if (id === "bestune-t77") return <BestuneT77Page brand={brand} model={model} locale={lang} showroom={destination} gallery={gallery} />;
  const profile = bestuneProfiles[id];
  if (profile) return <BestuneSuvProfile brand={brand} model={model} locale={lang} showroom={destination} data={profile} />;

  return (
    <>
      <PageBand locale={lang} title={title} translate="no" crumbs={crumbs}>
        {model.trim && <p className="brochure-model-trim" translate="no">{model.trim}</p>}
      </PageBand>
      <section className={published?.image || photo ? "container brochure-model" : "container brochure-model brochure-model--text"} aria-label={title}>
        {published?.image ? <div className="brochure-model__photo"><img src={published.image} alt={title} /></div> : photo && (
          <div className="brochure-model__photo">
            <Image src={photo.src} width={photo.width} height={photo.height} alt={title} fetchPriority="high" />
          </div>
        )}
        <div className="brochure-model__info">
          {description && <p className="brochure-model__overview">{description}</p>}
          {specs && (
            <section className="brochure-model__specs" aria-labelledby="model-specifications">
              <h2 id="model-specifications">{labels.specs}</h2>
              <dl>
                {specs.engine && <div><dt>{labels.engine}</dt><dd>{specs.engine}</dd></div>}
                {specs.drive && <div><dt>{labels.drive}</dt><dd>{specs.drive}</dd></div>}
              </dl>
            </section>
          )}
          <h2>{copy.sales}</h2>
          <a className="brochure-model__phone" href={phone.href}>{phone.display}</a>
          <Link className="brochure-model-link" href={destination}>{copy.showroom}</Link>
          {brandSite && <a className="brochure-model-link" href={brandSite}>{brandCatalogue ? labels.view : brandLinkLabel(lang, brand.slug)}</a>}
          {pdfHref && <a className="button button--primary" href={pdfHref} target="_blank" rel="noopener">
            {copy.pdfBrochure}<span aria-hidden="true">↗</span>
          </a>}
        </div>
      </section>
      {published?.video && <div className="container"><WorkspaceVideo src={published.video} poster={published.image ?? photo?.src} title={title} /></div>}
      {gallerySection}
    </>
  );
}
