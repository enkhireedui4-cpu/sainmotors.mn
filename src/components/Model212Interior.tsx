import Image from "next/image";
import type { Model212Photo } from "@/content/terrain-212";
import type { Locale } from "@/lib/i18n";
import styles from "./terrain-212.module.css";

/** Cabin photography as a quiet grid: the first photo leads, the details follow. */
export function Model212Interior({ id, title, model, photos, locale }: {
  id: string; title: string; model: string; photos: readonly Model212Photo[]; locale: Locale;
}) {
  return <section id={id} className={styles.cabin} aria-labelledby={id + "-title"}>
    <div className="container">
      <h2 id={id + "-title"}>{title}</h2>
      <ul className={styles.cabinGrid}>
        {photos.map((photo, index) => <li key={photo.src}>
          <figure>
            <Image src={photo.src} width={photo.width} height={photo.height} alt={model + " · " + photo.caption[locale]}
              sizes={index === 0 ? "(max-width: 720px) 100vw, 66vw" : "(max-width: 720px) 100vw, 33vw"} loading="lazy" />
            <figcaption>{photo.caption[locale]}</figcaption>
          </figure>
        </li>)}
      </ul>
    </div>
  </section>;
}
