import Link from "next/link";
import { ui } from "@/content";
import { catalogCopy } from "@/content/brochure-copy";
import { brandCatalogueModels, catalogModelHref } from "@/content/brochures";
import type { Brand } from "@/content/types";
import { localePath, type Locale } from "@/lib/i18n";
import { pageHref } from "@/lib/routes";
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
        <Link href={modelId ? range : pageHref(locale, "brands")} className={styles.mark}
          aria-label={modelId ? label : ui.nav.brands[locale]} prefetch={false}>
          <Icon name="arrowLeft" size={15} />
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
        <Link className={styles.showroom} href={showroom} prefetch={false}>{catalogCopy[locale].showroom}<Icon name="arrowUpRight" size={16} /></Link>
      </div>
    </nav>
  );
}
