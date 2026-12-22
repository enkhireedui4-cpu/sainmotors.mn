"use client";

import { useEffect, useId, useRef, useState } from "react";
import { afterPageLoad, isSlowConnection, savesData } from "@/lib/connection";
import type { Locale } from "@/lib/i18n";
import { resized } from "@/lib/photos";
import { Icon } from "./Icon";

export function ModelHeroFilm({ label, locale, className, src, mobileSrc, poster, width, height, autoplayOnMobile = false }: {
  label: string; locale: Locale; className: string; src: string; mobileSrc?: string; poster: string; width: number; height: number;
  autoplayOnMobile?: boolean;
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
    const playbackPreference = window.matchMedia(autoplayOnMobile
      ? "(prefers-reduced-motion: no-preference)"
      : "(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    if (!video) return;
    if (mobileSrc && window.matchMedia("(max-width: 767px)").matches) video.src = mobileSrc;
    if (savesData() || isSlowConnection() || !playbackPreference.matches) return;

    let visible = false;
    let pageLoaded = false;
    let resume = true;
    const sync = () => {
      if (!visible || document.hidden || !playbackPreference.matches) {
        if (!video.paused) {
          resume = true;
          video.pause();
        }
      } else if (resume && pageLoaded) {
        resume = false;
        void video.play().catch(() => {});
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { threshold: .2 });
    observer.observe(video);
    const stopWaiting = afterPageLoad(() => {
      pageLoaded = true;
      sync();
    });
    playbackPreference.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);

    return () => {
      stopWaiting();
      observer.disconnect();
      playbackPreference.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, [autoplayOnMobile, mobileSrc]);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play().catch(() => {});
    else video.pause();
  }

  return <div className={className}>
    <video ref={videoRef} id={id} aria-label={label} width={width} height={height}
      src={src} poster={resized(poster, 1200)} muted loop playsInline preload="none"
      onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setUnavailable(true)} />
    {!unavailable && <button type="button" aria-controls={id} onClick={togglePlayback}>
      <Icon name={playing ? "pause" : "play"} size={16} />{action}
    </button>}
  </div>;
}
