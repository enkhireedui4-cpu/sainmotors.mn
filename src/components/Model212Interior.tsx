import Image from "next/image";
import type { Model212Photo } from "@/content/terrain-212";
import type { Locale } from "@/lib/i18n";
import styles from "./terrain-212.module.css";

/** Cabin photography as an even grid of captioned cards, like the BESTUNE T77 cabin section. */
export function Model212Interior({ id, title, model, photos, locale }: {
  id: string; title: string; model: string; photos: readonly Model212Photo[]; locale: Locale;
}) {
  return <section id={id} className={styles.cabin} aria-labelledby={id + "-title"}>
    <div className="container">
      <h2 id={id + "-title"}>{title}</h2>
      <div className={styles.cabinGrid}>
        {photos.map(photo => <figure key={photo.src}>
          <Image src={photo.src} width={photo.width} height={photo.height} alt={model + " · " + photo.caption[locale]}
            sizes="(max-width: 530px) 100vw, (max-width: 740px) 50vw, 33vw" loading="lazy" />
          <figcaption><h3>{photo.caption[locale]}</h3><p>{photo.body[locale]}</p></figcaption>
        </figure>)}
      </div>
    </div>
  </section>;
}
