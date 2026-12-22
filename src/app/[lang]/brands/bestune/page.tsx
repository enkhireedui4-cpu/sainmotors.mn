import type { Metadata } from "next";
import { BestuneBrandProfile } from "@/components/BestuneBrandProfile";
import { getInternalBrand } from "@/content";
import { brandMetadata } from "@/lib/brand-metadata";
import type { Locale } from "@/lib/i18n";
import "../../brochures/brochures.css";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return brandMetadata("bestune", (await params).lang as Locale);
}

export default async function Page({ params }: Props) {
  return <BestuneBrandProfile brand={getInternalBrand("bestune")!} locale={(await params).lang as Locale} />;
}
