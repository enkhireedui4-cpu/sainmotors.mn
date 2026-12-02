"use client";

import { useState } from "react";
import type { AitoFeatureOptions } from "@/content/aito";
import type { Locale } from "@/lib/i18n";
import { AitoImage } from "./AitoImage";
import styles from "./aito-model.module.css";

export function AitoSwitcher({ id, locale, treatment, title, intro, features, seating }: {
  id: string;
  locale: Locale;
  treatment: "exterior" | "interior" | "technology";
  title: string;
  intro: string;
} & AitoFeatureOptions) {
  const [seatingIndex, setSeatingIndex] = useState(0);
  const [selected, setSelected] = useState(0);
  const seatingLayout = seating?.[seatingIndex];
  const options = seating ? seating[seatingIndex].features : features;
  const feature = options[selected];
  const previewId = id + "-preview";

  return <section id={id} className={styles.switcher} data-treatment={treatment} aria-labelledby={id + "-heading"}>
    <div className="container">
      <div className={styles.switcherLayout}>
        <div className={styles.switcherControls}>
          <h2 id={id + "-heading"}>{title}</h2>
          <p>{intro}</p>
          {seating && <div className={styles.options} data-options="seating" role="group"
            aria-label={locale === "mn" ? "Суудлын байрлал" : "Seating layout"}>
            {seating.map((layout, index) => <button key={layout.title.en} type="button"
              aria-pressed={index === seatingIndex} aria-controls={previewId} onClick={() => {
                const matchingColour = layout.features.findIndex(option => option.title.en === feature.title.en);
                setSeatingIndex(index);
                setSelected(Math.max(0, matchingColour));
              }}>
              {layout.title[locale]}
            </button>)}
          </div>}
          <div className={styles.options} role="group" aria-label={title}>
            {options.map((item, index) => <button key={item.title.en} type="button" aria-pressed={index === selected}
              aria-controls={previewId} onClick={() => setSelected(index)}>
              {item.swatch && <span className={styles.swatch} style={{ backgroundColor: item.swatch }} aria-hidden="true" />}
              {item.title[locale]}
            </button>)}
          </div>
          {feature.description && <p className={styles.selectionDetail} aria-live="polite">{feature.description[locale]}</p>}
        </div>
        <figure id={previewId} className={styles.preview}>
          <AitoImage photo={feature.photo} locale={locale} />
          <figcaption aria-live="polite">
            {seatingLayout && seatingLayout.title[locale] + " · "}{feature.title[locale]}
          </figcaption>
        </figure>
      </div>
    </div>
  </section>;
}
