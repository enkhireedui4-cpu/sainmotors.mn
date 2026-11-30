"use client";

import Image from "next/image";
import { useState } from "react";
import { t77Colors, t77Gallery, t77Images } from "@/content/bestune-t77";
import type { Locale } from "@/lib/i18n";
import { BestuneModelGallery } from "./BestuneModelGallery";
import styles from "./bestune-t77.module.css";

export function BestuneT77Colors({ locale }: { locale: Locale }) {
  const [selected, select] = useState(0);
  const current = t77Colors[selected];
  const mn = locale === "mn";

  return <section id="t77-colors" className={styles.colors} aria-labelledby="t77-colors-heading">
    <div className={`container ${styles.colorLayout}`}>
      <div>
        <h2 id="t77-colors-heading">{mn ? "Гадна өнгө" : "Exterior colours"}</h2>
        <p aria-live="polite" className={styles.colorName} translate="no">{current.name}</p>
        <div className={styles.swatches} role="group" aria-label={mn ? "Өнгө сонгох" : "Choose a colour"}>
          {t77Colors.map((color, index) => <button key={color.image} type="button"
            aria-label={color.name} aria-pressed={index === selected} onClick={() => select(index)}>
            <span style={{ backgroundColor: color.hex }} />
          </button>)}
        </div>
        <p className={styles.muted}>{mn ? "Зураг дээрх өнгөнүүд жишээ болно. Бэлэн өнгийг шоурумаас лавлана уу." : "Colours are illustrative. Check availability with the showroom."}</p>
      </div>
      <Image {...t77Images[current.image]} alt={`BESTUNE T77 · ${current.name}`} loading="lazy" />
    </div>
  </section>;
}

export function BestuneT77Gallery({ locale, localPhotos }: {
  locale: Locale; localPhotos: readonly { src: string; width: number; height: number }[];
}) {
  const mn = locale === "mn";
  const photos = [
    ...t77Gallery.map((alt, index) => ({ ...t77Images["gallery-" + (index + 1)], alt: alt[locale] })),
    ...localPhotos.map((photo, index) => ({ ...photo, alt: mn ? "Сайн Моторсын T77 зураг " + (index + 1) : "Sain Motors T77 photo " + (index + 1) })),
  ];
  return <BestuneModelGallery id="t77-gallery" locale={locale} photos={photos} />;
}
