"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { Icon } from "./Icon";
import styles from "./bestune-t77.module.css";

export function BestuneModelGallery({ id, locale, photos }: {
  id: string;
  locale: Locale;
  photos: readonly { src: string; width: number; height: number; alt: string }[];
}) {
  const [selected, select] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const mn = locale === "mn";
  const count = photos.length;
  const title = mn ? "Зургийн цомог" : "Photo gallery";
  const advance = (step: number) => select(index => (index + step + count) % count);
  const openLabel = mn ? "Зураг томруулах" : "Enlarge photograph";

  return <section id={id} className={`container ${styles.section}`} aria-labelledby={id + "-heading"}>
    <h2 id={id + "-heading"}>{title}</h2>
    <ul className={styles.gallery} role="list">
      {photos.map((photo, index) => <li key={photo.src}>
        <button type="button" aria-label={`${openLabel} ${index + 1} · ${photo.alt}`}
          onClick={() => { select(index); dialog.current?.showModal(); }}>
          <Image src={photo.src} width={photo.width} height={photo.height} alt={photo.alt} loading="lazy" draggable={false} />
          <span aria-hidden="true"><Icon name="arrowUpRight" size={16} /></span>
        </button>
      </li>)}
    </ul>
    <dialog ref={dialog} className={styles.lightbox} aria-label={title} data-photo-viewer
      onKeyDown={event => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          advance(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}>
      <div className={styles.lightboxHeader}>
        <p aria-live="polite">{selected + 1} / {count} · {photos[selected].alt}</p>
        <button type="button" aria-label={mn ? "Хаах" : "Close"} onClick={() => dialog.current?.close()}>
          <Icon name="close" />
        </button>
      </div>
      <Image src={photos[selected].src} width={photos[selected].width} height={photos[selected].height}
        alt={photos[selected].alt} loading="lazy" draggable={false} />
      <div className={styles.lightboxNav}>
        <button type="button" aria-label={mn ? "Өмнөх зураг" : "Previous photograph"} onClick={() => advance(-1)}><Icon name="arrowLeft" /></button>
        <button type="button" aria-label={mn ? "Дараах зураг" : "Next photograph"} onClick={() => advance(1)}><Icon name="arrowRight" /></button>
      </div>
    </dialog>
  </section>;
}
