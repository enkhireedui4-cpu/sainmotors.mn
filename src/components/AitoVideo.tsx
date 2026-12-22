"use client";

import { useEffect, useRef } from "react";
import type { AitoFilm } from "@/content/aito";
import { isSlowConnection, savesData } from "@/lib/connection";
import { resized } from "@/lib/photos";

export function AitoVideo({ film, label, labelledBy }: { film: AitoFilm; label?: string; labelledBy?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (savesData() || isSlowConnection()) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let shouldPlay = true;
    let automaticPause = false;

    function syncPlayback() {
      if (!video) return;
      if (!visible || document.hidden || reducedMotion.matches) {
        if (!video.paused) {
          automaticPause = true;
          video.pause();
        }
      } else if (shouldPlay && video.paused) {
        void video.play().catch(() => {});
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    }, { threshold: .35 });
    const onPause = () => {
      if (!automaticPause && visible && !document.hidden) shouldPlay = false;
      automaticPause = false;
    };
    const onPlay = () => { shouldPlay = true; };

    observer.observe(video);
    video.addEventListener("pause", onPause);
    video.addEventListener("play", onPlay);
    reducedMotion.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      observer.disconnect();
      video.removeEventListener("pause", onPause);
      video.removeEventListener("play", onPlay);
      reducedMotion.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
      video.pause();
    };
  }, []);

  return <video ref={videoRef} {...film} poster={resized(film.poster, 1200)} controls playsInline muted loop preload="none" aria-label={label} aria-labelledby={labelledBy} />;
}
