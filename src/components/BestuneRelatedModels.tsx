import { catalogCard, type CatalogModel } from "@/content/brochures";
import type { Locale } from "@/lib/i18n";
import { BrochureModelGrid } from "./BrochureModelGrid";
import styles from "./bestune-suv.module.css";

export function BestuneRelatedModels({ id, locale, models }: {
  id: string; locale: Locale; models: readonly CatalogModel[];
}) {
  if (models.length === 0) return null;

  const headingId = id + "-heading";
  const group = { id: "bestune", name: "BESTUNE", models: models.map(model => catalogCard(locale, model)) };

  return (
    <section id={id} className={styles.surface} aria-labelledby={headingId}>
      <div className={`container brand-catalogue ${styles.related}`}>
        <h2 id={headingId}>{locale === "mn" ? "Бусад BESTUNE загвар" : "Other BESTUNE models"}</h2>
        <BrochureModelGrid group={group} locale={locale} headingLevel={3} />
      </div>
    </section>
  );
}
