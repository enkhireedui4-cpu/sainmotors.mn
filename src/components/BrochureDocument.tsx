import Script from "next/script";
import type { Locale } from "@/lib/i18n";
import { Icon } from "./Icon";

const labels = {
  mn: { loading: "Брошур ачаалж байна", ready: "Брошур бэлэн", open: "PDF нээх", error: "Брошур ачаалж чадсангүй" },
  en: { loading: "Loading brochure", ready: "Brochure ready", open: "Open PDF", error: "Could not load the brochure" },
};

export function BrochureDocument({ locale, title, pdf, bytes }: {
  locale: Locale;
  title: string;
  pdf: string;
  bytes?: number;
}) {
  const text = labels[locale];
  return (
    <>
      <link rel="stylesheet" href="/brochure-loader.css" precedence="brochure-loader" />
      <Script src="/brochure-loader.js" strategy="afterInteractive" />
      <section className="brochure-opening" data-brochure-loader data-bytes={bytes}
        data-ready={text.ready} data-error={text.error} aria-labelledby="brochure-opening-title">
        <h1 id="brochure-opening-title" className="brochure-opening__title">{title}</h1>
        <div className="brochure-opening__inner">
          <span className="brochure-opening__icon"><Icon name="document" size={31} /></span>
          <div className="brochure-opening__status">
            <span data-brochure-status role="status">{text.loading}</span>
            <span data-brochure-percent aria-hidden="true">1%</span>
          </div>
          <progress max={100} value={1} aria-label={text.loading} />
          <a href={pdf} data-brochure-fallback hidden>{text.open}</a>
          <noscript><a href={pdf}>{text.open}</a></noscript>
        </div>
      </section>
    </>
  );
}
