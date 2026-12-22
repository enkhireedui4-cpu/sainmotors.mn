"use client";

import { useState } from "react";
import type { SoueastView } from "@/content/soueast-models";
import type { Locale } from "@/lib/i18n";
import { Icon } from "./Icon";
import { Image } from "./Image";
import styles from "./soueast-model.module.css";

export function SoueastPhotoPicker({ id, title, description, options, locale, kind, chapter = false, arrows = false }: {
  id: string;
  title: string;
  description?: string;
  options: readonly SoueastView[];
  locale: Locale;
  kind: "exterior" | "interior";
  chapter?: boolean;
  arrows?: boolean;
}) {
  const [selected, setSelected] = useState(0);
  const { image, name } = options[selected];
  const { width, height } = options[0].image;
  const preview = id + "-preview";
  const Heading = chapter ? "h3" : "h2";
  return (
    <section id={id} className={styles.picker} data-kind={kind} data-chapter={chapter} aria-labelledby={id + "-heading"}>
      <div className={`container ${styles.pickerLayout}`}>
        <div className={styles.pickerIntro}>
          <Heading id={id + "-heading"}>{title}</Heading>
          {description && <p>{description}</p>}
        </div>
        <figure id={preview} className={styles.preview}>
          <div className={styles.previewImage} style={{ aspectRatio: width / height }}>
            <Image key={image.src} src={image.src} alt={image.alt[locale]} width={image.width} height={image.height} />
          </div>
          <figcaption>
            <span aria-live="polite">{name[locale]}</span>
            {arrows && <div className={styles.slideArrows}>
              <button type="button" aria-label={locale === "mn" ? "Өмнөх зураг" : "Previous photo"}
                onClick={() => setSelected(index => (index - 1 + options.length) % options.length)}>
                <Icon name="chevronLeft" />
              </button>
              <button type="button" aria-label={locale === "mn" ? "Дараах зураг" : "Next photo"}
                onClick={() => setSelected(index => (index + 1) % options.length)}>
                <Icon name="chevronRight" />
              </button>
            </div>}
          </figcaption>
        </figure>
        {options.length > 1 && <div className={styles.options} role="group" aria-labelledby={id + "-heading"}>
              {options.map((option, index) => (
                <button key={option.image.src} type="button" aria-pressed={index === selected} aria-controls={preview}
                  onClick={() => setSelected(index)}>
                  {option.name[locale]}
                </button>
              ))}
            </div>}
      </div>
    </section>
  );
}
