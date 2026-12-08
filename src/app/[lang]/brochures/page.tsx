import type { Metadata } from "next";
import { BrochureCatalog } from "@/components/BrochureCatalog";
import type { BrochureGroup } from "@/components/BrochureModelGrid";
import { PageBand } from "@/components/PageBand";
import { getBrands } from "@/content";
import { catalogModels, catalogueRangeCard, listedInRange } from "@/content/brochures";
import { catalogCopy } from "@/content/brochure-copy";
import type { Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import "./brochures.css";

type Props = { params: Promise<{ lang: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const copy = catalogCopy[lang];
  return pageMetadata({ locale: lang, path: "brochures", title: copy.title, description: copy.intro });
}

export default async function BrochuresPage({ params }: Props) {
  const { lang } = await params;
  const copy = catalogCopy[lang];
  const brands = new Map(getBrands().map(brand => [brand.slug, brand]));
  const groups = new Map<string, BrochureGroup>();
  for (const model of catalogModels.filter(listedInRange)) {
    const group = groups.get(model.brand) ?? { id: model.brand, name: brands.get(model.brand)?.name ?? model.brand, models: [] };
    const card = catalogueRangeCard(lang, model);
    groups.set(model.brand, { ...group, models: [...group.models, card] });
  }
  const brandOrder = (id: string) => brands.get(id)?.order ?? Number.MAX_SAFE_INTEGER;
  const orderedGroups = [...groups.values()].sort((first, second) => brandOrder(first.id) - brandOrder(second.id));

  return (
    <>
      <PageBand locale={lang} title={copy.title} className="brochure-hero">
        <p>{copy.intro}</p>
      </PageBand>
      <BrochureCatalog groups={orderedGroups} locale={lang} />
    </>
  );
}
