"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Model212Finish } from "@/content/terrain-212";
import type { Locale } from "@/lib/i18n";
import { Icon } from "./Icon";
import styles from "./terrain-212.module.css";

const counts = { mn: ["", "нэг", "хоёр", "гурван", "дөрвөн", "таван", "зургаан"], en: ["", "one", "two", "three", "four", "five", "six"] };

const copy = {
  mn: {
    colors: "Гадна өнгө", angle: "Харах өнцөг", previous: "Өмнөх өнцөг", next: "Дараах өнцөг", full: "Бүтэн дэлгэц", exit: "Бүтэн дэлгэцээс гарах",
    intro: (_model: string, count: number) => `212-ын кузовыг ${counts.mn[count] ?? count} өнгөөр харна уу.`,
  },
  en: {
    colors: "Exterior colour", angle: "Viewing angle", previous: "Previous angle", next: "Next angle", full: "Full screen", exit: "Exit full screen",
    intro: (model: string, count: number) => `Explore the ${model} in ${counts.en[count] ?? count} exterior finishes.`,
  },
};

export function Model212Exterior({ id, title, model, locale, finishes, preview, onPaintChange, additionalControls, children }: {
  id: string; title: string; model: string; locale: Locale; finishes: readonly Model212Finish[];
  preview?: { src: string; label: string };
  onPaintChange?: () => void;
  additionalControls?: ReactNode;
  children?: ReactNode;
}) {
  const text = copy[locale];
  const viewer = useRef<HTMLElement>(null);
  const drag = useRef<number | null>(null);
  const [selected, setSelected] = useState(0);
  const [angle, setAngle] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const { name, frames } = finishes[selected];
  const canRotate = !preview && frames.length > 1;
  const label = preview?.label ?? name[locale];

  useEffect(() => {
    const update = () => setFullscreen(document.fullscreenElement === viewer.current);
    document.addEventListener("fullscreenchange", update);
    return () => document.removeEventListener("fullscreenchange", update);
  }, []);

  const move = (direction: number) => setAngle(current => (current + direction + frames.length) % frames.length);

  async function toggleFullScreen() {
    try {
      if (document.fullscreenElement === viewer.current) await document.exitFullscreen();
      else await viewer.current?.requestFullscreen();
    } catch {
      // The regular angle controls remain available when fullscreen is unavailable.
    }
  }

  return <section ref={viewer} id={id} className={styles.viewer} aria-labelledby={id + "-title"}>
    <div className="container">
      <div className={styles.viewerLayout}>
        <div className={styles.paintPanel}>
          <h2 id={id + "-title"}>{title}</h2>
          <p className={styles.paintIntro}>{text.intro(model, finishes.length)}</p>
          <div className={styles.swatches} role="group" aria-label={text.colors}>
            {finishes.map((finish, index) => <button key={finish.name.en} type="button" aria-pressed={!preview && selected === index}
                aria-controls={id + "-stage"}
                onClick={() => {
                  setSelected(index);
                  setAngle(current => Math.min(current, finish.frames.length - 1));
                  onPaintChange?.();
                }}>
              <span className={styles.swatch} style={{ background: finish.color }} aria-hidden="true" />
              {finish.name[locale]}
            </button>)}
          </div>
          {additionalControls}
        </div>
        <figure className={styles.angleFigure}>
          <div id={id + "-stage"} className={styles.angleStage}>
            <Image src={preview?.src ?? frames[angle]} alt={model + " · " + label} fill sizes="(max-width: 920px) 100vw, 66vw"
              draggable={false} data-angle-image
              onPointerDown={event => {
                if (!canRotate || event.button !== 0) return;
                drag.current = event.clientX;
                event.currentTarget.setPointerCapture(event.pointerId);
              }}
              onPointerMove={event => {
                if (drag.current === null || Math.abs(event.clientX - drag.current) < 42) return;
                move(event.clientX < drag.current ? 1 : -1);
                drag.current = event.clientX;
              }}
              onLostPointerCapture={() => { drag.current = null; }} />
            {canRotate && <>
              <button type="button" className={styles.anglePrevious} aria-label={text.previous} onClick={() => move(-1)}>
                <Icon name="chevronLeft" />
              </button>
              <button type="button" className={styles.angleNext} aria-label={text.next} onClick={() => move(1)}>
                <Icon name="chevronRight" />
              </button>
            </>}
          </div>
          <figcaption className={styles.angleControls}>
            <span className={styles.paintName} aria-live="polite">{label}</span>
            {canRotate && <>
              <label className={styles.angleRange}>
                <span className="sr-only">{text.angle}</span>
                <input type="range" min="1" max={frames.length} value={angle + 1}
                  aria-valuetext={`${angle + 1} / ${frames.length}`}
                  onChange={event => setAngle(Number(event.target.value) - 1)} />
                <output>{angle + 1} / {frames.length}</output>
              </label>
              <button type="button" className={styles.fullscreen} onClick={() => void toggleFullScreen()}>
                {fullscreen ? text.exit : text.full}
              </button>
            </>}
          </figcaption>
        </figure>
      </div>
      {children}
    </div>
  </section>;
}
