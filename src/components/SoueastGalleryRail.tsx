"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { Icon } from "./Icon";
import styles from "./soueast-model.module.css";

export function SoueastGalleryRail({ label, locale, children }: { label: string; locale: Locale; children: ReactNode }) {
  const rail = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  function updateEdges() {
    const element = rail.current;
    if (element) setEdges({
      start: element.scrollLeft <= 1,
      end: element.scrollWidth - element.scrollLeft - element.clientWidth <= 1,
    });
  }

  useEffect(() => {
    const element = rail.current;
    if (!element) return;
    const observer = new ResizeObserver(updateEdges);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function move(direction: number) {
    const element = rail.current;
    if (element) element.scrollBy({ left: direction * element.clientWidth });
  }

  return (
    <>
      <div ref={rail} className={styles.galleryRail} role="region" aria-label={label} tabIndex={0} onScroll={updateEdges}>
        {children}
      </div>
      <div className={`${styles.slideArrows} ${styles.galleryArrows}`}>
        <button type="button" aria-label={locale === "mn" ? "Өмнөх зургууд" : "Previous photos"}
          disabled={edges.start} onClick={() => move(-1)}><Icon name="chevronLeft" /></button>
        <button type="button" aria-label={locale === "mn" ? "Дараах зургууд" : "Next photos"}
          disabled={edges.end} onClick={() => move(1)}><Icon name="chevronRight" /></button>
      </div>
    </>
  );
}
