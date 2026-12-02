import Link from "next/link";
import { ui } from "@/content";
import type { InternalBrand } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { pageHref } from "@/lib/routes";
import { BrandMark } from "./BrandMark";
import { Icon } from "./Icon";
import styles from "./brand-range.module.css";

type NavigationLink = { href: string; label: string };

export function BrandRangeNavigation({ brand, locale, label, models, showroom }: {
  brand: InternalBrand; locale: Locale; label: string; models: readonly NavigationLink[]; showroom: NavigationLink;
}) {
  return (
    <nav className={styles.range} aria-label={label} data-brand-range={brand.slug} data-many-models={models.length > 3 || undefined}>
      <div className={`container ${styles.rangeInner}`}>
        <Link className={styles.mark} href={pageHref(locale, "brands")} aria-label={ui.nav.brands[locale]} prefetch={false}>
          <Icon name="arrowLeft" size={15} />
          <BrandMark brand={brand} locale={locale} decorative lazy={false} onDark />
        </Link>
        <ul className={styles.modelLinks} role="list">
          {models.map(model => <li key={model.label}>
            <Link href={model.href} prefetch={false} translate="no">{model.label}</Link>
          </li>)}
        </ul>
        <Link className={styles.rangeShowroom} href={showroom.href} prefetch={false}>
          {showroom.label}<Icon name="arrowUpRight" size={15} />
        </Link>
      </div>
    </nav>
  );
}
