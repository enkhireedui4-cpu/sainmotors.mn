import type { CSSProperties } from "react";
import { getLogo, ui } from "@/content";
import type { Brand } from "@/content/types";
import type { Locale } from "@/lib/i18n";

function opticalScale(width: number, height: number, density: number): number {
  const aspect = width / height;
  return Math.sqrt(5 / aspect) * Math.pow(0.45 / Math.max(density, 0.05), 0.3);
}

interface BrandMarkProps {
  brand: Brand;
  locale: Locale;
  size?: "tile" | "large";
  decorative?: boolean;
  lazy?: boolean;
  onDark?: boolean;
}

export function BrandMark({ brand, locale, size = "tile", decorative = false, lazy = true, onDark = false }: BrandMarkProps) {
  const regularLogo = getLogo(brand.slug, onDark);
  const logo = regularLogo ?? getLogo(brand.slug, true);
  const sizeClass = size === "tile" ? "brand-mark" : `brand-mark brand-mark--${size}`;

  if (!logo) {
    return (
      <span className={`${sizeClass} brand-wordmark`} data-status="draft" translate="no" aria-hidden={decorative || undefined}>
        {brand.name}
        <span className="review-badge">{ui.pendingLogo[locale]}</span>
      </span>
    );
  }

  const scale = opticalScale(logo.width, logo.height, logo.density) * logo.optical;
  const style = { "--mark-scale": scale.toFixed(3) } as CSSProperties;
  const mark = (
    <img
      className={sizeClass}
      src={logo.src}
      width={logo.width}
      height={logo.height}
      alt={decorative ? "" : brand.name}
      loading={lazy ? "lazy" : "eager"}
      decoding="async"
      style={style}
    />
  );
  return !regularLogo && logo ? <span className="brand-mark-plate">{mark}</span> : mark;
}
