"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type PointerEvent } from "react";
import type { SoueastFilm } from "@/content/soueast-models";
import type { Locale } from "@/lib/i18n";
import { Icon } from "./Icon";
import styles from "./soueast-model.module.css";

const copy = {
  mn: {
    title: "360° үзүүлэн",
    paint: "Гадна өнгө",
    rotate: "Машин дээр дарж эсвэл чирж эргүүлнэ.",
    turn: "Машин эргүүлэх",
    loading: "360° үзүүлэн ачаалж байна…",
    unavailable: "360° үзүүлэн ачаалсангүй.",
    play: "Автоматаар эргүүлэх",
    pause: "Автомат эргэлтийг түр зогсоох",
  },
  en: {
    title: "360° view",
    paint: "Exterior colour",
    rotate: "Click or drag the car to rotate it.",
    turn: "Rotate the car",
    loading: "Loading the 360° view…",
    unavailable: "The 360° view is unavailable.",
    play: "Rotate automatically",
    pause: "Pause automatic rotation",
  },
};

const motionQuery = "(prefers-reduced-motion: reduce)";
const resumeDelay = 3000;
const wrapAngle = (angle: number) => (angle % 360 + 360) % 360;

function subscribeToMotionPreference(notify: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

export function SoueastRotation({ id, locale, films }: {
  id: string; locale: Locale; films: readonly SoueastFilm[];
}) {
  const text = copy[locale];
  const [selected, setSelected] = useState(0);
  const [angle, setAngle] = useState(0);
  const [nearViewer, setNearViewer] = useState(false);
  const [visible, setVisible] = useState(false);
  const [readyFilm, setReadyFilm] = useState<string>();
  const [failedFilm, setFailedFilm] = useState<string>();
  const [autoPreference, setAutoPreference] = useState<boolean>();
  const [interacting, setInteracting] = useState(false);
  const reducedMotion = useSyncExternalStore(subscribeToMotionPreference,
    () => window.matchMedia(motionQuery).matches, () => true);
  const autoRotate = autoPreference ?? !reducedMotion;
  const stage = useRef<HTMLButtonElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const drag = useRef<{ pointer: number; x: number; width: number; angle: number }>(null);
  const dragged = useRef(false);
  const targetAngle = useRef(0);
  const pendingAngle = useRef<number | null>(null);
  const resumeTimer = useRef<number | undefined>(undefined);
  const film = films[selected];
  const ready = readyFilm === film.src;
  const failed = failedFilm === film.src;

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const prepare = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNearViewer(true);
      prepare.disconnect();
    }, { rootMargin: "500px" });
    const playback = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    prepare.observe(element);
    playback.observe(element);
    return () => {
      prepare.disconnect();
      playback.disconnect();
      window.clearTimeout(resumeTimer.current);
    };
  }, []);

  const syncPlayback = useCallback(() => {
    const player = video.current;
    if (!player) return;
    if (!visible || !autoRotate || interacting || document.hidden || player.error || player.seeking || pendingAngle.current !== null) {
      player.pause();
    } else {
      void player.play().catch(() => { /* Manual rotation remains available. */ });
    }
  }, [autoRotate, interacting, visible]);

  useEffect(() => {
    syncPlayback();
    document.addEventListener("visibilitychange", syncPlayback);
    return () => document.removeEventListener("visibilitychange", syncPlayback);
  }, [syncPlayback]);

  function currentAngle() {
    const player = video.current;
    if (!player || player.seeking || pendingAngle.current !== null || !Number.isFinite(player.duration) || player.duration <= 0) {
      return targetAngle.current;
    }
    return wrapAngle(player.currentTime / player.duration * 360);
  }

  function seekPendingAngle() {
    const player = video.current;
    const next = pendingAngle.current;
    if (!player || player.seeking || next === null || !Number.isFinite(player.duration) || player.duration <= 0) return;
    pendingAngle.current = null;
    const time = Math.min(next / 360 * player.duration, Math.max(0, player.duration - 1 / 30));
    if (Math.abs(player.currentTime - time) > .001) player.currentTime = time;
  }

  function updateVideo() {
    seekPendingAngle();
    const player = video.current;
    if (player && player.readyState >= 2 && !player.seeking && pendingAngle.current === null) {
      setReadyFilm(film.src);
      if (failed) setFailedFilm(undefined);
    }
    syncPlayback();
  }

  function queueAngle(next: number) {
    targetAngle.current = wrapAngle(next);
    pendingAngle.current = targetAngle.current;
    setAngle(Math.round(targetAngle.current) % 360);
  }

  function pauseForInteraction() {
    window.clearTimeout(resumeTimer.current);
    video.current?.pause();
    setInteracting(true);
  }

  function resumeAfterInteraction() {
    window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => setInteracting(false), resumeDelay);
  }

  function step(direction: number) {
    pauseForInteraction();
    queueAngle(currentAngle() + direction);
    seekPendingAngle();
    resumeAfterInteraction();
  }

  function startDrag(event: PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0 || !event.isPrimary || drag.current) return;
    pauseForInteraction();
    dragged.current = false;
    drag.current = {
      pointer: event.pointerId, x: event.clientX, width: event.currentTarget.clientWidth, angle: currentAngle(),
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveDrag(event: PointerEvent<HTMLButtonElement>) {
    const start = drag.current;
    if (!start || start.pointer !== event.pointerId) return;
    const distance = event.clientX - start.x;
    if (!dragged.current && Math.abs(distance) < 5) return;
    dragged.current = true;
    queueAngle(start.angle - distance / start.width * 360);
    seekPendingAngle();
  }

  function finishDrag(event: PointerEvent<HTMLButtonElement>) {
    if (drag.current?.pointer !== event.pointerId) return;
    drag.current = null;
    resumeAfterInteraction();
  }

  return (
    <section id={id} className={`container ${styles.configurator}`} aria-labelledby={id + "-heading"}>
      <div className={styles.configuratorHeader}>
        <h2 id={id + "-heading"}>{text.title}</h2>
        <p>{text.rotate}</p>
      </div>
      <div className={styles.rotation}>
        <button ref={stage} type="button" className={styles.rotationStage}
          aria-label={`${text.turn} · ${film.name[locale]} · ${angle}°`} aria-keyshortcuts="ArrowLeft ArrowRight"
          onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={finishDrag}
          onPointerCancel={finishDrag} onLostPointerCapture={finishDrag}
          onClick={event => {
            if (!dragged.current || event.detail === 0) step(12);
            dragged.current = false;
          }}
          onKeyDown={event => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            step(event.key === "ArrowLeft" ? -12 : 12);
          }}>
          <img src={film.poster} alt="" draggable={false} loading="lazy" decoding="async" />
          {nearViewer && <video key={film.src} ref={video} src={film.src} data-ready={(ready && !failed) || undefined}
            aria-hidden="true" preload="auto" muted playsInline loop disablePictureInPicture
            onLoadedMetadata={seekPendingAngle} onLoadedData={updateVideo} onCanPlay={updateVideo} onSeeked={updateVideo}
            onError={() => setFailedFilm(film.src)} />}
          {nearViewer && (!ready || failed) && <span role="status" className={styles.rotationStatus}>
            {failed ? text.unavailable : text.loading}
          </span>}
        </button>
        <div className={styles.rotationControls}>
          <div className={styles.options} role="group" aria-label={text.paint}>
            {films.map((option, index) => <button key={option.src} type="button" aria-pressed={index === selected}
              onClick={() => {
                if (index === selected) return;
                pauseForInteraction();
                queueAngle(currentAngle());
                setSelected(index);
                resumeAfterInteraction();
              }}>
              {option.name[locale]}
            </button>)}
          </div>
          <button type="button" className={styles.rotationPlayback}
            aria-label={autoRotate ? text.pause : text.play} title={autoRotate ? text.pause : text.play}
            onClick={() => {
              if (!autoRotate) {
                window.clearTimeout(resumeTimer.current);
                setInteracting(false);
              }
              setAutoPreference(!autoRotate);
            }}>
            <Icon name={autoRotate ? "pause" : "play"} size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
