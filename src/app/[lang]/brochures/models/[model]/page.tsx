import { CatalogModelProfile, catalogModelMetadata } from "@/components/CatalogModelProfile";
import { catalogModelHref, catalogModelPath, catalogModels, hasCatalogModelPage } from "@/content/brochures";
import { catalogCopy } from "@/content/brochure-copy";
import type { Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: Locale; model: string }> };

export const dynamicParams = false;

function cheryModel(id: string) {
  return catalogModels.find(model => model.id === id && model.brand === "chery");
}

export function generateStaticParams() {
  return catalogModels.filter(model => model.brand === "chery" || (hasCatalogModelPage(model) &&
    (model.brand === "soueast" || model.brand === "212" || model.brand === "riddara" || catalogModelPath(model.id).startsWith("brochures/models/"))))
    .map(({ id }) => ({ model: id }));
}

export async function generateMetadata({ params }: Props) {
  const { lang, model } = await params;
  const chery = cheryModel(model);
  if (chery) {
    return pageMetadata({ locale: lang, path: catalogModelPath(model), title: "CHERY " + chery.name, description: catalogCopy[lang].manufacturer });
  }
  return catalogModelMetadata(lang, model);
}

export default async function CatalogModelPage({ params }: Props) {
  const { lang, model } = await params;
  const chery = cheryModel(model);
  const official = chery ? catalogModelHref(lang, chery) : undefined;
  if (chery && official) {
    return (
      <section className="container brochure-reader__pending">
        <meta httpEquiv="refresh" content={`0;url=${official}`} />
        <h1 translate="no">CHERY {chery.name}</h1>
        <a className="text-link" href={official}>{catalogCopy[lang].manufacturer}</a>
      </section>
    );
  }
  return <CatalogModelProfile lang={lang} id={model} />;
}
