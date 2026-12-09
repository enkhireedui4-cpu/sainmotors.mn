"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Model212GalleryPhoto } from "@/content/terrain-212";
import type { Locale } from "@/lib/i18n";
import { Icon } from "./Icon";
import styles from "./model-212-story.module.css";

type Choice = { photo: Model212GalleryPhoto; label: string; description?: string; colour?: string };

const motionPreference = "(prefers-reduced-motion: reduce)";
const reducedMotion = () => window.matchMedia(motionPreference).matches;
function watchMotionPreference(notify: () => void) {
  const media = window.matchMedia(motionPreference);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}

export function Model212ImageSwitcher({ id, label, choices, locale, autoRotate = false }: {
  id: string; label: string; choices: readonly Choice[]; locale: Locale; autoRotate?: boolean;
}) {
  const [selected, setSelected] = useState(0);
  const [playing, setPlaying] = useState(autoRotate);
  const stage = useRef<HTMLDivElement>(null);
  const pointerStart = useRef<number | null>(null);
  const reduce = useSyncExternalStore(watchMotionPreference, reducedMotion, () => true);
  const rotate = autoRotate && !reduce && playing;
  const mn = locale === "mn";
  const active = choices[selected];
  const stageId = `${id}-image`;

  useEffect(() => {
    const element = stage.current;
    if (!rotate || !element) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (entry.isIntersecting) timer = setInterval(() => {
        if (document.visibilityState === "visible") setSelected(index => (index + 1) % choices.length);
      }, 5000);
    }, { threshold: .35 });
    observer.observe(element);
    return () => { observer.disconnect(); clearInterval(timer); };
  }, [choices.length, rotate]);

  function move(direction: number) {
    setPlaying(false);
    setSelected(index => (index + direction + choices.length) % choices.length);
  }

  return <div className={styles.switcher}>
    <div ref={stage} className={styles.stage} id={stageId}
      onPointerDown={event => {
        if (!event.isPrimary || event.button !== 0) return;
        pointerStart.current = event.clientX;
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerUp={event => {
        if (pointerStart.current === null) return;
        const distance = event.clientX - pointerStart.current;
        pointerStart.current = null;
        if (Math.abs(distance) >= 50) move(distance < 0 ? 1 : -1);
      }}
      onLostPointerCapture={() => { pointerStart.current = null; }}>
      <Image src={active.photo.src} width={active.photo.width} height={active.photo.height} alt={active.photo.alt[locale]} loading="lazy" draggable={false} />
    </div>
    <div className={styles.switcherControls}>
      <div className={styles.choices} role="group" aria-label={label}>
        {choices.map((choice, index) => <button key={choice.label} type="button" aria-pressed={selected === index}
          aria-controls={stageId} onClick={() => { setPlaying(false); setSelected(index); }}>
          {choice.colour && <span aria-hidden="true" className={styles.swatch} style={{ backgroundColor: choice.colour }} />}
          {choice.label}
        </button>)}
      </div>
      <div className={styles.arrows}>
        {autoRotate && !reduce && <button type="button" className={styles.playback} onClick={() => setPlaying(current => !current)}>
          {playing ? (mn ? "Түр зогсоох" : "Pause") : (mn ? "Автоматаар үзэх" : "Play")}
        </button>}
        <button type="button" aria-label={mn ? "Өмнөх зураг" : "Previous view"} onClick={() => move(-1)}>
          <Icon name="chevronLeft" size={19} />
        </button>
        <button type="button" aria-label={mn ? "Дараах зураг" : "Next view"} onClick={() => move(1)}>
          <Icon name="chevronRight" size={19} />
        </button>
      </div>
    </div>
    <div aria-live={rotate ? "off" : "polite"} className={active.description ? styles.selectedDescription : "sr-only"}>
      {active.description ?? active.label}
    </div>
  </div>;
}
