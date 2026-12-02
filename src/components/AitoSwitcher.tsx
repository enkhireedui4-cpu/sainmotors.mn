"use client";

import { useState } from "react";
import type { AitoFeature } from "@/content/aito";
import type { Locale } from "@/lib/i18n";
import { AitoImage } from "./AitoImage";
import styles from "./aito-model.module.css";

export function AitoSwitcher({ id, locale, treatment, title, intro, features }: {
  id: string;
  locale: Locale;
  treatment: "exterior" | "interior" | "technology";
  title: string;
  intro: string;
  features: readonly AitoFeature[];
}) {
  const [selected, setSelected] = useState(0);
  const feature = features[selected];
  const previewId = id + "-preview";

  return <section id={id} className={styles.switcher} data-treatment={treatment} aria-labelledby={id + "-heading"}>
    <div className="container">
      <div className={styles.switcherLayout}>
        <div className={styles.switcherControls}>
          <h2 id={id + "-heading"}>{title}</h2>
          <p>{intro}</p>
          <div className={styles.options} role="group" aria-label={title}>
            {features.map((item, index) => <button key={item.title.en} type="button" aria-pressed={index === selected}
              aria-controls={previewId} onClick={() => setSelected(index)}>
              {item.swatch && <span className={styles.swatch} style={{ backgroundColor: item.swatch }} aria-hidden="true" />}
              {item.title[locale]}
            </button>)}
          </div>
          {feature.description && <p className={styles.selectionDetail} aria-live="polite">{feature.description[locale]}</p>}
        </div>
        <figure id={previewId} className={styles.preview}>
          <AitoImage photo={feature.photo} locale={locale} />
          <figcaption aria-live="polite">{feature.title[locale]}</figcaption>
        </figure>
      </div>
    </div>
  </section>;
}
