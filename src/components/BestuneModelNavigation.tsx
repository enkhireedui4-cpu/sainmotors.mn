import Link from "next/link";
import { catalogCopy } from "@/content/brochure-copy";
import { brandCatalogueModels, catalogModelHref } from "@/content/brochures";
import type { Brand } from "@/content/types";
import { localePath, type Locale } from "@/lib/i18n";
import { BrandMark } from "./BrandMark";
import { BrochureModelAction } from "./BrochureModelAction";
import { Icon } from "./Icon";
import styles from "./bestune-t77.module.css";

export function BestuneModelNavigation({ brand, modelId, locale, showroom }: {
  brand: Brand; modelId?: string; locale: Locale; showroom: string;
}) {
  const range = localePath(locale, "brands/bestune");
  const label = locale === "mn" ? "BESTUNE загварууд" : "BESTUNE models";
  return (
    <nav className={styles.rangeBar} aria-label={label}>
      <div className={`container ${styles.rangeInner}`}>
        <Link href={range} className={styles.mark} aria-label={brand.name} aria-current={modelId ? undefined : "page"}>
          <BrandMark brand={brand} locale={locale} decorative lazy={false} onDark />
        </Link>
        <ul className={styles.models} role="list">
          {brandCatalogueModels(brand.slug).map(model => (
            <li key={model.id}>
              <BrochureModelAction href={catalogModelHref(locale, model)} current={model.id === modelId ? "page" : undefined}
                label={model.name} className={styles.modelTab} statusClassName={styles.modelStatus} locale={locale} />
            </li>
          ))}
        </ul>
        <Link className={styles.showroom} href={showroom}>{catalogCopy[locale].showroom}<Icon name="arrowUpRight" size={16} /></Link>
      </div>
    </nav>
  );
}
