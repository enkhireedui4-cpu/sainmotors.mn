import Link from "next/link";
import type { AnchorHTMLAttributes } from "react";
import { brandHref, brochureBrandHref } from "@/lib/routes";
import type { Locale } from "@/lib/i18n";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  locale: Locale;
  slug: string;
  prefetch?: boolean;
};

export function BrandLink({ locale, slug, prefetch = false, tabIndex, ...props }: Props) {
  const href = brandHref(locale, slug) ?? brochureBrandHref(locale, slug);
  return <Link href={href} prefetch={prefetch} tabIndex={tabIndex} {...props} />;
}
