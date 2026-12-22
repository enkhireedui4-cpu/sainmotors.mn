import { getPhoto } from "@/content";
import type { Photo } from "@/content/types";
import type { Locale } from "@/lib/i18n";

interface PictureProps {
  photo: Photo;
  locale: Locale;
  sizes: string;
  className?: string;
  priority?: boolean;
}

function srcSetOf(key: Photo["key"]): string {
  return getPhoto(key)
    .srcset.map(([w, src]) => `${src} ${w}w`)
    .join(", ");
}

export function fallbackSrc(key: Photo["key"]): string {
  const { srcset } = getPhoto(key);
  return (srcset.find(([w]) => w >= 1080) ?? srcset[srcset.length - 1])[1];
}

export function Picture({ photo, locale, sizes, className, priority = false }: PictureProps) {
  const asset = getPhoto(photo.key);
  return (
    <img
      className={className}
      src={fallbackSrc(photo.key)}
      srcSet={srcSetOf(photo.key)}
      sizes={sizes}
      width={asset.width}
      height={asset.height}
      alt={photo.alt[locale]}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      style={{ backgroundColor: asset.color, objectPosition: photo.focus }}
      data-status={photo.status === "draft" ? "draft" : undefined}
    />
  );
}
