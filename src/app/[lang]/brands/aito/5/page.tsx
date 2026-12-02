import { notFound } from "next/navigation";
import { Aito5Profile, aito5Description } from "@/components/Aito5Profile";
import { getInternalBrand } from "@/content";
import { aito5Hero } from "@/content/aito-5";
import type { Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  return pageMetadata({
    locale: lang,
    path: "brands/aito/5",
    title: "AITO 5",
    description: aito5Description(lang),
    image: { src: aito5Hero.src, width: aito5Hero.width, height: aito5Hero.height, alt: aito5Hero.alt[lang] },
  });
}

export default async function Aito5Page({ params }: Props) {
  const { lang } = await params;
  const brand = getInternalBrand("aito");
  if (!brand) notFound();
  return <Aito5Profile brand={brand} locale={lang} />;
}
