import type { AitoPhoto } from "@/content/aito";
import type { Locale } from "@/lib/i18n";

export function AitoImage({ photo, locale, priority = false }: {
  photo: AitoPhoto; locale: Locale; priority?: boolean;
}) {
  return <picture>
    {photo.mobile && <source media="(max-width: 640px)" srcSet={photo.mobile} />}
    <img src={photo.src} width={photo.width} height={photo.height} alt={photo.alt[locale]}
      loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} decoding="async" />
  </picture>;
}
