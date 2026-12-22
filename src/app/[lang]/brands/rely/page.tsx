import type { Metadata } from "next";
import { RelyR8Page } from "@/components/RelyR8Page";
import { getInternalBrand } from "@/content";
import { brandMetadata } from "@/lib/brand-metadata";
import type { Locale } from "@/lib/i18n";
import "../../brochures/brochures.css";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return brandMetadata("rely", (await params).lang as Locale);
}

export default async function Page({ params }: Props) {
  return <RelyR8Page brand={getInternalBrand("rely")!} locale={(await params).lang as Locale} />;
}
