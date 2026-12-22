import type { Metadata } from "next";
import { AitoBrandProfile } from "@/components/AitoBrandProfile";
import { getInternalBrand } from "@/content";
import { brandMetadata } from "@/lib/brand-metadata";
import type { Locale } from "@/lib/i18n";
import "../../brochures/brochures.css";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return brandMetadata("aito", (await params).lang as Locale);
}

export default async function Page({ params }: Props) {
  return <AitoBrandProfile brand={getInternalBrand("aito")!} locale={(await params).lang as Locale} />;
}
