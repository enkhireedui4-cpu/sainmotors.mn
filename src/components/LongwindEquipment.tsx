"use client";

import { useState, useSyncExternalStore, type ComponentProps } from "react";
import type { Model212Finish } from "@/content/terrain-212";
import type { Locale } from "@/lib/i18n";
import { Model212Exterior } from "./Model212Exterior";
import { ModelEnquiry } from "./ModelEnquiry";
import styles from "./terrain-212.module.css";

type Trim = "standard" | "full";

/** Only Full has its own preview image; Standard keeps the selected paint in view. */
const trims = {
  standard: { title: "Standard", src: undefined },
  full: { title: "Full", src: "/brochure-vehicles/cutouts/212-full-black.webp" },
} as const;

const copy = {
  mn: { heading: "Тоноглол харьцуулах", equipment: "Тоноглол", roof: "Шилэн дээвэр", winch: "Цахилгаан татлага", included: "Багтсан", missing: "—", optional: "Сонголтоор" },
  en: { heading: "Compare equipment", equipment: "Equipment", roof: "Glass roof", winch: "Electric winch", included: "Included", missing: "—", optional: "Optional" },
};

function subscribe(notify: () => void) {
  window.addEventListener("popstate", notify);
  window.addEventListener("sain:query-change", notify);
  return () => {
    window.removeEventListener("popstate", notify);
    window.removeEventListener("sain:query-change", notify);
  };
}

function useLongwindTrim(initial: Trim) {
  return useSyncExternalStore(subscribe, () => {
    const requested = new URLSearchParams(window.location.search).get("trim");
    return requested === "full" || requested === "standard" ? requested : initial;
  }, () => initial);
}

export function LongwindEnquiry({ initial, ...props }: { initial: Trim } & ComponentProps<typeof ModelEnquiry>) {
  const trim = useLongwindTrim(initial);
  return <ModelEnquiry {...props} requestName={`212 Longwind ${trims[trim].title}`} />;
}

export function LongwindShowcase({ initial, locale, title, finishes }: {
  initial: Trim; locale: Locale; title: string; finishes: readonly Model212Finish[];
}) {
  const text = copy[locale];
  const trim = useLongwindTrim(initial);
  const [previewMode, setPreviewMode] = useState<"trim" | "paint">();
  const trimSrc = trims[trim].src;
  const showTrim = trimSrc !== undefined && (previewMode === "trim" || (previewMode === undefined && trim === "full"));

  function select(next: Trim) {
    setPreviewMode("trim");
    const url = new URL(window.location.href);
    if (next === initial) url.searchParams.delete("trim");
    else url.searchParams.set("trim", next);
    window.history.replaceState(null, "", url);
    window.dispatchEvent(new Event("sain:query-change"));
  }

  return <div id="longwind-equipment">
    <Model212Exterior id="longwind-exterior" title={title} model="212 Longwind" locale={locale} finishes={finishes}
      preview={showTrim ? { src: trimSrc, label: trims[trim].title } : undefined}
      onPaintChange={() => setPreviewMode("paint")}
      additionalControls={<div className={styles.trimOptions} role="group" aria-label={text.equipment}>
        <p>{text.equipment}</p>
        <div>
          {(["standard", "full"] as const).map(key => <button key={key} type="button" aria-pressed={trim === key}
            onClick={() => select(key)}>{trims[key].title}</button>)}
        </div>
      </div>}>
      <table className={styles.comparison} aria-label={text.heading}>
        <thead><tr><th scope="col">{text.equipment}</th><th scope="col" data-selected={trim === "standard"}>Standard</th>
          <th scope="col" data-selected={trim === "full"}>Full</th></tr></thead>
        <tbody>
          <tr><th scope="row">{text.roof}</th><td data-selected={trim === "standard"}>{text.missing}</td>
            <td data-selected={trim === "full"}>{text.included}</td></tr>
          <tr><th scope="row">{text.winch}</th><td data-selected={trim === "standard"}>{text.optional}</td>
            <td data-selected={trim === "full"}>{text.included}</td></tr>
        </tbody>
      </table>
    </Model212Exterior>
  </div>;
}
