"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { Icon } from "./Icon";

export function BestuneModelFilm({ label, locale, className, src, poster, width, height }: {
  label: string; locale: Locale; className: string; src: string; poster: string; width: number; height: number;
}) {
  const id = useId();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const action = playing
    ? (locale === "mn" ? "Түр зогсоох" : "Pause video")
    : (locale === "mn" ? "Тоглуулах" : "Play video");

  useEffect(() => {
    const video = videoRef.current;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const desktopMotion = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    if (!video || connection?.saveData || !desktopMotion.matches) return;

    let visible = false;
    let resume = true;
    const sync = () => {
      if (!visible || document.hidden || !desktopMotion.matches) {
        if (!video.paused) {
          resume = true;
          video.pause();
        }
      } else if (resume) {
        resume = false;
        void video.play().catch(() => { /* Autoplay is optional. */ });
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { threshold: .2 });
    observer.observe(video);
    desktopMotion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);

    return () => {
      observer.disconnect();
      desktopMotion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, []);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play().catch(() => { /* Keep the poster if playback is blocked. */ });
    else video.pause();
  }

  return <div className={className}>
    <video ref={videoRef} id={id} aria-label={label} width={width} height={height}
      src={src} poster={poster} muted loop playsInline preload="none"
      onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setUnavailable(true)} />
    {!unavailable && <button type="button" aria-controls={id} onClick={togglePlayback}>
      <Icon name={playing ? "pause" : "play"} size={16} />{action}
    </button>}
  </div>;
}
