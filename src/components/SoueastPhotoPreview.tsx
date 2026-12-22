"use client";

import { useEffect, useRef, useState } from "react";
import type { SoueastView } from "@/content/soueast-models";
import type { Locale } from "@/lib/i18n";
import { Icon } from "./Icon";
import { Image } from "./Image";
import styles from "./soueast-model.module.css";

const labels = {
  mn: {
    preview: "Зураг үзэх", open: "Зураг томруулах", close: "Хаах",
    previous: "Өмнөх зураг", next: "Дараах зураг", thumbnails: "Жижиг зургууд",
  },
  en: {
    preview: "Photo viewer", open: "Enlarge photo", close: "Close",
    previous: "Previous photo", next: "Next photo", thumbnails: "Thumbnails",
  },
};

export function SoueastPhotoPreview({ photos, locale }: { photos: readonly SoueastView[]; locale: Locale }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const activeThumbnail = useRef<HTMLButtonElement>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const photo = selected === null ? undefined : photos[selected];
  const text = labels[locale];
  const canBrowse = photos.length > 1;

  useEffect(() => {
    activeThumbnail.current?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [selected]);

  function move(direction: number) {
    setSelected(index => index === null ? null : (index + direction + photos.length) % photos.length);
  }

  return (
    <>
      <ul className={styles.photoGrid} role="list">
        {photos.map(({ image, name }, index) => (
          <li key={image.src}>
            <button className={styles.photoTile} type="button" aria-haspopup="dialog"
              aria-label={`${text.open} · ${name[locale]}`}
              onClick={event => {
                opener.current = event.currentTarget;
                dialog.current?.showModal();
                setSelected(index);
              }}>
              <Image tile src={image.src} width={image.width} height={image.height} alt={image.alt[locale]} draggable={false}
                sizes="(max-width: 767px) 100vw, 33vw" />
              <span>{name[locale]}</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog ref={dialog} className={styles.photoDialog} aria-label={text.preview} data-photo-viewer
        onClose={() => { setSelected(null); opener.current?.focus({ preventScroll: true }); }}
        onClick={({ target, currentTarget, clientX, clientY }) => {
          if (target !== currentTarget) return;
          const { left, right, top, bottom } = currentTarget.getBoundingClientRect();
          if (clientX < left || clientX >= right || clientY < top || clientY >= bottom) currentTarget.close();
        }}
        onKeyDown={event => {
          if (!canBrowse || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }}>
        <div className={styles.photoDialogHeader}>
          <p aria-live="polite">{photo?.name[locale]}</p>
          <button type="button" aria-label={text.close} onClick={() => dialog.current?.close()}>
            <Icon name="close" />
          </button>
        </div>
        {photo && <>
          <div className={styles.photoDialogStage}>
            <Image className={styles.photoDialogImage} src={photo.image.src} alt={photo.image.alt[locale]}
              width={photo.image.width} height={photo.image.height} loading="eager" draggable={false}
              sizes={`(max-width: 767px) 100vw, ${photo.image.width}px`} />
            {canBrowse && <>
              <button type="button" data-direction="previous" aria-label={text.previous} onClick={() => move(-1)}>
                <Icon name="chevronLeft" />
              </button>
              <button type="button" data-direction="next" aria-label={text.next} onClick={() => move(1)}>
                <Icon name="chevronRight" />
              </button>
            </>}
          </div>
          {canBrowse && <div className={styles.photoDialogThumbnails} role="group" aria-label={text.thumbnails}>
            {photos.map(({ image, name }, index) => (
              <button ref={index === selected ? activeThumbnail : undefined} key={image.src}
                type="button" aria-label={name[locale]} aria-pressed={index === selected}
                onClick={() => setSelected(index)}>
                <Image tile src={image.src} width={image.width} height={image.height} alt="" draggable={false} />
              </button>
            ))}
          </div>}
        </>}
      </dialog>
    </>
  );
}
