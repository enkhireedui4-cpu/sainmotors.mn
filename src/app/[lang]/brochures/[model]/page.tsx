import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageBand } from "@/components/PageBand";
import { BrochureModelAction } from "@/components/BrochureModelAction";
import { BrochureDocument } from "@/components/BrochureDocument";
import { brandPhone, getBrand, ui } from "@/content";
import { brochureDocuments, brochurePath, catalogModelHref, catalogModels } from "@/content/brochures";
import { catalogCopy, catalogModelTitle } from "@/content/brochure-copy";
import sizes from "@/content/generated/brochure-sizes.json";
import type { Locale } from "@/lib/i18n";
import { pageHref } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { IS_INDEXABLE } from "@/lib/site";
import { workspaceEntry } from "@/lib/workspace-content";
import "../brochures.css";

type Props = { params: Promise<{ lang: Locale; model: string }> };

export const dynamicParams = false;

const brochureSizes: Partial<Record<string, number>> = sizes;

export function generateStaticParams() {
  return catalogModels.map(({ id }) => ({ model: id }));
}

function getPageData(id: string, locale: Locale) {
  const model = catalogModels.find(entry => entry.id === id);
  const brand = model && getBrand(model.brand);
  if (!model || !brand) notFound();
  const name = catalogModelTitle(brand.name, model.name);
  const published = workspaceEntry("model", id);
  const title = published?.title?.[locale] ?? [name, model.trim].filter(Boolean).join(" ");
  return { model, title, brand, copy: catalogCopy[locale], pdf: published?.brochure ?? brochureDocuments[id], published };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, model: id } = await params;
  const { title, copy, pdf, published } = getPageData(id, lang);
  const metadata = pageMetadata({ locale: lang, path: brochurePath(id), title: title + " · " + copy.brochure, description: published?.description?.[lang] ?? (pdf ? copy.intro : copy.pending) });
  return { ...metadata, robots: { index: false, follow: IS_INDEXABLE } };
}

export default async function BrochurePage({ params }: Props) {
  const { lang, model: id } = await params;
  const { model, title, brand, copy, pdf, published } = getPageData(id, lang);
  if (pdf?.startsWith("https://")) {
    return <section className="container brochure-reader__pending"><h1>{title}</h1><a className="text-link" href={pdf}>{copy.pdfBrochure}</a></section>;
  }
  if (pdf) return <BrochureDocument locale={lang} title={title} pdf={pdf} bytes={published?.brochure ? undefined : brochureSizes[id]} />;

  const index = pageHref(lang, "brochures");
  const phone = brandPhone(brand);

  return (
    <>
      <PageBand locale={lang} title={title} translate="no" crumbs={[{ href: index, label: ui.nav.brochures[lang] }]} />
      <section className="brochure-reader" aria-label={copy.brochure}>
        <div className="container brochure-reader__bar">
          <Link href={index + "?brand=" + model.brand} className="brochure-back">{copy.back}</Link>
          <BrochureModelAction href={catalogModelHref(lang, model)} locale={lang} className="button button--outline brochure-model-link" />
        </div>
        <div className="container brochure-reader__pending">
          <p>{copy.pending}</p>
          <a className="brochure-model-link" href={phone.href}>{copy.sales} · {phone.display}</a>
        </div>
      </section>
    </>
  );
}
