"use client";

import { useRef, useState, type PointerEvent } from "react";
import type { SoueastFilm } from "@/content/soueast-models";
import type { Locale } from "@/lib/i18n";
import styles from "./soueast-model.module.css";

const copy = {
  mn: {
    title: "360° үзүүлэн",
    paint: "Гадна өнгө",
    rotate: "Машин дээр дарж эсвэл чирж эргүүлнэ.",
    turn: "Машин эргүүлэх",
    variant: (model: string) => `${model} DM хувилбар`,
  },
  en: {
    title: "360° view",
    paint: "Exterior colour",
    rotate: "Click or drag the car to rotate it.",
    turn: "Rotate the car",
    variant: (model: string) => `${model} DM version`,
  },
};

export function SoueastConfigurator({ id, modelName, locale, src }: {
  id: string; modelName: string; locale: Locale; src: string;
}) {
  const text = copy[locale];
  const coverProviderMark = modelName === "S06" || modelName === "S08";

  return (
    <section id={id} className={`container ${styles.configurator}`} aria-labelledby={id + "-heading"}>
      <div className={styles.configuratorHeader}>
        <h2 id={id + "-heading"}>{text.title}</h2>
        <p>{text.variant(modelName)}</p>
      </div>
      <div className={styles.configuratorViewport} data-cover-provider-mark={coverProviderMark || undefined}>
        <iframe className={styles.configuratorFrame} src={src} title={text.title} loading="lazy" allowFullScreen
          sandbox="allow-scripts allow-same-origin allow-pointer-lock" referrerPolicy="no-referrer" />
      </div>
    </section>
  );
}

export function SoueastRotation({ id, locale, films }: {
  id: string; locale: Locale; films: readonly SoueastFilm[];
}) {
  const text = copy[locale];
  const [selected, setSelected] = useState(0);
  const [angle, setAngle] = useState(0);
  const [hasSeeked, setHasSeeked] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const drag = useRef<{ pointer: number; x: number; angle: number }>(null);
  const dragged = useRef(false);
  const film = films[selected];

  function changeAngle(next: number) {
    const normalized = (next % 360 + 360) % 360;
    setAngle(normalized);
    setHasSeeked(true);
    const player = video.current;
    if (player && Number.isFinite(player.duration)) {
      player.pause();
      player.currentTime = Math.min(normalized / 360 * player.duration, Math.max(0, player.duration - .04));
    }
  }

  function startDrag(event: PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0 || !event.isPrimary) return;
    dragged.current = false;
    drag.current = { pointer: event.pointerId, x: event.clientX, angle };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveDrag(event: PointerEvent<HTMLButtonElement>) {
    const start = drag.current;
    if (!start || start.pointer !== event.pointerId) return;
    const distance = event.clientX - start.x;
    if (!dragged.current && Math.abs(distance) < 5) return;
    dragged.current = true;
    changeAngle(Math.round(start.angle - distance / event.currentTarget.clientWidth * 360));
  }

  return (
    <section id={id} className={`container ${styles.configurator}`} aria-labelledby={id + "-heading"}>
      <div className={styles.configuratorHeader}>
        <h2 id={id + "-heading"}>{text.title}</h2>
        <p>{text.rotate}</p>
      </div>
      <div className={styles.rotation}>
        <button type="button" className={styles.rotationStage}
          aria-label={`${text.turn} · ${film.name[locale]} · ${angle}°`} aria-keyshortcuts="ArrowLeft ArrowRight"
          onPointerDown={startDrag} onPointerMove={moveDrag} onLostPointerCapture={() => { drag.current = null; }}
          onClick={event => {
            if (!dragged.current || event.detail === 0) changeAngle(angle + 12);
            dragged.current = false;
          }}
          onKeyDown={event => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            changeAngle(angle + (event.key === "ArrowLeft" ? -12 : 12));
          }}>
          <video key={film.src} ref={video} src={film.src} poster={hasSeeked ? undefined : film.poster}
            aria-hidden="true" preload="metadata" muted playsInline
            onLoadedMetadata={() => { if (hasSeeked) changeAngle(angle); }} />
        </button>
        <div className={styles.rotationControls}>
          <div className={styles.options} role="group" aria-label={text.paint}>
            {films.map((option, index) => <button key={option.src} type="button" aria-pressed={index === selected}
              onClick={() => {
                if (index === selected) return;
                setSelected(index);
                setHasSeeked(false);
                setAngle(0);
              }}>
              {option.name[locale]}
            </button>)}
          </div>
        </div>
      </div>
    </section>
  );
}
