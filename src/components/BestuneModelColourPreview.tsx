"use client";

import Image from "next/image";
import { useState } from "react";
import type { BestuneColour, BestunePhoto } from "@/content/bestune-suv";
import type { Locale } from "@/lib/i18n";
import styles from "./bestune-t77.module.css";
import profile from "./bestune-suv.module.css";

export function BestuneModelColourPreview({ id, colours, fallback, locale }: {
  id: string; colours: readonly BestuneColour[]; fallback: BestunePhoto; locale: Locale;
}) {
  const [selected, select] = useState(0);
  const current = colours[selected];
  const photo = current.photo ?? fallback;
  const mn = locale === "mn";

  return <section id={id} className={styles.colors} aria-labelledby={id + "-heading"}>
    <div className={`container ${styles.colorLayout}`}>
      <div>
        <h2 id={id + "-heading"}>{mn ? "Гадна өнгө" : "Exterior colours"}</h2>
        <p aria-live="polite" className={styles.colorName}>{current.name[locale]}</p>
        <div className={styles.swatches} role="group" aria-label={mn ? "Өнгө сонгох" : "Choose a colour"}>
          {colours.map(({ name, hex }, index) => <button key={name.en} type="button"
            aria-label={name[locale]} aria-pressed={index === selected} onClick={() => select(index)}>
            <span style={{ backgroundColor: hex }} />
          </button>)}
        </div>
        <p className={styles.muted}>{mn ? "Бэлэн өнгөний сонголтыг Сансар шоурумаас лавлана уу." : "Check current colour availability with the Sansar showroom."}</p>
      </div>
      <div className={profile.colourPhoto}>
        <Image {...photo} alt={photo.alt[locale]} loading="lazy" />
      </div>
    </div>
  </section>;
}
